// Phosphorus Striker Strip & Backfire Rules Engine — Single Source of Truth for Previews & Combat Math.

class StrikerMechanicEngine {
  constructor() {
    this.MAX_NOTCHES = 5;
    this.BASE_FLARE_PER_NOTCH = 8;
    this.SNUFF_BLOCK_PER_LIT = 4;
    this.BACKFIRE_DMG_PER_LIT = 3;
    this.OVERSTRIKE_SELF_DMG = 6;
  }

  hasRelic(combat, relicId) {
    return Boolean(combat && combat.relicIds && combat.relicIds.includes(relicId));
  }

  flarePerNotch(combat) {
    return this.BASE_FLARE_PER_NOTCH + (this.hasRelic(combat, 'gold_leaf_stamp') ? 2 : 0);
  }

  flareBonus(combat) {
    const notches = Math.max(0, Math.min(this.MAX_NOTCHES, combat.strikerNotches || 0));
    return notches * this.flarePerNotch(combat);
  }

  litMultiplier(combat) {
    return this.hasRelic(combat, 'eternal_taper') ? 1.6 : 1.5;
  }

  snuffBlockPerLit(combat) {
    return this.SNUFF_BLOCK_PER_LIT + (this.hasRelic(combat, 'tin_snuffer') ? 3 : 0);
  }

  backfireDamagePerLit(combat) {
    return Math.max(1, this.BACKFIRE_DMG_PER_LIT - (this.hasRelic(combat, 'newsprint_rag') ? 1 : 0));
  }

  countLitInHand(combat) {
    if (!combat || !combat.hand) return 0;
    let n = 0;
    for (const c of combat.hand) {
      if (c.lit) n += 1;
    }
    return n;
  }

  computeCardDamage(combat, card, targetEnemy) {
    if (!card) return 0;
    const isAttack = card.type === 'Attack';
    if (!isAttack && !card.damage && !card.damageFromBlock) return 0;

    let base = card.damageFromBlock ? (combat.hero.block || 0) : (card.damage || 0);
    if (card.upgraded) base += 3;
    if (card.bonusPerLit) {
      let litTotal = card.lit ? 1 : 0;
      for (const c of combat.hand || []) {
        if (c !== card && c.lit) litTotal += 1;
      }
      base += litTotal * card.bonusPerLit;
    }
    if (card.isFlare) base += this.flareBonus(combat);

    const sparkBonus = combat.hero.spark || 0;
    const firstAtkBonus = (combat.attacksPlayed === 0 && this.hasRelic(combat, 'red_tip_wax')) ? 4 : 0;
    let dmg = base + sparkBonus + firstAtkBonus;

    if (card.lit) dmg = Math.floor(dmg * this.litMultiplier(combat));
    if ((combat.hero.weak || 0) > 0) dmg = Math.floor(dmg * 0.75);
    if (targetEnemy && (targetEnemy.vuln || 0) > 0) dmg = Math.floor(dmg * 1.5);
    return Math.max(0, dmg);
  }

  computeCardBlock(combat, card) {
    if (!card) return 0;
    let blk = card.block || 0;
    if (card.blockFromNotch) blk += (combat.strikerNotches || 0) * card.blockFromNotch;
    if (card.upgraded && blk > 0) blk += 3;
    if (card.type === 'Skill' && blk > 0 && combat.skillsPlayed === 0 && this.hasRelic(combat, 'engraver_lens')) {
      blk += 3;
    }
    if (card.lit && blk > 0) blk = Math.floor(blk * this.litMultiplier(combat));
    return Math.max(0, blk);
  }

  computeEnemyIntentDamage(combat, enemy, move) {
    if (!move || !move.damage) return 0;
    const ascBonus = combat.ascension ? combat.ascension.foeDmgBonus : 0;
    let dmg = move.damage + ascBonus + (enemy.spark || 0);
    if ((enemy.weak || 0) > 0) dmg = Math.floor(dmg * 0.75);
    if ((combat.hero.vuln || 0) > 0) dmg = Math.floor(dmg * 1.5);
    return Math.max(0, dmg);
  }

  formatCardLines(combat, card) {
    const rawDmg = this.computeCardDamage(combat, card, null);
    const blk = this.computeCardBlock(combat, card);
    const fb = this.flareBonus(combat);

    if (card.isFlare) {
      const baseOnly = (card.damage || 0) + (card.upgraded ? 3 : 0) + (combat.hero.spark || 0);
      const line1 = combat.isDraftPreview
        ? (card.target === 'all' ? `ALL: ${baseOnly} + ${this.flarePerNotch(combat)}/Notch` : `Deal ${baseOnly} + ${this.flarePerNotch(combat)}/Notch`)
        : (card.target === 'all' ? `ALL: ${baseOnly} -> ${rawDmg} (+${fb})` : `Deal ${baseOnly} -> ${rawDmg} (+${fb})`);
      const line2 = card.snuffLit
        ? `Snuff Lit (+${this.snuffBlockPerLit(combat)} Blk each)`
        : card.vuln
          ? `Apply ${card.vuln} Vuln. Reset Strip.`
          : card.retain
            ? 'Retain. Resets Strip.'
            : 'Resets Striker Strip.';
      return [line1, line2];
    }

    if (card.damageFromBlock) {
      return [`Gain ${blk} Block.`, `Deal ${rawDmg} (= Block).`];
    }

    const parts = [];
    const prefix = card.innate ? 'Innate. ' : card.retain ? 'Retain. ' : '';
    if (card.damage) {
      const hits = card.hits || 1;
      const baseD = (card.damage || 0) + (card.upgraded ? 3 : 0);
      const dmgDisp = (card.lit && rawDmg > baseD) ? `${baseD} -> ${rawDmg}` : `${rawDmg}`;
      if (card.target === 'all') {
        parts.push(`${prefix}Deal ${dmgDisp}${hits > 1 ? `×${hits}` : ''} ALL.`);
      } else {
        parts.push(`${prefix}Deal ${dmgDisp}${hits > 1 ? ` ×${hits}` : ' DMG'}.`);
      }
    }
    if (blk > 0 && !card.blockFromNotch) {
      const baseB = (card.block || 0) + (card.upgraded ? 3 : 0);
      const blkDisp = (card.lit && blk > baseB) ? `${baseB} -> ${blk}` : `${blk}`;
      parts.push(`${parts.length === 0 ? prefix : ''}Gain ${blkDisp} Block.`);
    }
    if (card.blockFromNotch) parts.push(`Gain ${blk} Blk (${card.blockFromNotch}/Notch).`);
    if (card.doubleBlock) parts.push('Double your Block.');
    if (card.notch) parts.push(`Strike +${card.notch} Notch${card.notch > 1 ? 'es' : ''}.`);
    if (card.setNotch) parts.push(`Set Strip to ${card.setNotch} HOT.`);
    if (card.ignite) parts.push(`Ignite ${card.ignite} hand card${card.ignite > 1 ? 's' : ''}.`);
    if (card.snuffLit) parts.push(`Snuff Lit (+${this.snuffBlockPerLit(combat)} Blk/Lit).`);
    if (card.scorch) {
      const sc = card.scorch + (this.hasRelic(combat, 'sulfur_press') ? 2 : 0);
      const scVal = card.lit ? Math.floor(sc * this.litMultiplier(combat)) : sc;
      const scDisp = (card.lit && scVal > sc) ? `${sc} -> ${scVal}` : `${scVal}`;
      parts.push(`Apply ${scDisp} Scorch${card.target === 'all' ? ' ALL' : ''}.`);
    }
    if (card.scorchAll) {
      const sc = card.scorchAll + (this.hasRelic(combat, 'sulfur_press') ? 2 : 0);
      parts.push(`Apply ${sc} Scorch ALL.`);
    }
    if (card.doubleScorch) parts.push('Double foe Scorch.');
    if (card.vuln) parts.push(`Apply ${card.vuln} Vuln${card.target === 'all' ? ' ALL' : ''}.`);
    if (card.weak) parts.push(`Apply ${card.weak} Weak.`);
    if (card.weakAll) parts.push(`Apply ${card.weakAll} Weak ALL.`);
    if (card.spark) parts.push(`Gain +${card.spark} Spark.`);
    if (card.plated) {
      parts.push(`Gain +${card.plated} Plated.`);
      if (!card.block && !card.spark) parts.push(`(+${card.plated} Block every turn.)`);
    }
    if (card.thorns) parts.push(`Gain +${card.thorns} Counter.`);
    if (card.energyGain) parts.push(`Gain +${card.energyGain} Energy.`);
    if (card.energyNext) parts.push(`+${card.energyNext} Energy next turn.`);
    if (card.draw) parts.push(`${parts.length === 0 ? prefix : ''}Draw ${card.draw} card${card.draw > 1 ? 's' : ''}.`);
    if (card.drawIfHot) parts.push('Hot(3+): Draw 1.');
    if (card.heal) parts.push(`Heal ${card.heal} HP.`);
    if (card.exhaustAsh) parts.push('Purge Ash in hand.');
    if (card.endTurnSelfDmg) parts.push(`Unplayed: -${card.endTurnSelfDmg} HP.`);
    if (card.exhaust && parts.length < 2) parts.push('Exhaust on play.');

    if (parts.length <= 2) return parts;
    return [parts[0], parts.slice(1, 3).join(' ')];
  }

  computeCardTag(combat, card, targetEnemy) {
    if (!combat || !card || combat.isDraftPreview) return null;
    const notches = combat.strikerNotches || 0;
    const litCount = this.countLitInHand(combat);

    if (card.isFlare) {
      const dmg = this.computeCardDamage(combat, card, targetEnemy) * (card.hits || 1);
      if (targetEnemy && dmg - (targetEnemy.block || 0) >= targetEnemy.hp) {
        return { text: `${dmg} vs VULN · LETHAL!`, fill: '#FFE470', textColor: '#181412' };
      }
      return { text: `CASHES ${notches} NOTCHES (+${this.flareBonus(combat)})`, fill: '#EBB428', textColor: '#181412' };
    }
    if (card.notch && notches + card.notch >= this.MAX_NOTCHES) {
      return { text: 'TIPS TO 5/5 FLASHPOINT!', fill: '#E63D2A', textColor: '#FFFFFF' };
    }
    if (card.snuffLit && litCount > 0) {
      const bonus = litCount * this.snuffBlockPerLit(combat);
      return { text: `SNUFF ${litCount} LIT: +${bonus} BLK · SAFE!`, fill: '#1E647A', textColor: '#FFFFFF' };
    }
    if (card.lit) {
      return { text: card.energyGain ? '+1 ENERGY · +50% LIT!' : 'FIRES AT +50% LIT!', fill: '#2A7256', textColor: '#FFFFFF' };
    }
    if (card.notch) {
      return { text: `STRIKES -> ${Math.min(5, notches + card.notch)}/5 HOT!`, fill: '#B44224', textColor: '#FFFFFF' };
    }
    if (card.ignite) {
      return { text: 'IGNITES HAND (+50% POWER)', fill: '#D88218', textColor: '#181412' };
    }
    if (card.retain) {
      return { text: 'RETAINED BETWEEN TURNS', fill: '#1E4C7A', textColor: '#FFFFFF' };
    }
    if (card.exhaust) {
      return { text: 'EXHAUSTS AFTER PLAY', fill: '#4B453F', textColor: '#FFFFFF' };
    }
    return null;
  }
}

const StrikerMechanic = new StrikerMechanicEngine();

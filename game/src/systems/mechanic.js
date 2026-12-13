// Phosphorus Striker Strip & Backfire Rules Engine — Single Source of Truth for UI Previews & Combat Math.

const StrikerMechanic = (() => {
  const MAX_NOTCHES = 5;
  const BASE_FLARE_PER_NOTCH = 8;
  const SNUFF_BLOCK_PER_LIT = 4;
  const BACKFIRE_DMG_PER_LIT = 3;
  const OVERSTRIKE_SELF_DMG = 6;

  function hasRelic(combat, relicId) {
    return Boolean(combat && combat.relicIds && combat.relicIds.includes(relicId));
  }

  function flarePerNotch(combat) {
    return BASE_FLARE_PER_NOTCH + (hasRelic(combat, 'gold_leaf_stamp') ? 2 : 0);
  }

  function flareBonus(combat) {
    const notches = Math.max(0, Math.min(MAX_NOTCHES, combat.strikerNotches || 0));
    return notches * flarePerNotch(combat);
  }

  function litMultiplier(combat) {
    return hasRelic(combat, 'eternal_taper') ? 1.6 : 1.5;
  }

  function snuffBlockPerLit(combat) {
    return SNUFF_BLOCK_PER_LIT + (hasRelic(combat, 'tin_snuffer') ? 3 : 0);
  }

  function backfireDamagePerLit(combat) {
    return Math.max(1, BACKFIRE_DMG_PER_LIT - (hasRelic(combat, 'newsprint_rag') ? 1 : 0));
  }

  function countLitInHand(combat) {
    if (!combat || !combat.hand) return 0;
    let n = 0;
    for (const c of combat.hand) {
      if (c.lit) n += 1;
    }
    return n;
  }

  function computeCardDamage(combat, card, targetEnemy) {
    if (!card) return 0;
    const isAttack = card.type === 'Attack';
    if (!isAttack && !card.damage && !card.damageFromBlock) return 0;

    let base = card.damageFromBlock ? (combat.hero.block || 0) : (card.damage || 0);
    if (card.upgraded) base += card.isFlare ? 3 : 3;
    if (card.bonusPerLit) {
      base += countLitInHand(combat) * card.bonusPerLit;
    }
    if (card.isFlare) {
      base += flareBonus(combat);
    }
    // Hero Spark buff adds flat damage to every Attack
    const sparkBonus = combat.hero.spark || 0;
    const firstAtkBonus = (combat.attacksPlayed === 0 && hasRelic(combat, 'red_tip_wax')) ? 4 : 0;
    let dmg = base + sparkBonus + firstAtkBonus;

    // Lit bonus (+50%, or +60% with Eternal Taper)
    if (card.lit) {
      dmg = Math.floor(dmg * litMultiplier(combat));
    }
    // Hero Weakened (-25%)
    if ((combat.hero.weak || 0) > 0) {
      dmg = Math.floor(dmg * 0.75);
    }
    // Target Vulnerable (+50% — exact match with preview!)
    if (targetEnemy && (targetEnemy.vuln || 0) > 0) {
      dmg = Math.floor(dmg * 1.5);
    }
    return Math.max(0, dmg);
  }

  function computeCardBlock(combat, card) {
    if (!card) return 0;
    let blk = card.block || 0;
    if (card.blockFromNotch) {
      blk += (combat.strikerNotches || 0) * card.blockFromNotch;
    }
    if (card.upgraded && blk > 0) blk += 3;
    if (card.lit && blk > 0) {
      blk = Math.floor(blk * litMultiplier(combat));
    }
    return Math.max(0, blk);
  }

  function computeEnemyIntentDamage(combat, enemy, move) {
    if (!move || !move.damage) return 0;
    const ascBonus = combat.ascension ? combat.ascension.foeDmgBonus : 0;
    let dmg = move.damage + ascBonus + (enemy.spark || 0);
    if ((enemy.weak || 0) > 0) {
      dmg = Math.floor(dmg * 0.75);
    }
    if ((combat.hero.vuln || 0) > 0) {
      dmg = Math.floor(dmg * 1.5);
    }
    return Math.max(0, dmg);
  }

  function formatCardLines(combat, card, targetEnemy) {
    const rawDmg = computeCardDamage(combat, card, null);
    const blk = computeCardBlock(combat, card);
    const fb = flareBonus(combat);

    if (card.isFlare) {
      const baseOnly = (card.damage || 0) + (card.upgraded ? 3 : 0) + (combat.hero.spark || 0);
      const line1 = combat.isDraftPreview
        ? (card.target === 'all' ? `ALL: ${baseOnly} + ${flarePerNotch(combat)}/Notch Flare` : `Deal ${baseOnly} + ${flarePerNotch(combat)}/Notch Flare`)
        : (card.target === 'all' ? `ALL: ${baseOnly} + ${fb} Flare = ${baseOnly + fb}` : `Deal ${baseOnly} + ${fb} Flare = ${baseOnly + fb}`);
      const line2 = card.snuffLit
        ? `Snuff Lit (+${snuffBlockPerLit(combat)} Blk each)!`
        : card.vuln
          ? `Apply ${card.vuln} Vuln. Reset Strip.`
          : 'Resets Striker Strip.';
      return [line1, line2];
    }

    if (card.damageFromBlock) {
      return [`Gain ${blk} Block.`, `Deal ${rawDmg} (= Block).`];
    }

    const parts = [];
    if (card.damage) {
      const hits = card.hits || 1;
      const litTag = card.lit ? ' (LIT)' : '';
      if (card.target === 'all') {
        parts.push(hits > 1 ? `Deal ${rawDmg}×${hits} ALL${litTag}.` : `Deal ${rawDmg} ALL${litTag}.`);
      } else {
        parts.push(hits > 1 ? `Deal ${rawDmg} ×${hits}${litTag}.` : `Deal ${rawDmg} DMG${litTag}.`);
      }
    }
    if (blk > 0 && !card.blockFromNotch) {
      const litTag = (!card.damage && card.lit) ? ' (LIT)' : '';
      parts.push(`Gain ${blk} Block${litTag}.`);
    }
    if (card.blockFromNotch) {
      parts.push(`Gain ${blk} Blk (${card.blockFromNotch}/Notch).`);
    }
    if (card.doubleBlock) parts.push('Double your Block.');
    if (card.notch) parts.push(`Strike +${card.notch} Notch${card.notch > 1 ? 'es' : ''}.`);
    if (card.setNotch) parts.push(`Set Strip to ${card.setNotch} HOT.`);
    if (card.ignite) parts.push(`Ignite ${card.ignite} hand card${card.ignite > 1 ? 's' : ''}.`);
    if (card.snuffLit) parts.push(`Snuff Lit (+${snuffBlockPerLit(combat)} Blk).`);
    if (card.scorch) {
      const sc = card.scorch + (hasRelic(combat, 'sulfur_press') ? 2 : 0);
      const scVal = card.lit ? Math.floor(sc * litMultiplier(combat)) : sc;
      const litTag = card.lit ? ' (LIT)' : '';
      parts.push(`Apply ${scVal} Scorch${card.target === 'all' ? ' ALL' : ''}${litTag}.`);
    }
    if (card.scorchAll) {
      const sc = card.scorchAll + (hasRelic(combat, 'sulfur_press') ? 2 : 0);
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
    if (card.draw) parts.push(`Draw ${card.draw} card${card.draw > 1 ? 's' : ''}.`);
    if (card.drawIfHot) parts.push('Hot(3+): Draw 1.');
    if (card.heal) parts.push(`Heal ${card.heal} HP.`);
    if (card.exhaustAsh) parts.push('Purge Ash in hand.');
    if (card.endTurnSelfDmg) parts.push(`Unplayed: -${card.endTurnSelfDmg} HP.`);
    if (card.exhaust && parts.length < 2) parts.push('Exhaust on play.');

    if (parts.length <= 2) return parts;
    return [parts[0], parts.slice(1, 3).join(' ')];
  }

  return {
    MAX_NOTCHES,
    BASE_FLARE_PER_NOTCH,
    SNUFF_BLOCK_PER_LIT,
    BACKFIRE_DMG_PER_LIT,
    OVERSTRIKE_SELF_DMG,
    hasRelic,
    flarePerNotch,
    flareBonus,
    litMultiplier,
    snuffBlockPerLit,
    backfireDamagePerLit,
    countLitInHand,
    computeCardDamage,
    computeCardBlock,
    computeEnemyIntentDamage,
    formatCardLines,
  };
})();

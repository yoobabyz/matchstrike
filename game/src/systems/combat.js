// Deterministic Combat Engine — Deck/Draw/Reshuffle, Keywords (Retain/Innate/Exhaust), Potions, Relics & Intents.

class CombatEngine {
  constructor() {
    this.uidCounter = 1;
  }

  makeCardInstance(cardId, upgraded) {
    const def = CARD_BY_ID[cardId];
    if (!def) throw new Error(`Unknown card id: ${cardId}`);
    this.uidCounter += 1;
    return {
      ...def,
      uid: `c_${this.uidCounter}`,
      upgraded: Boolean(upgraded),
      lit: false,
    };
  }

  createEnemyInstance(enemyId, slotIndex, totalEnemies, ascension, rng) {
    const def = ENEMY_BY_ID[enemyId];
    if (!def) throw new Error(`Unknown enemy id: ${enemyId}`);
    const hpMult = ascension ? ascension.foeHpMult : 1.0;
    const maxHp = Math.max(8, Math.round(def.hp * hpMult));
    const slots = totalEnemies === 1
      ? [{ x: 930, y: 296, scale: 1.08 }]
      : totalEnemies === 2
        ? [{ x: 842, y: 298, scale: 1.0 }, { x: 1106, y: 280, scale: 0.94 }]
        : [{ x: 760, y: 300, scale: 0.92 }, { x: 960, y: 284, scale: 0.88 }, { x: 1142, y: 294, scale: 0.90 }];
    const pos = slots[Math.min(slotIndex, slots.length - 1)];
    return {
      ...def,
      uid: `e_${slotIndex}_${enemyId}`,
      x: pos.x,
      y: pos.y,
      scale: pos.scale,
      recoil: 0,
      phase: rng ? rng.next() * 4 : slotIndex * 1.4,
      hp: maxHp,
      maxHp,
      block: 0,
      scorch: 0,
      vuln: 0,
      weak: 0,
      spark: 0,
      plated: def.startPlated || 0,
      moveIndex: 0,
      alive: true,
    };
  }

  currentEnemyMove(enemy) {
    return enemy.moves[enemy.moveIndex % enemy.moves.length];
  }

  buildIntentView(combat, enemy) {
    const move = this.currentEnemyMove(enemy);
    const dmg = StrikerMechanic.computeEnemyIntentDamage(combat, enemy, move);
    if (move.type === 'defend_attack') {
      return { type: 'defend_attack', block: move.block || 0, damage: dmg, text: `${move.block}+${dmg}` };
    }
    if (move.type === 'multi') {
      const hits = move.hits || 2;
      return { type: 'attack', damage: dmg, hits, text: `${dmg}×${hits}`, sub: move.sub || 'MULTI' };
    }
    if (move.type === 'attack') {
      return { type: 'attack', damage: dmg, hits: 1, text: String(dmg), sub: move.sub || 'STRIKE' };
    }
    if (move.type === 'defend') {
      return { type: 'defend', block: move.block || 0, text: String(move.block || 0), sub: move.sub || 'GUARD' };
    }
    if (move.type === 'buff') {
      return { type: 'buff', text: `+${move.spark || 2}`, sub: move.sub || 'BUFF' };
    }
    if (move.type === 'debuff') {
      return { type: 'attack', damage: dmg, hits: 1, text: dmg > 0 ? String(dmg) : 'HEX', sub: move.sub || 'DEBUFF' };
    }
    return { type: 'curse', damage: dmg, hits: dmg > 0 ? 1 : 0, text: dmg > 0 ? `${dmg}+ASH` : 'CURSE', sub: move.sub || 'SOOT' };
  }

  spawnPopup(combat, x, y, text, color, opts) {
    if (!combat.popups) combat.popups = [];
    combat.popups.push({
      x, y, text,
      color: color || PALETTE.vermilion,
      size: (opts && opts.size) || 24,
      burst: Boolean(opts && opts.burst),
      ttl: (opts && opts.ttl) || 1.15,
      vy: (opts && opts.vy) !== undefined ? opts.vy : -28,
      rot: (opts && opts.rot) || 0,
    });
  }

  spawnSparks(combat, x, y, count, color) {
    if (!combat.sparks) combat.sparks = [];
    for (let i = 0; i < count; i += 1) {
      const a = combat.rng.next() * Math.PI * 2;
      const spd = 65 + combat.rng.next() * 145;
      combat.sparks.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 30,
        len: 7 + combat.rng.next() * 6,
        w: 2.2 + combat.rng.next() * 1.4,
        angle: a,
        color: color || (i % 2 === 0 ? PALETTE.ochreLight : PALETTE.vermilionBright),
        ttl: 0.45 + combat.rng.next() * 0.35,
      });
    }
  }

  drawCards(combat, count) {
    let drawn = 0;
    for (let i = 0; i < count; i += 1) {
      if (combat.hand.length >= 10) break;
      if (combat.drawPile.length === 0) {
        if (combat.discardPile.length === 0) break;
        const reshuffled = combat.rng.shuffle(combat.discardPile.map((c) => ({ ...c, lit: false })));
        combat.drawPile.push(...reshuffled);
        combat.discardPile = [];
        combat.reshuffleCount += 1;
      }
      const nextCard = combat.drawPile.pop();
      if (nextCard) {
        nextCard.lit = false;
        combat.hand.push(nextCard);
        drawn += 1;
      }
    }
    return drawn;
  }

  igniteRandomCards(combat, count) {
    let litDone = 0;
    for (let i = 0; i < count; i += 1) {
      const candidates = combat.hand.filter((c) => !c.lit && !c.noIgnite && c.archetype !== 'curse');
      if (candidates.length === 0) break;
      const pick = combat.rng.pick(candidates);
      if (pick) {
        pick.lit = true;
        litDone += 1;
      }
    }
    return litDone;
  }

  snuffLitCards(combat, maxCount) {
    let snuffed = 0;
    for (const c of combat.hand) {
      if (c.lit) {
        c.lit = false;
        snuffed += 1;
        if (maxCount && snuffed >= maxCount) break;
      }
    }
    if (snuffed > 0) {
      const gain = snuffed * StrikerMechanic.snuffBlockPerLit(combat);
      combat.hero.block += gain;
      this.spawnPopup(combat, combat.hero.x + 12, combat.hero.y - 96, `+${gain} SNUFF BLK`, PALETTE.blueSoft, { size: 18 });
    }
    return snuffed;
  }

  dealDamageToEnemy(combat, enemy, rawAmount) {
    if (!enemy || !enemy.alive || rawAmount <= 0) return 0;
    let remaining = rawAmount;
    if (enemy.block > 0) {
      const absorbed = Math.min(enemy.block, remaining);
      enemy.block -= absorbed;
      remaining -= absorbed;
    }
    if (remaining > 0) {
      enemy.hp = Math.max(0, enemy.hp - remaining);
      enemy.recoil = 14;
      combat.totalDamageDealt += remaining;
      this.spawnPopup(combat, enemy.x - 16, enemy.y - 68, `-${remaining}!`, PALETTE.vermilionBright, { size: 28, burst: remaining >= 14 });
      this.spawnSparks(combat, enemy.x - 20, enemy.y - 20, remaining >= 14 ? 12 : 6);
    } else {
      this.spawnPopup(combat, enemy.x - 10, enemy.y - 60, 'BLOCKED', PALETTE.blueSoft, { size: 18 });
    }
    if (enemy.hp <= 0) {
      enemy.alive = false;
      enemy.block = 0;
    }
    return remaining;
  }

  dealDamageToHero(combat, rawAmount, ignoreBlock) {
    if (rawAmount <= 0 || combat.outcome) return 0;
    let remaining = rawAmount;
    if (!ignoreBlock && combat.hero.block > 0) {
      const absorbed = Math.min(combat.hero.block, remaining);
      combat.hero.block -= absorbed;
      remaining -= absorbed;
    }
    if (remaining > 0) {
      combat.hero.hp = Math.max(0, combat.hero.hp - remaining);
      combat.shakeTime = 0.22;
      this.spawnPopup(combat, combat.hero.x, combat.hero.y - 78, `-${remaining}`, PALETTE.vermilionBright, { size: 26, burst: remaining >= 10 });
    } else {
      this.spawnPopup(combat, combat.hero.x, combat.hero.y - 78, 'BLOCKED!', PALETTE.blueSoft, { size: 19 });
    }
    if (combat.hero.hp <= 0) combat.outcome = 'defeat';
    return remaining;
  }

  advanceStrikerNotch(combat, delta) {
    if (!delta || delta <= 0) return;
    const next = combat.strikerNotches + delta;
    if (next > StrikerMechanic.MAX_NOTCHES) {
      combat.strikerNotches = 0;
      combat.backfiresTriggered += 1;
      this.dealDamageToHero(combat, StrikerMechanic.OVERSTRIKE_SELF_DMG, true);
      this.spawnPopup(combat, 640, 154, `OVERSTRIKE! -${StrikerMechanic.OVERSTRIKE_SELF_DMG} HP`, PALETTE.vermilionBright, { size: 22, burst: true });
      if (typeof MatchAudio !== 'undefined') MatchAudio.play('backfire');
    } else {
      combat.strikerNotches = next;
      if (StrikerMechanic.hasRelic(combat, 'kiosk_bell')) {
        combat.hero.block += 2 * delta;
      }
    }
  }

  checkVictory(combat) {
    if (combat.outcome) return;
    if (combat.enemies.every((e) => !e.alive)) {
      combat.outcome = 'victory';
      if (StrikerMechanic.hasRelic(combat, 'pocket_matchsafe')) {
        combat.hero.hp = Math.min(combat.hero.maxHp, combat.hero.hp + 5);
      }
      if (typeof MatchAudio !== 'undefined') MatchAudio.play('victory');
    }
  }

  startTurn(combat) {
    combat.turn += 1;
    combat.cardsPlayedThisTurn = 0;
    combat.flareRefundUsed = false;

    if (StrikerMechanic.hasRelic(combat, 'cobalt_stencil')) {
      combat.hero.block = Math.min(6, combat.hero.block);
    } else {
      combat.hero.block = 0;
    }
    if (combat.hero.plated > 0) combat.hero.block += combat.hero.plated;
    if (combat.turn === 1 && StrikerMechanic.hasRelic(combat, 'royal_press_seal')) {
      combat.hero.block += 4;
    }

    combat.energy = combat.maxEnergy + (combat.nextTurnEnergy || 0) + (combat.turn === 1 && StrikerMechanic.hasRelic(combat, 'royal_press_seal') ? 1 : 0);
    combat.nextTurnEnergy = 0;

    let drawCount = 5;
    if (combat.turn === 1 && StrikerMechanic.hasRelic(combat, 'dry_cedar_box')) drawCount += 1;
    if (combat.strikerNotches === 0 && StrikerMechanic.hasRelic(combat, 'printmakers_loupe')) drawCount += 1;
    this.drawCards(combat, drawCount);

    if (combat.turn === 1 && (StrikerMechanic.hasRelic(combat, 'tinder_ribbon') || StrikerMechanic.hasRelic(combat, 'four_color_crown'))) {
      this.igniteRandomCards(combat, 1);
    }
  }

  createCombat(runState, enemyIds, encounterKind) {
    const rng = runState.rng.fork(`combat_${runState.act}_${runState.room}_${runState.battlesWon}`);
    const relicIds = runState.relics.map((r) => r.id);
    const hasBonusEnergy = relicIds.some((id) =>
      id === 'grand_striker_board' || id === 'four_color_crown' || id === 'sovereign_tin_vault'
    );
    const maxEnergy = 3 + (hasBonusEnergy ? 1 : 0);

    const deckInstances = runState.deck.map((c) => this.makeCardInstance(c.id, c.upgraded));
    const innates = deckInstances.filter((c) => c.innate);
    const nonInnates = rng.shuffle(deckInstances.filter((c) => !c.innate));
    // Push innates to top of stack (end of array) so Turn 1 draws them!
    const drawPile = [...nonInnates, ...innates];

    const enemies = enemyIds.map((id, idx) =>
      this.createEnemyInstance(id, idx, enemyIds.length, runState.ascension, rng)
    );
    const heroCls = runState.heroClass || HERO_CLASSES[0];

    const combat = {
      rng,
      encounterKind: encounterKind || 'battle',
      actIndex: runState.act,
      actLabel: `ACT ${ACT_DEFINITIONS[runState.act - 1].roman}: ${ACT_DEFINITIONS[runState.act - 1].name}`,
      room: runState.room,
      totalRooms: 15,
      seed: runState.seed,
      gold: runState.gold,
      ascension: runState.ascension,
      relics: runState.relics,
      relicIds,
      turn: 0,
      energy: maxEnergy,
      maxEnergy,
      nextTurnEnergy: 0,
      strikerNotches: 0,
      drawPile,
      hand: [],
      discardPile: [],
      exhaustPile: [],
      hero: {
        name: heroCls.name,
        x: 204,
        y: 294,
        hp: runState.hp,
        maxHp: runState.maxHp,
        block: 0,
        lunge: 0,
        spark: 0,
        plated: 0,
        thorns: 0,
        vuln: 0,
        weak: 0,
      },
      enemies,
      selectedCardIndex: -1,
      hoveredCardIndex: -1,
      selectedEnemyIndex: 0,
      attacksPlayed: 0,
      skillsPlayed: 0,
      cardsPlayedThisTurn: 0,
      flaresTriggered: 0,
      backfiresTriggered: 0,
      reshuffleCount: 0,
      totalDamageDealt: 0,
      bestSingleHit: 0,
      flareRefundUsed: false,
      outcome: null,
      popups: [],
      sparks: [],
      shakeTime: 0,
      lastLog: 'Strike cards to heat the Strip, then cash out with Flare!',
    };

    if (StrikerMechanic.hasRelic(combat, 'brass_flint_wheel')) combat.strikerNotches = Math.min(5, combat.strikerNotches + 1);
    if (StrikerMechanic.hasRelic(combat, 'imperial_matchbox')) {
      combat.strikerNotches = Math.min(5, combat.strikerNotches + 2);
      combat.hero.spark += 2;
    }
    if (StrikerMechanic.hasRelic(combat, 'grand_striker_board')) combat.strikerNotches = Math.min(5, combat.strikerNotches + 2);
    if (StrikerMechanic.hasRelic(combat, 'chipboard_sleeve')) combat.hero.block += 6;
    if (StrikerMechanic.hasRelic(combat, 'copper_rivet')) combat.hero.plated += 1;
    if (StrikerMechanic.hasRelic(combat, 'wardens_tin_seal')) combat.hero.plated += 2;
    if (StrikerMechanic.hasRelic(combat, 'sovereign_tin_vault')) combat.hero.plated += 3;
    if (StrikerMechanic.hasRelic(combat, 'bellows_pin')) combat.hero.spark += 1;
    if (StrikerMechanic.hasRelic(combat, 'brass_thimble')) combat.hero.thorns += 2;
    if (StrikerMechanic.hasRelic(combat, 'phosphor_vial') || StrikerMechanic.hasRelic(combat, 'foundry_stoker_pin')) {
      for (const e of combat.enemies) e.scorch += 3;
    }
    if (StrikerMechanic.hasRelic(combat, 'brimstone_bell')) {
      for (const e of combat.enemies) e.vuln += 1;
    }

    this.startTurn(combat);
    return combat;
  }

  firstLivingEnemyIndex(combat) {
    return combat.enemies.findIndex((e) => e.alive);
  }

  canPlayCard(combat, handIndex) {
    if (!combat || combat.outcome) return false;
    const card = combat.hand[handIndex];
    if (!card || card.unplayable) return false;
    return card.cost <= combat.energy;
  }

  usePotion(combat, runState, slotIndex) {
    if (!combat || combat.outcome || !runState.potions) return false;
    const potion = runState.potions[slotIndex];
    if (!potion) return false;
    runState.potions.splice(slotIndex, 1);

    if (potion.effect === 'dmg_all') {
      for (const foe of combat.enemies) {
        if (foe.alive) this.dealDamageToEnemy(combat, foe, potion.amount);
      }
    } else if (potion.effect === 'heal') {
      combat.hero.hp = Math.min(combat.hero.maxHp, combat.hero.hp + potion.amount);
      this.spawnPopup(combat, combat.hero.x, combat.hero.y - 80, `+${potion.amount} HP`, PALETTE.greenSoft, { size: 20 });
    } else if (potion.effect === 'notch') {
      combat.strikerNotches = Math.min(StrikerMechanic.MAX_NOTCHES, combat.strikerNotches + potion.amount);
    } else if (potion.effect === 'snuff_block') {
      combat.hero.block += potion.amount;
      this.snuffLitCards(combat, 0);
    } else if (potion.effect === 'energy_draw') {
      combat.energy += potion.amount;
      this.drawCards(combat, 2);
    } else if (potion.effect === 'scorch_all') {
      for (const foe of combat.enemies) {
        if (foe.alive) {
          foe.scorch += potion.amount;
          foe.vuln += 2;
        }
      }
    } else if (potion.effect === 'spark') {
      combat.hero.spark += potion.amount;
    } else if (potion.effect === 'draw') {
      this.drawCards(combat, potion.amount);
    } else if (potion.effect === 'plated') {
      combat.hero.plated += potion.amount;
    } else if (potion.effect === 'ignite_energy') {
      this.igniteRandomCards(combat, potion.amount);
      combat.energy += 1;
    }

    if (typeof MatchAudio !== 'undefined') MatchAudio.play('potion');
    combat.lastLog = `Used ${potion.name}!`;
    this.checkVictory(combat);
    return true;
  }

  playCard(combat, handIndex, targetEnemyIndex) {
    if (!this.canPlayCard(combat, handIndex)) return false;
    const card = combat.hand[handIndex];
    let targetIdx = targetEnemyIndex;
    if (targetIdx === undefined || targetIdx < 0 || !combat.enemies[targetIdx] || !combat.enemies[targetIdx].alive) {
      targetIdx = this.firstLivingEnemyIndex(combat);
    }
    const targetEnemy = targetIdx >= 0 ? combat.enemies[targetIdx] : null;
    if (card.target === 'enemy' && !targetEnemy) return false;

    combat.energy -= card.cost;
    combat.hand.splice(handIndex, 1);
    combat.selectedCardIndex = -1;
    combat.cardsPlayedThisTurn += 1;

    const livingEnemies = combat.enemies.filter((e) => e.alive);
    const isFlare = Boolean(card.isFlare);

    if (card.damage || card.damageFromBlock) {
      const hits = card.hits || 1;
      const targets = card.target === 'all' ? livingEnemies : (targetEnemy ? [targetEnemy] : []);
      let totalLanded = 0;
      for (let h = 0; h < hits; h += 1) {
        for (const foe of targets) {
          if (!foe.alive) continue;
          const dmg = StrikerMechanic.computeCardDamage(combat, card, foe);
          this.dealDamageToEnemy(combat, foe, dmg);
          totalLanded += dmg;
        }
      }
      if (totalLanded > combat.bestSingleHit) combat.bestSingleHit = totalLanded;
      combat.hero.lunge = 18;
      if (targets.length > 0) {
        const hitFoe = targets[0];
        combat.lastCastEffect = {
          cardLabel: card.upgraded ? `${card.name.toUpperCase()}+` : card.name.toUpperCase(),
          x1: combat.hero.x + 114,
          y1: combat.hero.y - 46,
          x2: hitFoe.x - 52,
          y2: hitFoe.y - 18,
          dmgText: `-${totalLanded}`,
          subText: isFlare ? 'PHOSPHOR FLARE!' : card.notch ? `+${card.notch} NOTCH · ${Math.min(5, combat.strikerNotches + card.notch)}/5 HOT!` : 'DIRECT STRIKE!',
          ttl: 0.72,
        };
      }
      combat.attacksPlayed += 1;
      if (StrikerMechanic.hasRelic(combat, 'press_counter') && combat.attacksPlayed % 3 === 0) {
        this.advanceStrikerNotch(combat, 1);
      }
      if (typeof MatchAudio !== 'undefined') MatchAudio.play(isFlare ? 'flare' : 'strike');
    } else if (card.type === 'Skill') {
      combat.skillsPlayed += 1;
      if (StrikerMechanic.hasRelic(combat, 'prussian_plate') && combat.skillsPlayed % 3 === 0) {
        combat.hero.block += 6;
      }
      if (typeof MatchAudio !== 'undefined') MatchAudio.play(card.block ? 'block' : 'card');
    } else {
      if (typeof MatchAudio !== 'undefined') MatchAudio.play('card');
    }

    const blk = StrikerMechanic.computeCardBlock(combat, card);
    if (blk > 0) {
      combat.hero.block += blk;
      this.spawnPopup(combat, combat.hero.x - 10, combat.hero.y - 84, `+${blk} BLK`, PALETTE.blueSoft, { size: 19 });
    }
    if (card.doubleBlock && combat.hero.block > 0) {
      combat.hero.block *= 2;
      this.spawnPopup(combat, combat.hero.x - 10, combat.hero.y - 84, `×2 BLK`, PALETTE.blueSoft, { size: 20 });
    }

    if (isFlare) {
      combat.flaresTriggered += 1;
      combat.strikerNotches = 0;
      if (StrikerMechanic.hasRelic(combat, 'spark_caliper') && !combat.flareRefundUsed) {
        combat.flareRefundUsed = true;
        combat.energy += 1;
      }
      if (StrikerMechanic.hasRelic(combat, 'kiln_keystone')) {
        for (const foe of combat.enemies) {
          if (foe.alive) this.dealDamageToEnemy(combat, foe, 8);
        }
      }
    }

    if (card.snuffLit) this.snuffLitCards(combat, card.id === 'brass_lid' ? 1 : 0);
    if (card.setNotch) combat.strikerNotches = Math.min(StrikerMechanic.MAX_NOTCHES, card.setNotch);
    if (card.notch) this.advanceStrikerNotch(combat, card.notch);

    const applyStatusTargets = card.target === 'all' ? livingEnemies : (targetEnemy ? [targetEnemy] : []);
    if (card.scorch) {
      const extra = StrikerMechanic.hasRelic(combat, 'sulfur_press') ? 2 : 0;
      const amt = card.lit ? Math.floor((card.scorch + extra) * StrikerMechanic.litMultiplier(combat)) : (card.scorch + extra);
      for (const foe of applyStatusTargets) {
        if (foe.alive) foe.scorch += amt;
      }
    }
    if (card.scorchAll) {
      const extra = StrikerMechanic.hasRelic(combat, 'sulfur_press') ? 2 : 0;
      for (const foe of livingEnemies) {
        if (foe.alive) foe.scorch += card.scorchAll + extra;
      }
    }
    if (card.doubleScorch && targetEnemy && targetEnemy.alive) targetEnemy.scorch *= 2;
    if (card.vuln) {
      for (const foe of applyStatusTargets) if (foe.alive) foe.vuln += card.vuln;
    }
    if (card.weak) {
      for (const foe of applyStatusTargets) if (foe.alive) foe.weak += card.weak;
    }
    if (card.weakAll) {
      for (const foe of livingEnemies) if (foe.alive) foe.weak += card.weakAll;
    }

    if (card.spark) combat.hero.spark += card.spark;
    if (card.plated) combat.hero.plated += card.plated;
    if (card.thorns) combat.hero.thorns += card.thorns;
    if (card.energyGain) combat.energy += card.energyGain;
    if (card.energyNext) combat.nextTurnEnergy += card.energyNext;
    if (card.heal) combat.hero.hp = Math.min(combat.hero.maxHp, combat.hero.hp + card.heal);

    if (card.exhaustAsh) {
      const kept = [];
      for (const hc of combat.hand) {
        if (hc.archetype === 'curse') combat.exhaustPile.push(hc);
        else kept.push(hc);
      }
      combat.hand = kept;
    }

    if (card.draw) this.drawCards(combat, card.draw);
    if (card.drawIfHot && combat.strikerNotches >= 3) this.drawCards(combat, card.drawIfHot);
    if (card.ignite) this.igniteRandomCards(combat, card.ignite);
    if (StrikerMechanic.hasRelic(combat, 'copper_bellows') && combat.cardsPlayedThisTurn === 2) {
      this.igniteRandomCards(combat, 1);
    }

    card.lit = false;
    if (card.exhaust || card.type === 'Power') combat.exhaustPile.push(card);
    else combat.discardPile.push(card);

    combat.lastLog = `Played ${card.name}.`;
    if (combat.selectedEnemyIndex < 0 || !combat.enemies[combat.selectedEnemyIndex] || !combat.enemies[combat.selectedEnemyIndex].alive) {
      combat.selectedEnemyIndex = Math.max(0, this.firstLivingEnemyIndex(combat));
    }
    this.checkVictory(combat);
    return true;
  }

  endTurn(combat) {
    if (!combat || combat.outcome) return;
    combat.selectedCardIndex = -1;

    // 1. Unplayed LIT cards trigger BACKFIRE risk!
    const litCards = combat.hand.filter((c) => c.lit);
    if (litCards.length > 0) {
      const selfDmg = litCards.length * StrikerMechanic.backfireDamagePerLit(combat);
      combat.backfiresTriggered += 1;
      this.dealDamageToHero(combat, selfDmg, true);
      this.spawnPopup(combat, 640, 152, `BACKFIRE! -${selfDmg} HP`, PALETTE.vermilionBright, { size: 22, burst: true });
      if (!StrikerMechanic.hasRelic(combat, 'velvet_snuff_cap')) {
        for (let i = 0; i < litCards.length; i += 1) {
          combat.discardPile.push(this.makeCardInstance('ash_clinker', false));
        }
      }
      if (typeof MatchAudio !== 'undefined') MatchAudio.play('backfire');
    }

    // 2. Keep RETAIN cards in hand; discard the rest (triggering Sulfur Fume if unplayed)
    const retained = [];
    for (const c of combat.hand) {
      if (c.endTurnSelfDmg && !combat.outcome) this.dealDamageToHero(combat, c.endTurnSelfDmg, true);
      c.lit = false;
      if (c.retain) retained.push(c);
      else combat.discardPile.push(c);
    }
    combat.hand = retained;
    if (combat.outcome) return;

    // 3. Snapshot exact displayed enemy intents BEFORE enemy phase (100% intent parity!)
    const plannedMoves = combat.enemies.map((foe) => {
      const move = this.currentEnemyMove(foe);
      const dmg = StrikerMechanic.computeEnemyIntentDamage(combat, foe, move);
      return { foe, move, dmg };
    });

    const pendingHeroVuln = [];
    const pendingHeroWeak = [];
    for (const plan of plannedMoves) {
      const { foe, move, dmg } = plan;
      if (!foe.alive || combat.outcome) continue;

      if (foe.scorch > 0) {
        this.dealDamageToEnemy(combat, foe, foe.scorch);
        foe.scorch = Math.max(0, foe.scorch - 1);
      }
      if (!foe.alive) continue;

      foe.block = foe.plated > 0 ? foe.plated : 0;
      const hits = move.type === 'multi' ? (move.hits || 2) : (dmg > 0 ? 1 : 0);
      if (move.block) foe.block += move.block;
      if (move.spark) foe.spark += move.spark;

      for (let h = 0; h < hits; h += 1) {
        if (combat.outcome) break;
        this.dealDamageToHero(combat, dmg, false);
        if (combat.hero.thorns > 0 && foe.alive) {
          this.dealDamageToEnemy(combat, foe, combat.hero.thorns);
        }
      }
      if (move.vuln && !combat.outcome) pendingHeroVuln.push(move.vuln);
      if (move.weak && !combat.outcome) pendingHeroWeak.push(move.weak);
      if (move.curseId && !combat.outcome) combat.discardPile.push(this.makeCardInstance(move.curseId, false));

      if (foe.vuln > 0) foe.vuln -= 1;
      if (foe.weak > 0) foe.weak -= 1;
      foe.moveIndex += 1;
    }

    if (combat.hero.vuln > 0) combat.hero.vuln -= 1;
    if (combat.hero.weak > 0) combat.hero.weak -= 1;
    for (const v of pendingHeroVuln) combat.hero.vuln += v;
    for (const w of pendingHeroWeak) combat.hero.weak += w;

    this.checkVictory(combat);
    if (!combat.outcome) this.startTurn(combat);
  }

  updateVisuals(combat, dt) {
    if (!combat) return;
    if (combat.hero.lunge > 0) combat.hero.lunge = Math.max(0, combat.hero.lunge - dt * 52);
    if (combat.shakeTime > 0) combat.shakeTime = Math.max(0, combat.shakeTime - dt);
    if (combat.lastCastEffect) {
      combat.lastCastEffect.ttl -= dt;
      if (combat.lastCastEffect.ttl <= 0) combat.lastCastEffect = null;
    }
    for (const foe of combat.enemies) {
      if (foe.recoil > 0) foe.recoil = Math.max(0, foe.recoil - dt * 45);
    }
    if (combat.popups) {
      for (const p of combat.popups) {
        p.ttl -= dt;
        p.y += (p.vy || 0) * dt;
      }
      combat.popups = combat.popups.filter((p) => p.ttl > 0);
    }
    if (combat.sparks) {
      for (const s of combat.sparks) {
        s.ttl -= dt;
        s.x += (s.vx || 0) * dt;
        s.y += (s.vy || 0) * dt;
        s.vy = (s.vy || 0) + 220 * dt;
      }
      combat.sparks = combat.sparks.filter((s) => s.ttl > 0);
    }
  }
}

const CombatSystem = new CombatEngine();

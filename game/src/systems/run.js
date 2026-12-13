// Full Roguelike Run Controller — 3 Classes, 10 Potions, Synergy Analyzer, Shop/Rest/Events, Codex & Shot Builder.

class RunController {
  constructor() {
    this.CODEX_STORAGE_KEY = 'matchstrike_codex_v2';
  }

  loadCodex() {
    const empty = {
      cards: [...STARTER_DECK_IDS],
      relics: ['brass_flint_wheel'],
      potions: ['phosphor_bomb', 'tin_salve'],
      foes: [],
      bosses: [],
      events: [],
      actsCleared: [],
      runsPlayed: 0,
      runsWon: 0,
      bestScore: 0,
      unlockedAscension: 0,
    };
    if (typeof window === 'undefined' || !window.localStorage) return empty;
    try {
      const raw = window.localStorage.getItem(this.CODEX_STORAGE_KEY);
      if (!raw) return empty;
      return { ...empty, ...JSON.parse(raw) };
    } catch {
      return empty;
    }
  }

  saveCodex(codex) {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      window.localStorage.setItem(this.CODEX_STORAGE_KEY, JSON.stringify(codex));
    } catch {
      // ignore storage errors
    }
  }

  markDiscovered(list, id) {
    if (id && !list.includes(id)) list.push(id);
  }

  countDeckArchetypes(deck) {
    const counts = { strike: 0, flare: 0, flint: 0, curse: 0 };
    for (const c of deck) {
      const def = CARD_BY_ID[c.id] || c;
      if (counts[def.archetype] !== undefined) counts[def.archetype] += 1;
    }
    return counts;
  }

  computeSynergyCallout(deck, card) {
    const counts = this.countDeckArchetypes(deck);
    const notchCards = deck.filter((c) => (CARD_BY_ID[c.id] || c).notch).length;
    const igniteCards = deck.filter((c) => (CARD_BY_ID[c.id] || c).ignite).length;
    const blockCards = deck.filter((c) => (CARD_BY_ID[c.id] || c).block).length;
    const scorchCards = deck.filter((c) => (CARD_BY_ID[c.id] || c).scorch || (CARD_BY_ID[c.id] || c).scorchAll).length;

    if (card.isFlare) return `CASHES OUT ${notchCards} NOTCH CARDS (+8/NOTCH)`;
    if (card.snuffLit) return `SAFE SNUFF FOR ${igniteCards} IGNITE CARDS`;
    if (card.doubleScorch || card.scorch) return scorchCards > 0 ? `STACKS WITH ${scorchCards} SCORCH CARDS` : 'IGNITES SCORCH ENGINE';
    if (card.damageFromBlock || card.doubleBlock) return `SCALES WITH ${blockCards} TIN BLOCK CARDS`;
    if (card.ignite) return `IGNITES ${counts.strike + counts.flare} ATTACKS (+50%)`;
    if (card.notch) return `FEEDS ${counts.flare} PHOSPHOR FLARE FINISHERS`;
    const label = ARCHETYPE_COLORS[card.archetype] ? ARCHETYPE_COLORS[card.archetype].label : 'DECK';
    return `SYNCS WITH ${counts[card.archetype] || 1} ${label} CARDS`;
  }

  createRun(seedInput, ascensionLevel, classId) {
    const seed = String(seedInput || MatchRNG.dailySeedCode());
    const rng = MatchRNG.createRng(seed);
    const asc = ASCENSION_DEFINITIONS[Math.max(0, Math.min(ASCENSION_DEFINITIONS.length - 1, ascensionLevel || 0))];
    const heroClass = CLASS_BY_ID[classId] || HERO_CLASSES[0];
    const codex = this.loadCodex();
    codex.runsPlayed += 1;

    const deck = heroClass.startDeck.map((id) => ({ id, upgraded: false }));
    const relics = [RELIC_BY_ID[heroClass.startRelic] || RELIC_BY_ID.brass_flint_wheel];
    const potions = heroClass.startPotions.map((id) => POTION_BY_ID[id]).filter(Boolean);
    const maps = {
      1: MapSystem.generateActMap(1, rng),
      2: MapSystem.generateActMap(2, rng),
      3: MapSystem.generateActMap(3, rng),
    };

    const run = {
      seed,
      rng,
      ascension: asc,
      heroClass,
      screen: 'map',
      prevScreen: 'map',
      act: 1,
      room: 0,
      hp: heroClass.maxHp,
      maxHp: heroClass.maxHp,
      gold: asc.startGold,
      deck,
      relics,
      potions,
      maxPotions: 3,
      maps,
      combat: null,
      reward: null,
      shop: null,
      activeEvent: null,
      codex,
      battlesWon: 0,
      elitesWon: 0,
      bossesSlain: 0,
      totalDamage: 0,
      bestTurnHit: 0,
      flaresTriggered: 0,
      turnsPlayed: 0,
      unlocksEarned: [],
      viewingAct: 1,
    };

    for (const c of deck) this.markDiscovered(run.codex.cards, c.id);
    for (const r of relics) this.markDiscovered(run.codex.relics, r.id);
    for (const p of potions) this.markDiscovered(run.codex.potions, p.id);
    this.saveCodex(run.codex);
    return run;
  }

  pickUnownedRelic(run, rarity) {
    const owned = new Set(run.relics.map((r) => r.id));
    let pool = RELIC_CATALOG.filter((r) => !owned.has(r.id) && r.rarity === rarity);
    if (pool.length === 0) pool = RELIC_CATALOG.filter((r) => !owned.has(r.id) && r.rarity !== 'starter');
    return run.rng.pick(pool) || RELIC_CATALOG[3];
  }

  grantRelic(run, relic) {
    if (!relic) return;
    if (!run.relics.some((r) => r.id === relic.id)) {
      run.relics.push(relic);
      this.markDiscovered(run.codex.relics, relic.id);
      if (relic.id === 'waxed_twine') {
        run.maxHp += 8;
        run.hp += 8;
      }
      this.saveCodex(run.codex);
    }
  }

  grantPotion(run, potion) {
    if (!potion || run.potions.length >= run.maxPotions) return false;
    run.potions.push(potion);
    this.markDiscovered(run.codex.potions, potion.id);
    this.saveCodex(run.codex);
    return true;
  }

  addCardToDeck(run, cardId, upgraded) {
    if (!CARD_BY_ID[cardId]) return;
    run.deck.push({ id: cardId, upgraded: Boolean(upgraded) });
    this.markDiscovered(run.codex.cards, cardId);
    this.saveCodex(run.codex);
  }

  buildEncounterEnemies(run, node) {
    const act = run.act;
    if (node.type === 'boss') {
      const bossId = node.bossId || run.maps[act].bossId;
      this.markDiscovered(run.codex.bosses, bossId);
      return [bossId];
    }
    if (node.type === 'elite') {
      const elites = ENEMY_CATALOG.filter((e) => e.act === act && e.tier === 'elite');
      const main = run.rng.pick(elites);
      const normals = ENEMY_CATALOG.filter((e) => e.act === act && e.tier === 'normal');
      const helper = run.rng.pick(normals);
      this.markDiscovered(run.codex.foes, main.id);
      this.markDiscovered(run.codex.foes, helper.id);
      return [main.id, helper.id];
    }
    const normals = ENEMY_CATALOG.filter((e) => e.act === act && e.tier === 'normal');
    const count = node.floor >= 4 && run.rng.next() < 0.65 ? 2 : 1;
    const pool = run.rng.shuffle(normals).slice(0, count);
    for (const e of pool) this.markDiscovered(run.codex.foes, e.id);
    return pool.map((e) => e.id);
  }

  buildRewardDraft(run, encounterKind) {
    const rng = run.rng.fork(`reward_${run.act}_${run.room}_${run.battlesWon}`);
    const rareChance = encounterKind === 'boss' ? 0.95 : encounterKind === 'elite' ? 0.45 : 0.16;
    const uncChance = encounterKind === 'elite' ? 0.85 : 0.55;
    const picks = [];
    const used = new Set();

    for (let i = 0; i < 3; i += 1) {
      const roll = rng.next();
      const targetRarity = roll < rareChance ? 'rare' : roll < uncChance ? 'uncommon' : 'common';
      let pool = DRAFTABLE_CARDS.filter((c) => c.rarity === targetRarity && !used.has(c.id));
      if (pool.length === 0) pool = DRAFTABLE_CARDS.filter((c) => !used.has(c.id));
      const picked = rng.pick(pool);
      if (picked) {
        used.add(picked.id);
        this.markDiscovered(run.codex.cards, picked.id);
        picks.push({ ...picked, synergy: this.computeSynergyCallout(run.deck, picked) });
      }
    }

    const baseGold = encounterKind === 'boss' ? 85 : encounterKind === 'elite' ? 48 : 26;
    const relicBonusGold = run.relics.some((r) => r.id === 'kiosk_penny') ? 15 : 0;
    const goldGain = baseGold + relicBonusGold;
    run.gold += goldGain;

    let bonusRelic = null;
    if (encounterKind === 'elite') bonusRelic = this.pickUnownedRelic(run, rng.next() < 0.35 ? 'rare' : 'uncommon');
    else if (encounterKind === 'boss') bonusRelic = this.pickUnownedRelic(run, 'boss');

    const bonusPotion = (encounterKind !== 'battle' || rng.next() < 0.42) ? rng.pick(POTION_CATALOG) : null;

    return {
      encounterKind,
      goldGain,
      cards: picks,
      cardPicked: false,
      bonusRelic,
      relicClaimed: false,
      bonusPotion,
      potionClaimed: false,
      rerollCost: 20,
    };
  }

  enterMapNode(run, nodeId) {
    const map = run.maps[run.act];
    const reachable = MapSystem.reachableNodeIds(map);
    if (!reachable.includes(nodeId)) return false;
    const node = map.byId[nodeId];
    if (!node) return false;

    map.currentNodeId = nodeId;
    node.visited = true;
    map.visitedIds.push(nodeId);
    run.room = node.floor;
    run.viewingAct = run.act;

    if (node.type === 'battle' || node.type === 'elite' || node.type === 'boss') {
      const foeIds = this.buildEncounterEnemies(run, node);
      run.combat = CombatSystem.createCombat(run, foeIds, node.type);
      run.screen = 'battle';
    } else if (node.type === 'shop') {
      const discount = run.relics.some((r) => r.id === 'foundry_ticket') ? 0.8 : 1.0;
      const cards = run.rng.shuffle(DRAFTABLE_CARDS).slice(0, 4).map((c) => ({
        ...c,
        price: Math.round((c.rarity === 'rare' ? 95 : c.rarity === 'uncommon' ? 60 : 40) * discount),
        sold: false,
      }));
      const relic = this.pickUnownedRelic(run, 'uncommon');
      const potion = run.rng.pick(POTION_CATALOG);
      run.shop = {
        cards,
        relic: relic ? { ...relic, price: Math.round(115 * discount), sold: false } : null,
        potion: potion ? { ...potion, price: Math.round(45 * discount), sold: false } : null,
        removePrice: Math.round(50 * discount),
        removed: false,
      };
      run.screen = 'shop';
    } else if (node.type === 'rest') {
      run.screen = 'rest';
    } else if (node.type === 'event') {
      const ev = run.rng.pick(EVENT_CATALOG) || EVENT_CATALOG[0];
      this.markDiscovered(run.codex.events, ev.id);
      run.activeEvent = { ...ev };
      run.screen = 'event';
    }
    this.saveCodex(run.codex);
    return true;
  }

  finalizeCombatOutcome(run) {
    if (!run.combat || !run.combat.outcome) return;
    run.hp = run.combat.hero.hp;
    run.totalDamage += run.combat.totalDamageDealt;
    run.flaresTriggered += run.combat.flaresTriggered;
    run.turnsPlayed += run.combat.turn;
    if (run.combat.bestSingleHit > run.bestTurnHit) run.bestTurnHit = run.combat.bestSingleHit;

    if (run.combat.outcome === 'defeat') {
      run.codex.bestScore = Math.max(run.codex.bestScore, this.computeRunScore(run));
      this.saveCodex(run.codex);
      run.screen = 'gameover';
      return;
    }

    run.battlesWon += 1;
    if (run.combat.encounterKind === 'elite') run.elitesWon += 1;
    if (run.combat.encounterKind === 'boss') {
      run.bossesSlain += 1;
      this.markDiscovered(run.codex.actsCleared, run.act);
      if (run.act >= 3) {
        run.codex.runsWon += 1;
        run.codex.unlockedAscension = Math.min(9, Math.max(run.codex.unlockedAscension, run.ascension.level + 1));
        run.unlocksEarned.push('PROOF II: HOT PRESS', 'MASTER PHILLUMENY SEAL', 'SOLAR MATCHBOOK FOIL');
        run.codex.bestScore = Math.max(run.codex.bestScore, this.computeRunScore(run));
        this.saveCodex(run.codex);
        run.screen = 'victory';
        return;
      }
    }

    run.reward = this.buildRewardDraft(run, run.combat.encounterKind);
    run.combat = null;
    run.screen = 'reward';
  }

  pickRewardCard(run, index) {
    if (!run.reward || run.reward.cardPicked) return false;
    const chosen = run.reward.cards[index];
    if (!chosen) return false;
    this.addCardToDeck(run, chosen.id, false);
    run.reward.cardPicked = true;
    run.reward.pickedId = chosen.id;
    if (typeof MatchAudio !== 'undefined') MatchAudio.play('card');
    if ((!run.reward.bonusRelic || run.reward.relicClaimed) && (!run.reward.bonusPotion || run.reward.potionClaimed)) {
      this.advanceAfterReward(run);
    }
    return true;
  }

  claimRewardRelic(run) {
    if (!run.reward || !run.reward.bonusRelic || run.reward.relicClaimed) return false;
    this.grantRelic(run, run.reward.bonusRelic);
    run.reward.relicClaimed = true;
    if (typeof MatchAudio !== 'undefined') MatchAudio.play('victory');
    return true;
  }

  claimRewardPotion(run) {
    if (!run.reward || !run.reward.bonusPotion || run.reward.potionClaimed) return false;
    if (run.potions.length >= run.maxPotions) run.potions.shift();
    this.grantPotion(run, run.reward.bonusPotion);
    run.reward.potionClaimed = true;
    if (typeof MatchAudio !== 'undefined') MatchAudio.play('potion');
    return true;
  }

  rerollRewardCards(run) {
    if (!run.reward || run.reward.cardPicked || run.gold < run.reward.rerollCost) return false;
    run.gold -= run.reward.rerollCost;
    const fresh = this.buildRewardDraft(run, run.reward.encounterKind);
    run.gold -= fresh.goldGain;
    run.reward.cards = fresh.cards;
    run.reward.rerollCost += 15;
    if (typeof MatchAudio !== 'undefined') MatchAudio.play('card');
    return true;
  }

  skipReward(run) {
    if (!run.reward) return;
    if (!run.reward.cardPicked) {
      run.gold += 15;
      run.reward.cardPicked = true;
    }
    if (run.reward.bonusRelic && !run.reward.relicClaimed) this.claimRewardRelic(run);
    if (run.reward.bonusPotion && !run.reward.potionClaimed && run.potions.length < run.maxPotions) this.claimRewardPotion(run);
    this.advanceAfterReward(run);
  }

  advanceAfterReward(run) {
    const wasBoss = run.reward && run.reward.encounterKind === 'boss';
    run.reward = null;
    run.combat = null;
    if (wasBoss && run.act < 3) {
      run.act += 1;
      run.room = 0;
      run.viewingAct = run.act;
      run.hp = Math.min(run.maxHp, run.hp + Math.round(run.maxHp * 0.45));
    }
    run.screen = 'map';
  }

  resolveRest(run, choice) {
    if (choice === 'heal') {
      run.hp = Math.min(run.maxHp, run.hp + Math.round(run.maxHp * 0.35));
    } else if (choice === 'upgrade') {
      const target = run.deck.find((c) => !c.upgraded && CARD_BY_ID[c.id].rarity !== 'curse');
      if (target) target.upgraded = true;
    }
    if (typeof MatchAudio !== 'undefined') MatchAudio.play('block');
    run.screen = 'map';
  }

  resolveEventChoice(run, idx) {
    if (!run.activeEvent) return false;
    const ch = run.activeEvent.choices[idx];
    if (!ch) return false;
    if (ch.goldDelta && ch.goldDelta < 0 && run.gold < -ch.goldDelta) return false;

    if (ch.goldDelta) run.gold = Math.max(0, run.gold + ch.goldDelta);
    if (ch.maxHpDelta) { run.maxHp += ch.maxHpDelta; run.hp += ch.maxHpDelta; }
    if (ch.hpDelta) run.hp = Math.max(1, Math.min(run.maxHp, run.hp + ch.hpDelta));
    if (ch.heal) run.hp = Math.min(run.maxHp, run.hp + ch.heal);
    if (ch.grantRelic) this.grantRelic(run, this.pickUnownedRelic(run, ch.grantRelic));
    if (ch.grantPotions) {
      for (let i = 0; i < ch.grantPotions; i += 1) this.grantPotion(run, run.rng.pick(POTION_CATALOG));
    }
    if (ch.upgradeOne) {
      const target = run.deck.find((c) => !c.upgraded && CARD_BY_ID[c.id].rarity !== 'curse');
      if (target) target.upgraded = true;
    }
    if (ch.grantCardArch) {
      const pool = DRAFTABLE_CARDS.filter((c) => c.archetype === ch.grantCardArch && (!ch.grantRarity || c.rarity === ch.grantRarity));
      const picked = run.rng.pick(pool) || DRAFTABLE_CARDS[0];
      this.addCardToDeck(run, picked.id, false);
    }
    if (ch.grantCards) {
      for (let i = 0; i < ch.grantCards; i += 1) {
        const picked = run.rng.pick(DRAFTABLE_CARDS.filter((c) => c.rarity === 'uncommon'));
        if (picked) this.addCardToDeck(run, picked.id, false);
      }
    }
    if (ch.addCurse) this.addCardToDeck(run, ch.addCurse, false);
    if (ch.removeWeakest) {
      const idxRem = run.deck.findIndex((c) => CARD_BY_ID[c.id].rarity === 'starter');
      if (idxRem >= 0 && run.deck.length > 5) run.deck.splice(idxRem, 1);
    }
    if (ch.purgeCurses) run.deck = run.deck.filter((c) => CARD_BY_ID[c.id].archetype !== 'curse');
    if (typeof MatchAudio !== 'undefined') MatchAudio.play('card');
    run.activeEvent = null;
    run.screen = 'map';
    return true;
  }

  buyShopItem(run, kind, idx) {
    if (!run.shop) return false;
    if (kind === 'card') {
      const item = run.shop.cards[idx];
      if (!item || item.sold || run.gold < item.price) return false;
      run.gold -= item.price;
      item.sold = true;
      this.addCardToDeck(run, item.id, false);
      if (typeof MatchAudio !== 'undefined') MatchAudio.play('card');
      return true;
    }
    if (kind === 'relic' && run.shop.relic && !run.shop.relic.sold && run.gold >= run.shop.relic.price) {
      run.gold -= run.shop.relic.price;
      run.shop.relic.sold = true;
      this.grantRelic(run, RELIC_BY_ID[run.shop.relic.id]);
      if (typeof MatchAudio !== 'undefined') MatchAudio.play('victory');
      return true;
    }
    if (kind === 'potion' && run.shop.potion && !run.shop.potion.sold && run.gold >= run.shop.potion.price) {
      run.gold -= run.shop.potion.price;
      run.shop.potion.sold = true;
      if (run.potions.length >= run.maxPotions) run.potions.shift();
      this.grantPotion(run, POTION_BY_ID[run.shop.potion.id]);
      if (typeof MatchAudio !== 'undefined') MatchAudio.play('potion');
      return true;
    }
    if (kind === 'remove' && !run.shop.removed && run.gold >= run.shop.removePrice && run.deck.length > 5) {
      const idxRem = run.deck.findIndex((c) => CARD_BY_ID[c.id].archetype === 'curse' || CARD_BY_ID[c.id].rarity === 'starter');
      if (idxRem >= 0) {
        run.gold -= run.shop.removePrice;
        run.deck.splice(idxRem, 1);
        run.shop.removed = true;
        if (typeof MatchAudio !== 'undefined') MatchAudio.play('card');
        return true;
      }
    }
    return false;
  }

  computeRunScore(run) {
    return (
      run.battlesWon * 45 +
      run.elitesWon * 110 +
      run.bossesSlain * 280 +
      run.flaresTriggered * 25 +
      run.gold +
      (run.screen === 'victory' ? 500 : 0) +
      run.ascension.level * 200
    );
  }

  buildShowcaseRun(shotKey) {
    const run = this.createRun('MS-1934', 0, 'matchmaker');
    run.act = 2;
    run.viewingAct = 2;
    run.room = 7;
    run.hp = 56;
    run.maxHp = 72;
    run.gold = 142;
    run.battlesWon = 14;
    run.elitesWon = 3;
    run.bossesSlain = 1;
    run.flaresTriggered = 9;
    run.totalDamage = 842;
    run.bestTurnHit = 57;
    run.turnsPlayed = 42;

    run.deck = [
      'match_strike', 'match_strike', 'tin_guard', 'tin_guard', 'quick_flick', 'kindle_press',
      'striker_slash', 'striker_slash', 'sulfur_spark', 'double_strike', 'box_edge_rip', 'flint_ricochet', 'chain_spark',
      'phosphor_flare', 'bellows_draft', 'copper_snuffer', 'kiln_vent', 'cinder_sweep', 'scorch_brand', 'flare_conduit',
      'tin_buckler', 'tin_buckler', 'rivet_wall', 'flint_wheel', 'press_plate', 'steam_valve',
    ].map((id, i) => ({ id, upgraded: i === 13 || i === 20 }));

    run.relics = [
      RELIC_BY_ID.brass_flint_wheel,
      RELIC_BY_ID.red_tip_wax,
      RELIC_BY_ID.tin_snuffer,
      RELIC_BY_ID.sulfur_press,
    ];
    run.potions = [POTION_BY_ID.phosphor_bomb, POTION_BY_ID.tin_salve, POTION_BY_ID.flint_oil];

    const map2 = run.maps[2];
    let cur = map2.byFloor[0][1];
    cur.visited = true;
    map2.visitedIds = [cur.id];
    for (let f = 1; f < 7; f += 1) {
      const nextId = cur.next[0];
      cur = map2.byId[nextId];
      cur.visited = true;
      map2.visitedIds.push(cur.id);
    }
    map2.currentNodeId = cur.id;

    run.codex = {
      cards: CARD_CATALOG.slice(0, 62).map((c) => c.id),
      relics: RELIC_CATALOG.slice(0, 24).map((r) => r.id),
      potions: POTION_CATALOG.slice(0, 8).map((p) => p.id),
      foes: ENEMY_CATALOG.slice(0, 19).map((e) => e.id),
      bosses: BOSS_CATALOG.slice(0, 5).map((b) => b.id),
      events: EVENT_CATALOG.slice(0, 16).map((ev) => ev.id),
      actsCleared: [1, 2, 3],
      runsPlayed: 7,
      runsWon: 3,
      bestScore: 3958,
      unlockedAscension: 4,
    };

    if (shotKey === 'map') {
      run.screen = 'map';
      return run;
    }

    if (shotKey === 'reward') {
      run.combat = null;
      run.reward = {
        encounterKind: 'elite',
        goldGain: 63,
        cards: [
          { ...CARD_BY_ID.flashpoint_burst, synergy: this.computeSynergyCallout(run.deck, CARD_BY_ID.flashpoint_burst) },
          { ...CARD_BY_ID.tinder_volley, synergy: this.computeSynergyCallout(run.deck, CARD_BY_ID.tinder_volley) },
          { ...CARD_BY_ID.iron_matchcase, synergy: this.computeSynergyCallout(run.deck, CARD_BY_ID.iron_matchcase) },
        ],
        cardPicked: false,
        bonusRelic: RELIC_BY_ID.kiln_keystone,
        relicClaimed: false,
        bonusPotion: POTION_BY_ID.bellows_elixir,
        potionClaimed: false,
        rerollCost: 20,
      };
      run.screen = 'reward';
      return run;
    }

    if (shotKey === 'end') {
      run.act = 3;
      run.room = 15;
      run.hp = 52;
      run.maxHp = 78;
      run.gold = 268;
      run.battlesWon = 27;
      run.elitesWon = 6;
      run.bossesSlain = 3;
      run.flaresTriggered = 19;
      run.totalDamage = 2140;
      run.bestTurnHit = 78;
      run.turnsPlayed = 86;
      run.unlocksEarned = ['PROOF V: KILN LOCK UNLOCKED', 'FOUNDRY STOKER CLASS', 'SOLAR MATCHBOOK FOIL'];
      run.screen = 'victory';
      return run;
    }

    const combat = CombatSystem.createCombat(run, ['boiler_hound', 'flint_smith'], 'elite');
    combat.turn = 4;
    combat.energy = 2;
    combat.maxEnergy = 3;
    combat.strikerNotches = 4;
    combat.attacksPlayed = 1;
    combat.hero.hp = 56;
    combat.hero.maxHp = 72;
    combat.hero.block = 12;
    combat.hero.spark = 0;
    combat.enemies[0].hp = 44;
    combat.enemies[0].scorch = 4;
    combat.enemies[0].vuln = 2;
    combat.enemies[0].recoil = 8;
    combat.enemies[1].hp = 52;
    combat.enemies[1].block = 6;
    combat.enemies[1].plated = 3;

    combat.hand = [
      CombatSystem.makeCardInstance('striker_slash', false),
      { ...CombatSystem.makeCardInstance('tin_buckler', false), lit: true },
      CombatSystem.makeCardInstance('phosphor_flare', false),
      { ...CombatSystem.makeCardInstance('bellows_draft', false), lit: true },
      CombatSystem.makeCardInstance('copper_snuffer', false),
    ];
    combat.drawPile = run.deck.slice(0, 14).map((c) => CombatSystem.makeCardInstance(c.id, c.upgraded));
    combat.discardPile = run.deck.slice(14, 22).map((c) => CombatSystem.makeCardInstance(c.id, c.upgraded));
    combat.exhaustPile = [
      CombatSystem.makeCardInstance('ash_clinker', false),
      CombatSystem.makeCardInstance('matchbox_bomb', false),
    ];
    combat.selectedCardIndex = 2;
    combat.selectedEnemyIndex = 0;
    combat.lastLog = null;
    combat.lastCastEffect = {
      cardLabel: 'SLASH+',
      x1: 312,
      y1: 242,
      x2: 744,
      y2: 266,
      dmgText: '-18',
      subText: '+1 NOTCH · 4/5 HOT!',
      ttl: 1.0,
    };
    combat.sparks = [
      { x: 358, y: 212, len: 11, w: 3.2, angle: -0.35, color: PALETTE.ochreLight },
      { x: 672, y: 224, len: 10, w: 3, angle: -0.4, color: PALETTE.vermilionBright },
      { x: 782, y: 214, len: 9, w: 2.8, angle: -0.8, color: PALETTE.ochreLight },
      { x: 668, y: 318, len: 9, w: 2.6, angle: 0.6, color: PALETTE.amberGlow },
    ];

    run.combat = combat;
    run.screen = 'battle';
    return run;
  }
}

const RunSystem = new RunController();

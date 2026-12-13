// Full Roguelike Run Lifecycle, Draft Synergy Analyzer, Shop/Rest/Event, Codex & Deterministic Shot Builder.

const RunSystem = (() => {
  const CODEX_STORAGE_KEY = 'matchstrike_codex_v1';

  function loadCodex() {
    const empty = {
      cards: [...STARTER_DECK_IDS],
      relics: ['brass_flint_wheel'],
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
      const raw = window.localStorage.getItem(CODEX_STORAGE_KEY);
      if (!raw) return empty;
      const parsed = JSON.parse(raw);
      return { ...empty, ...parsed };
    } catch {
      return empty;
    }
  }

  function saveCodex(codex) {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      window.localStorage.setItem(CODEX_STORAGE_KEY, JSON.stringify(codex));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }

  function markDiscovered(list, id) {
    if (id && !list.includes(id)) list.push(id);
  }

  function countDeckArchetypes(deck) {
    const counts = { strike: 0, flare: 0, flint: 0, curse: 0 };
    for (const c of deck) {
      const def = CARD_BY_ID[c.id] || c;
      if (counts[def.archetype] !== undefined) counts[def.archetype] += 1;
    }
    return counts;
  }

  function computeSynergyCallout(deck, card) {
    const counts = countDeckArchetypes(deck);
    const notchCards = deck.filter((c) => (CARD_BY_ID[c.id] || c).notch).length;
    const igniteCards = deck.filter((c) => (CARD_BY_ID[c.id] || c).ignite).length;
    const blockCards = deck.filter((c) => (CARD_BY_ID[c.id] || c).block).length;
    const scorchCards = deck.filter((c) => (CARD_BY_ID[c.id] || c).scorch || (CARD_BY_ID[c.id] || c).scorchAll).length;

    if (card.isFlare) {
      return `CASHES OUT ${notchCards} NOTCH CARDS (+8/NOTCH)`;
    }
    if (card.snuffLit) {
      return `SAFE SNUFF FOR ${igniteCards} IGNITE CARDS`;
    }
    if (card.doubleScorch || card.scorch) {
      return scorchCards > 0 ? `STACKS WITH ${scorchCards} SCORCH CARDS` : `STARTS PHOSPHOR SCORCH ENGINE`;
    }
    if (card.damageFromBlock || card.doubleBlock) {
      return `SCALES WITH ${blockCards} TIN BLOCK CARDS`;
    }
    if (card.ignite) {
      return `IGNITES ${counts.strike + counts.flare} ATTACKS (+50%)`;
    }
    if (card.notch) {
      return `FEEDS ${counts.flare} PHOSPHOR FLARE FINISHERS`;
    }
    const label = ARCHETYPE_COLORS[card.archetype] ? ARCHETYPE_COLORS[card.archetype].label : 'DECK';
    return `SYNCS WITH ${counts[card.archetype] || 1} ${label} CARDS`;
  }

  function createRun(seedInput, ascensionLevel) {
    const seed = String(seedInput || MatchRNG.dailySeedCode());
    const rng = MatchRNG.createRng(seed);
    const asc = ASCENSION_DEFINITIONS[Math.max(0, Math.min(2, ascensionLevel || 0))];
    const codex = loadCodex();
    codex.runsPlayed += 1;

    const deck = STARTER_DECK_IDS.map((id) => ({ id, upgraded: false }));
    const relics = [RELIC_BY_ID.brass_flint_wheel];
    const maps = {
      1: MapSystem.generateActMap(1, rng),
      2: MapSystem.generateActMap(2, rng),
      3: MapSystem.generateActMap(3, rng),
    };

    const run = {
      seed,
      rng,
      ascension: asc,
      screen: 'map', // title | map | battle | reward | shop | rest | event | deck | gameover | victory
      prevScreen: 'map',
      act: 1,
      room: 0,
      hp: 72,
      maxHp: 72,
      gold: asc.startGold,
      deck,
      relics,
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
      hoveredNodeId: null,
      viewingAct: 1,
    };

    for (const c of deck) markDiscovered(run.codex.cards, c.id);
    for (const r of relics) markDiscovered(run.codex.relics, r.id);
    saveCodex(run.codex);
    return run;
  }

  function pickUnownedRelic(run, rarity) {
    const owned = new Set(run.relics.map((r) => r.id));
    let pool = RELIC_CATALOG.filter((r) => !owned.has(r.id) && r.rarity === rarity);
    if (pool.length === 0) {
      pool = RELIC_CATALOG.filter((r) => !owned.has(r.id) && r.rarity !== 'starter');
    }
    return run.rng.pick(pool) || RELIC_CATALOG[1];
  }

  function grantRelic(run, relic) {
    if (!relic) return;
    if (!run.relics.some((r) => r.id === relic.id)) {
      run.relics.push(relic);
      markDiscovered(run.codex.relics, relic.id);
      if (relic.id === 'waxed_twine') {
        run.maxHp += 8;
        run.hp += 8;
      }
      saveCodex(run.codex);
    }
  }

  function addCardToDeck(run, cardId, upgraded) {
    if (!CARD_BY_ID[cardId]) return;
    run.deck.push({ id: cardId, upgraded: Boolean(upgraded) });
    markDiscovered(run.codex.cards, cardId);
    saveCodex(run.codex);
  }

  function buildEncounterEnemies(run, node) {
    const act = run.act;
    if (node.type === 'boss') {
      const bossId = node.bossId || run.maps[act].bossId;
      markDiscovered(run.codex.bosses, bossId);
      return [bossId];
    }
    if (node.type === 'elite') {
      const elites = ENEMY_CATALOG.filter((e) => e.act === act && e.tier === 'elite');
      const main = run.rng.pick(elites);
      const normals = ENEMY_CATALOG.filter((e) => e.act === act && e.tier === 'normal');
      const helper = run.rng.pick(normals);
      markDiscovered(run.codex.foes, main.id);
      markDiscovered(run.codex.foes, helper.id);
      return [main.id, helper.id];
    }
    const normals = ENEMY_CATALOG.filter((e) => e.act === act && e.tier === 'normal');
    const count = node.floor >= 4 && run.rng.next() < 0.65 ? 2 : 1;
    const chosen = [];
    const pool = run.rng.shuffle(normals);
    for (let i = 0; i < count && i < pool.length; i += 1) {
      chosen.push(pool[i].id);
      markDiscovered(run.codex.foes, pool[i].id);
    }
    return chosen;
  }

  function buildRewardDraft(run, encounterKind) {
    const rng = run.rng.fork(`reward_${run.act}_${run.room}_${run.battlesWon}`);
    const rareChance = encounterKind === 'boss' ? 0.95 : encounterKind === 'elite' ? 0.45 : 0.16;
    const uncChance = encounterKind === 'elite' ? 0.85 : 0.55;
    const picks = [];
    const used = new Set();

    // Offer 3 distinct cards representing strong choices
    for (let i = 0; i < 3; i += 1) {
      const roll = rng.next();
      const targetRarity = roll < rareChance ? 'rare' : roll < uncChance ? 'uncommon' : 'common';
      let pool = DRAFTABLE_CARDS.filter((c) => c.rarity === targetRarity && !used.has(c.id));
      if (pool.length === 0) pool = DRAFTABLE_CARDS.filter((c) => !used.has(c.id));
      const picked = rng.pick(pool);
      if (picked) {
        used.add(picked.id);
        markDiscovered(run.codex.cards, picked.id);
        picks.push({
          ...picked,
          synergy: computeSynergyCallout(run.deck, picked),
        });
      }
    }

    const baseGold = encounterKind === 'boss' ? 85 : encounterKind === 'elite' ? 48 : 26;
    const relicBonusGold = run.relics.some((r) => r.id === 'kiosk_penny') ? 15 : 0;
    const goldGain = baseGold + relicBonusGold;
    run.gold += goldGain;

    let bonusRelic = null;
    if (encounterKind === 'elite') bonusRelic = pickUnownedRelic(run, rng.next() < 0.35 ? 'rare' : 'uncommon');
    else if (encounterKind === 'boss') bonusRelic = pickUnownedRelic(run, 'boss');

    return {
      encounterKind,
      goldGain,
      cards: picks,
      cardPicked: false,
      bonusRelic,
      relicClaimed: false,
      rerollCost: 20,
      defeatedNames: run.combat ? run.combat.enemies.map((e) => e.name) : [],
    };
  }

  function enterMapNode(run, nodeId) {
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
      const foeIds = buildEncounterEnemies(run, node);
      run.combat = CombatSystem.createCombat(run, foeIds, node.type);
      run.screen = 'battle';
    } else if (node.type === 'shop') {
      const discount = run.relics.some((r) => r.id === 'foundry_ticket') ? 0.8 : 1.0;
      const cards = run.rng.shuffle(DRAFTABLE_CARDS).slice(0, 4).map((c) => ({
        ...c,
        price: Math.round((c.rarity === 'rare' ? 95 : c.rarity === 'uncommon' ? 60 : 40) * discount),
        sold: false,
      }));
      const relic = pickUnownedRelic(run, 'uncommon');
      run.shop = {
        cards,
        relic: relic ? { ...relic, price: Math.round(115 * discount), sold: false } : null,
        removePrice: Math.round(50 * discount),
        removed: false,
      };
      run.screen = 'shop';
    } else if (node.type === 'rest') {
      run.screen = 'rest';
    } else if (node.type === 'event') {
      const ev = run.rng.pick(EVENT_CATALOG) || EVENT_CATALOG[0];
      markDiscovered(run.codex.events, ev.id);
      run.activeEvent = { ...ev, resolvedText: null };
      run.screen = 'event';
    }
    saveCodex(run.codex);
    return true;
  }

  function finalizeCombatOutcome(run) {
    if (!run.combat || !run.combat.outcome) return;
    run.hp = run.combat.hero.hp;
    run.totalDamage += run.combat.totalDamageDealt;
    run.flaresTriggered += run.combat.flaresTriggered;
    run.turnsPlayed += run.combat.turn;
    if (run.combat.bestSingleHit > run.bestTurnHit) run.bestTurnHit = run.combat.bestSingleHit;

    if (run.combat.outcome === 'defeat') {
      run.codex.bestScore = Math.max(run.codex.bestScore, computeRunScore(run));
      saveCodex(run.codex);
      run.screen = 'gameover';
      return;
    }

    // Victory!
    run.battlesWon += 1;
    if (run.combat.encounterKind === 'elite') run.elitesWon += 1;
    if (run.combat.encounterKind === 'boss') {
      run.bossesSlain += 1;
      markDiscovered(run.codex.actsCleared, run.act);
      if (run.act >= 3) {
        // FULL 3-ACT RUN VICTORY!
        run.codex.runsWon += 1;
        run.codex.unlockedAscension = Math.min(2, Math.max(run.codex.unlockedAscension, run.ascension.level + 1));
        run.unlocksEarned.push('PROOF II PRESS UNLOCKED', 'MASTER MATCHBOOK BADGE');
        run.codex.bestScore = Math.max(run.codex.bestScore, computeRunScore(run));
        saveCodex(run.codex);
        run.screen = 'victory';
        return;
      }
    }

    run.reward = buildRewardDraft(run, run.combat.encounterKind);
    run.screen = 'reward';
  }

  function pickRewardCard(run, index) {
    if (!run.reward || run.reward.cardPicked) return false;
    const chosen = run.reward.cards[index];
    if (!chosen) return false;
    addCardToDeck(run, chosen.id, false);
    run.reward.cardPicked = true;
    run.reward.pickedId = chosen.id;
    if (typeof MatchAudio !== 'undefined') MatchAudio.play('card');
    if (!run.reward.bonusRelic || run.reward.relicClaimed) {
      advanceAfterReward(run);
    }
    return true;
  }

  function claimRewardRelic(run) {
    if (!run.reward || !run.reward.bonusRelic || run.reward.relicClaimed) return false;
    grantRelic(run, run.reward.bonusRelic);
    run.reward.relicClaimed = true;
    if (typeof MatchAudio !== 'undefined') MatchAudio.play('victory');
    return true;
  }

  function rerollRewardCards(run) {
    if (!run.reward || run.reward.cardPicked || run.gold < run.reward.rerollCost) return false;
    run.gold -= run.reward.rerollCost;
    const fresh = buildRewardDraft(run, run.reward.encounterKind);
    run.gold -= fresh.goldGain; // Don't double-award battle gold on reroll
    run.reward.cards = fresh.cards;
    run.reward.rerollCost += 15;
    if (typeof MatchAudio !== 'undefined') MatchAudio.play('card');
    return true;
  }

  function skipReward(run) {
    if (!run.reward) return;
    if (!run.reward.cardPicked) {
      run.gold += 15;
      run.reward.cardPicked = true;
    }
    if (run.reward.bonusRelic && !run.reward.relicClaimed) {
      claimRewardRelic(run);
    }
    advanceAfterReward(run);
  }

  function advanceAfterReward(run) {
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

  function resolveRest(run, choice) {
    if (choice === 'heal') {
      const amt = Math.round(run.maxHp * 0.35);
      run.hp = Math.min(run.maxHp, run.hp + amt);
    } else if (choice === 'upgrade') {
      const target = run.deck.find((c) => !c.upgraded && (CARD_BY_ID[c.id].rarity !== 'curse'));
      if (target) target.upgraded = true;
    }
    if (typeof MatchAudio !== 'undefined') MatchAudio.play('block');
    run.screen = 'map';
  }

  function resolveEventChoice(run, idx) {
    if (!run.activeEvent) return false;
    const ch = run.activeEvent.choices[idx];
    if (!ch) return false;
    if (ch.goldDelta && ch.goldDelta < 0 && run.gold < -ch.goldDelta) return false;

    if (ch.goldDelta) run.gold = Math.max(0, run.gold + ch.goldDelta);
    if (ch.maxHpDelta) {
      run.maxHp += ch.maxHpDelta;
      run.hp += ch.maxHpDelta;
    }
    if (ch.hpDelta) run.hp = Math.max(1, Math.min(run.maxHp, run.hp + ch.hpDelta));
    if (ch.heal) run.hp = Math.min(run.maxHp, run.hp + ch.heal);
    if (ch.grantRelic) grantRelic(run, pickUnownedRelic(run, ch.grantRelic));
    if (ch.grantCardArch) {
      const pool = DRAFTABLE_CARDS.filter((c) => c.archetype === ch.grantCardArch && (!ch.grantRarity || c.rarity === ch.grantRarity));
      const picked = run.rng.pick(pool) || DRAFTABLE_CARDS[0];
      addCardToDeck(run, picked.id, false);
    }
    if (ch.grantCards) {
      for (let i = 0; i < ch.grantCards; i += 1) {
        const picked = run.rng.pick(DRAFTABLE_CARDS.filter((c) => c.rarity === 'uncommon'));
        if (picked) addCardToDeck(run, picked.id, false);
      }
    }
    if (ch.addCurse) addCardToDeck(run, ch.addCurse, false);
    if (ch.removeWeakest) {
      const idxRem = run.deck.findIndex((c) => CARD_BY_ID[c.id].rarity === 'starter');
      if (idxRem >= 0 && run.deck.length > 5) run.deck.splice(idxRem, 1);
    }
    if (ch.purgeCurses) {
      run.deck = run.deck.filter((c) => CARD_BY_ID[c.id].archetype !== 'curse');
    }
    if (typeof MatchAudio !== 'undefined') MatchAudio.play('card');
    run.activeEvent = null;
    run.screen = 'map';
    return true;
  }

  function buyShopItem(run, kind, idx) {
    if (!run.shop) return false;
    if (kind === 'card') {
      const item = run.shop.cards[idx];
      if (!item || item.sold || run.gold < item.price) return false;
      run.gold -= item.price;
      item.sold = true;
      addCardToDeck(run, item.id, false);
      if (typeof MatchAudio !== 'undefined') MatchAudio.play('card');
      return true;
    }
    if (kind === 'relic' && run.shop.relic && !run.shop.relic.sold && run.gold >= run.shop.relic.price) {
      run.gold -= run.shop.relic.price;
      run.shop.relic.sold = true;
      grantRelic(run, RELIC_BY_ID[run.shop.relic.id]);
      if (typeof MatchAudio !== 'undefined') MatchAudio.play('victory');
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

  function computeRunScore(run) {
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

  // Real playable game states for deterministic screenshot capture (?shot=battle|map|reward|end)
  function buildShowcaseRun(shotKey) {
    const run = createRun('MS-1934', 0);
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

    // Populate authentic Act II deck (26 cards across all 3 archetypes)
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

    // Advance Act II map cleanly to Floor 7 along a real connected path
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

    // Populate realistic Codex progress for Shot 4
    run.codex = {
      cards: CARD_CATALOG.slice(0, 48).map((c) => c.id),
      relics: RELIC_CATALOG.slice(0, 19).map((r) => r.id),
      foes: ENEMY_CATALOG.slice(0, 18).map((e) => e.id),
      bosses: BOSS_CATALOG.slice(0, 5).map((b) => b.id),
      events: EVENT_CATALOG.slice(0, 13).map((ev) => ev.id),
      actsCleared: [1, 2, 3],
      runsPlayed: 5,
      runsWon: 2,
      bestScore: 2480,
      unlockedAscension: 2,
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
          { ...CARD_BY_ID.flashpoint_burst, synergy: computeSynergyCallout(run.deck, CARD_BY_ID.flashpoint_burst) },
          { ...CARD_BY_ID.tinder_volley, synergy: computeSynergyCallout(run.deck, CARD_BY_ID.tinder_volley) },
          { ...CARD_BY_ID.iron_matchcase, synergy: computeSynergyCallout(run.deck, CARD_BY_ID.iron_matchcase) },
        ],
        cardPicked: false,
        bonusRelic: RELIC_BY_ID.kiln_keystone,
        relicClaimed: false,
        rerollCost: 20,
        defeatedNames: ['BELLOWS-HOUND BOILER', 'FLINT-SMITH AUTOMATON'],
      };
      run.screen = 'reward';
      return run;
    }

    if (shotKey === 'end') {
      run.act = 3;
      run.room = 15;
      run.hp = 48;
      run.maxHp = 78;
      run.gold = 268;
      run.battlesWon = 27;
      run.elitesWon = 6;
      run.bossesSlain = 3;
      run.flaresTriggered = 19;
      run.totalDamage = 2140;
      run.bestTurnHit = 78;
      run.turnsPlayed = 86;
      run.unlocksEarned = ['PROOF II: HOT PRESS', 'MASTER PHILLUMENY SEAL', 'SOLAR MATCHBOOK CARD'];
      run.screen = 'victory';
      return run;
    }

    // Default / 'battle': Authentic Act II Elite Battle at Turn 4 Peak Synergy (100% live CombatSystem state!)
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
    combat.enemies[1].hp = 52;
    combat.enemies[1].block = 6;
    combat.enemies[1].plated = 3;

    // Exact 5 playable cards in hand from our real CARD_CATALOG
    combat.hand = [
      CombatSystem.makeCardInstance('striker_slash', false),
      { ...CombatSystem.makeCardInstance('tin_buckler', false), lit: true },
      CombatSystem.makeCardInstance('phosphor_flare', false),
      { ...CombatSystem.makeCardInstance('bellows_draft', false), lit: true },
      CombatSystem.makeCardInstance('sulfur_spark', false),
    ];
    combat.drawPile = run.deck.slice(0, 14).map((c) => CombatSystem.makeCardInstance(c.id, c.upgraded));
    combat.discardPile = run.deck.slice(14, 22).map((c) => CombatSystem.makeCardInstance(c.id, c.upgraded));
    combat.selectedCardIndex = 2; // Phosphor Flare lifted & aimed at Vulnerable Boiler!
    combat.selectedEnemyIndex = 0;

    run.combat = combat;
    run.screen = 'battle';
    return run;
  }

  return {
    createRun,
    countDeckArchetypes,
    computeSynergyCallout,
    enterMapNode,
    finalizeCombatOutcome,
    pickRewardCard,
    claimRewardRelic,
    rerollRewardCards,
    skipReward,
    resolveRest,
    resolveEventChoice,
    buyShopItem,
    computeRunScore,
    buildShowcaseRun,
  };
})();

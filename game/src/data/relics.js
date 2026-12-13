// 36 Hand-Authored Matchbox Relics, 10 Consumable Match-Tin Potions, and 3 Playable Artisan Classes.

const RELIC_CATALOG = [
  // Starter (3 — one per Playable Class!)
  { id: 'brass_flint_wheel', name: 'Brass Flint-Wheel', rarity: 'starter', icon: 'flint_wheel', badge: '+1N', desc: 'Start every battle with +1 Striker Notch.' },
  { id: 'foundry_stoker_pin', name: 'Stoker Crucible Pin', rarity: 'starter', icon: 'red_wax', badge: '+3S', desc: 'Foes start combat with 3 Scorch.' },
  { id: 'wardens_tin_seal', name: 'Warden Tin Seal', rarity: 'starter', icon: 'tin_snuffer', badge: '+2P', desc: 'Start combat with +2 Plated Armor.' },

  // Common (11)
  { id: 'red_tip_wax', name: 'Red-Tip Wax', rarity: 'common', icon: 'red_wax', badge: '+4', desc: 'First Attack each combat deals +4 Damage.' },
  { id: 'tin_snuffer', name: 'Tin Snuffer', rarity: 'common', icon: 'tin_snuffer', badge: '+3', desc: 'Snuffing Lit cards grants +3 extra Block each.' },
  { id: 'sulfur_press', name: 'Sulfur Press', rarity: 'common', icon: 'sulfur_press', badge: '+2', desc: 'Every Scorch applied adds +2 extra Scorch.' },
  { id: 'chipboard_sleeve', name: 'Chipboard Sleeve', rarity: 'common', icon: 'tin_snuffer', badge: '+6', desc: 'Start every battle with +6 Block.' },
  { id: 'kiosk_penny', name: 'Kiosk Penny', rarity: 'common', icon: 'flint_wheel', badge: '+15G', desc: 'Earn +15 bonus Gold after every battle.' },
  { id: 'pocket_matchsafe', name: 'Pocket Matchsafe', rarity: 'common', icon: 'red_wax', badge: '+5', desc: 'Heal 5 HP at the end of every battle.' },
  { id: 'tinder_ribbon', name: 'Tinder Ribbon', rarity: 'common', icon: 'sulfur_press', badge: 'LIT', desc: 'Start each combat with 1 card already Lit.' },
  { id: 'copper_rivet', name: 'Copper Rivet', rarity: 'common', icon: 'tin_snuffer', badge: '+1', desc: 'Gain +1 Plated Armor at combat start.' },
  { id: 'newsprint_rag', name: 'Newsprint Rag', rarity: 'common', icon: 'sulfur_press', badge: '-1', desc: 'Backfire deals 1 less self-damage per Lit card.' },
  { id: 'dry_cedar_box', name: 'Dry Cedar Box', rarity: 'common', icon: 'flint_wheel', badge: '+1D', desc: 'Draw +1 extra card on Turn 1.' },
  { id: 'kiosk_bell', name: 'Kiosk Brass Bell', rarity: 'common', icon: 'flint_wheel', badge: '+2B', desc: 'Gain +2 Block whenever you advance the Strip.' },

  // Uncommon (12)
  { id: 'bellows_pin', name: 'Bellows Pin', rarity: 'uncommon', icon: 'red_wax', badge: '+1S', desc: 'Start every battle with +1 Spark (+1 Attack).' },
  { id: 'prussian_plate', name: 'Prussian Plate', rarity: 'uncommon', icon: 'tin_snuffer', badge: '+6', desc: 'Every 3rd Skill played grants +6 Block.' },
  { id: 'phosphor_vial', name: 'Phosphor Vial', rarity: 'uncommon', icon: 'sulfur_press', badge: '+3', desc: 'Foes begin combat with 3 Scorch.' },
  { id: 'press_counter', name: 'Press Counter', rarity: 'uncommon', icon: 'flint_wheel', badge: '×3', desc: 'Every 3rd Attack grants +1 Striker Notch.' },
  { id: 'brass_thimble', name: 'Brass Thimble', rarity: 'uncommon', icon: 'tin_snuffer', badge: '+2', desc: 'Gain +2 Counter-Spark (Thorns) at combat start.' },
  { id: 'gold_leaf_stamp', name: 'Gold-Leaf Stamp', rarity: 'uncommon', icon: 'flint_wheel', badge: '+2', desc: 'Flare attacks deal +2 extra damage per Notch.' },
  { id: 'velvet_snuff_cap', name: 'Velvet Snuff Cap', rarity: 'uncommon', icon: 'tin_snuffer', badge: '0A', desc: 'Backfire never shuffles Ash Clinker into discard.' },
  { id: 'foundry_ticket', name: 'Foundry Ticket', rarity: 'uncommon', icon: 'sulfur_press', badge: '-20%', desc: 'Shop prices are 20% lower.' },
  { id: 'spark_caliper', name: 'Spark Caliper', rarity: 'uncommon', icon: 'red_wax', badge: '+1E', desc: 'Triggering a Flare refunds +1 Energy (once/turn).' },
  { id: 'waxed_twine', name: 'Waxed Twine', rarity: 'uncommon', icon: 'red_wax', badge: '+8', desc: 'Max HP +8 immediately on pickup.' },
  { id: 'engraver_lens', name: 'Engraver Lens', rarity: 'uncommon', icon: 'flint_wheel', badge: '+3', desc: 'First Skill each combat grants +3 extra Block.' },
  { id: 'copper_bellows', name: 'Copper Bellows', rarity: 'uncommon', icon: 'red_wax', badge: '×2', desc: 'Playing 2 cards in one turn Ignites 1 random card.' },

  // Rare (7)
  { id: 'imperial_matchbox', name: 'Imperial Matchbox', rarity: 'rare', icon: 'flint_wheel', badge: '+2N', desc: 'Start combat with 2 Notches and +2 Spark.' },
  { id: 'kiln_keystone', name: 'Kiln Keystone', rarity: 'rare', icon: 'red_wax', badge: '+8', desc: 'Every Flare also deals 8 damage to ALL foes.' },
  { id: 'cobalt_stencil', name: 'Cobalt Stencil', rarity: 'rare', icon: 'tin_snuffer', badge: '+6', desc: 'Retain up to 6 unused Block between turns.' },
  { id: 'brimstone_bell', name: 'Brimstone Bell', rarity: 'rare', icon: 'sulfur_press', badge: 'V1', desc: 'Start combat applying 1 Vuln to ALL foes.' },
  { id: 'printmakers_loupe', name: 'Printmaker Loupe', rarity: 'rare', icon: 'flint_wheel', badge: '+1D', desc: 'Draw +1 card every turn when Strip is at 0.' },
  { id: 'eternal_taper', name: 'Eternal Taper', rarity: 'rare', icon: 'red_wax', badge: '×1.6', desc: 'Lit cards gain +60% power instead of +50%.' },
  { id: 'royal_press_seal', name: 'Royal Press Seal', rarity: 'rare', icon: 'flint_wheel', badge: '+4', desc: 'Start Turn 1 with +1 Energy and +4 Block.' },

  // Boss (3)
  { id: 'grand_striker_board', name: 'Grand Striker Board', rarity: 'boss', icon: 'flint_wheel', badge: '+1E', desc: 'Gain +1 Max Energy every turn. Start at 2 Notches.' },
  { id: 'four_color_crown', name: 'Four-Color Crown', rarity: 'boss', icon: 'red_wax', badge: '+1E', desc: 'Gain +1 Max Energy. Start combat with 1 Lit card.' },
  { id: 'sovereign_tin_vault', name: 'Sovereign Tin Vault', rarity: 'boss', icon: 'tin_snuffer', badge: '+1E', desc: 'Gain +1 Max Energy & +3 Plated Armor each battle.' },
];

const POTION_CATALOG = [
  { id: 'phosphor_bomb', name: 'Phosphor Bomb', color: '#E63D2A', short: '20 ALL', desc: 'Deal 20 Damage to ALL foes.', effect: 'dmg_all', amount: 20 },
  { id: 'tin_salve', name: 'Tin Salve', color: '#2A7256', short: '+16 HP', desc: 'Restore 16 HP immediately.', effect: 'heal', amount: 16 },
  { id: 'flint_oil', name: 'Flint Oil', color: '#EBB428', short: '+3 NOTCH', desc: 'Advance Striker Strip by +3 Notches (max 5).', effect: 'notch', amount: 3 },
  { id: 'snuff_powder', name: 'Snuff Powder', color: '#1E4C7A', short: '+15 BLK', desc: 'Gain 15 Block and Snuff all Lit cards.', effect: 'snuff_block', amount: 15 },
  { id: 'bellows_elixir', name: 'Bellows Elixir', color: '#FF9B35', short: '+2 ENRG', desc: 'Gain +2 Energy and Draw 2 cards.', effect: 'energy_draw', amount: 2 },
  { id: 'sulfur_flask', name: 'Sulfur Flask', color: '#B4643E', short: '8 SCRCH', desc: 'Apply 8 Scorch & 2 Vuln to ALL foes.', effect: 'scorch_all', amount: 8 },
  { id: 'spark_tonic', name: 'Spark Tonic', color: '#E63D2A', short: '+3 SPK', desc: 'Gain +3 Spark (+3 Attack) this combat.', effect: 'spark', amount: 3 },
  { id: 'press_grease', name: 'Press Grease', color: '#3D76AD', short: 'DRAW 4', desc: 'Draw 4 cards immediately.', effect: 'draw', amount: 4 },
  { id: 'cobalt_lacquer', name: 'Cobalt Lacquer', color: '#122E4D', short: '+4 PLT', desc: 'Gain +4 Plated Armor this combat.', effect: 'plated', amount: 4 },
  { id: 'flash_tincture', name: 'Flash Tincture', color: '#F7D36C', short: 'LIT×2', desc: 'Ignite 2 hand cards & gain +1 Energy.', effect: 'ignite_energy', amount: 2 },
];

const HERO_CLASSES = [
  {
    id: 'matchmaker',
    name: 'MASTER MATCHMAKER',
    title: 'Strike Chain & Flare Artisan',
    maxHp: 72,
    startRelic: 'brass_flint_wheel',
    startPotions: ['phosphor_bomb', 'tin_salve'],
    startDeck: [
      'match_strike', 'match_strike', 'match_strike', 'match_strike',
      'tin_guard', 'tin_guard', 'tin_guard', 'tin_guard',
      'quick_flick', 'kindle_press',
    ],
  },
  {
    id: 'stoker',
    name: 'FOUNDRY STOKER',
    title: 'Scorch & Phosphor Pyromancer',
    maxHp: 76,
    startRelic: 'foundry_stoker_pin',
    startPotions: ['sulfur_flask', 'bellows_elixir'],
    startDeck: [
      'match_strike', 'match_strike', 'match_strike', 'stoker_rake', 'stoker_rake',
      'tin_guard', 'tin_guard', 'tin_guard',
      'kindle_press', 'kiln_vent',
    ],
  },
  {
    id: 'warden',
    name: 'TIN-PRESS WARDEN',
    title: 'Plated Block & Counter Tactician',
    maxHp: 80,
    startRelic: 'wardens_tin_seal',
    startPotions: ['snuff_powder', 'cobalt_lacquer'],
    startDeck: [
      'match_strike', 'match_strike', 'match_strike', 'press_plate',
      'tin_guard', 'tin_guard', 'tin_guard', 'warden_rivet', 'warden_rivet',
      'quick_flick',
    ],
  },
];

const RELIC_BY_ID = Object.fromEntries(RELIC_CATALOG.map((r) => [r.id, r]));
const POTION_BY_ID = Object.fromEntries(POTION_CATALOG.map((p) => [p.id, p]));
const CLASS_BY_ID = Object.fromEntries(HERO_CLASSES.map((c) => [c.id, c]));

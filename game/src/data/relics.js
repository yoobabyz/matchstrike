// 30 Hand-Authored Matchbox Relics (Starter, Common, Uncommon, Rare, Boss) with live combat & run hooks.

const RELIC_CATALOG = [
  // Starter (1)
  { id: 'brass_flint_wheel', name: 'Brass Flint-Wheel', rarity: 'starter', icon: 'flint_wheel', badge: '+1', desc: 'Start every battle with +1 Striker Notch.' },

  // Common (10)
  { id: 'red_tip_wax', name: 'Red-Tip Wax', rarity: 'common', icon: 'red_wax', badge: '+4', desc: 'First Attack each combat deals +4 Damage.' },
  { id: 'tin_snuffer', name: 'Tin Snuffer', rarity: 'common', icon: 'tin_snuffer', badge: '+3', desc: 'Snuffing Lit cards grants +3 extra Block each.' },
  { id: 'sulfur_press', name: 'Sulfur Press', rarity: 'common', icon: 'sulfur_press', badge: '+2', desc: 'Every Scorch applied adds +2 extra Scorch.' },
  { id: 'chipboard_sleeve', name: 'Chipboard Sleeve', rarity: 'common', icon: 'tin_snuffer', badge: '+6', desc: 'Start every battle with +6 Block.' },
  { id: 'kiosk_penny', name: 'Kiosk Penny', rarity: 'common', icon: 'flint_wheel', badge: '+15G', desc: 'Earn +15 bonus Gold after every battle.' },
  { id: 'pocket_matchsafe', name: 'Pocket Matchsafe', rarity: 'common', icon: 'red_wax', badge: '+5', desc: 'Heal 5 HP at the end of every battle.' },
  { id: 'tinder_ribbon', name: 'Tinder Ribbon', rarity: 'common', icon: 'sulfur_press', badge: 'LIT', desc: 'Start each combat with 1 card already Lit.' },
  { id: 'copper_rivet', name: 'Copper Rivet', rarity: 'common', icon: 'tin_snuffer', badge: '+1', desc: 'Gain +1 Plated Armor at the start of combat.' },
  { id: 'newsprint_rag', name: 'Newsprint Rag', rarity: 'common', icon: 'sulfur_press', badge: '-1', desc: 'Backfire deals 1 less self-damage per Lit card.' },
  { id: 'dry_cedar_box', name: 'Dry Cedar Box', rarity: 'common', icon: 'flint_wheel', badge: '+1D', desc: 'Draw +1 extra card on Turn 1.' },

  // Uncommon (10)
  { id: 'bellows_pin', name: 'Bellows Pin', rarity: 'uncommon', icon: 'red_wax', badge: '+1S', desc: 'Start every battle with +1 Spark (+1 Attack).' },
  { id: 'prussian_plate', name: 'Prussian Plate', rarity: 'uncommon', icon: 'tin_snuffer', badge: '+3', desc: 'Every 3rd Skill played grants +6 Block.' },
  { id: 'phosphor_vial', name: 'Phosphor Vial', rarity: 'uncommon', icon: 'sulfur_press', badge: '+3', desc: 'Foes begin combat with 3 Scorch.' },
  { id: 'press_counter', name: 'Press Counter', rarity: 'uncommon', icon: 'flint_wheel', badge: '×3', desc: 'Every 3rd Attack grants +1 Striker Notch.' },
  { id: 'brass_thimble', name: 'Brass Thimble', rarity: 'uncommon', icon: 'tin_snuffer', badge: '+2', desc: 'Gain +2 Counter-Spark (Thorns) at combat start.' },
  { id: 'gold_leaf_stamp', name: 'Gold-Leaf Stamp', rarity: 'uncommon', icon: 'flint_wheel', badge: '+2', desc: 'Flare attacks deal +2 extra damage per Notch.' },
  { id: 'velvet_snuff_cap', name: 'Velvet Snuff Cap', rarity: 'uncommon', icon: 'tin_snuffer', badge: '0A', desc: 'Backfire never shuffles Ash Clinker into discard.' },
  { id: 'foundry_ticket', name: 'Foundry Ticket', rarity: 'uncommon', icon: 'sulfur_press', badge: '-20%', desc: 'Shop prices are 20% lower.' },
  { id: 'spark_caliper', name: 'Spark Caliper', rarity: 'uncommon', icon: 'red_wax', badge: '+1E', desc: 'Triggering a Flare refunds +1 Energy (once/turn).' },
  { id: 'waxed_twine', name: 'Waxed Twine', rarity: 'uncommon', icon: 'red_wax', badge: '+8', desc: 'Max HP +8 immediately on pickup.' },

  // Rare (6)
  { id: 'imperial_matchbox', name: 'Imperial Matchbox', rarity: 'rare', icon: 'flint_wheel', badge: '+2N', desc: 'Start combat with 2 Notches and +2 Spark.' },
  { id: 'kiln_keystone', name: 'Kiln Keystone', rarity: 'rare', icon: 'red_wax', badge: '+8', desc: 'Every Flare also deals 8 damage to ALL foes.' },
  { id: 'cobalt_stencil', name: 'Cobalt Stencil', rarity: 'rare', icon: 'tin_snuffer', badge: '+4', desc: 'Retain up to 6 unused Block between turns.' },
  { id: 'brimstone_bell', name: 'Brimstone Bell', rarity: 'rare', icon: 'sulfur_press', badge: 'V1', desc: 'Start combat applying 1 Vuln to ALL foes.' },
  { id: 'printmakers_loupe', name: 'Printmaker Loupe', rarity: 'rare', icon: 'flint_wheel', badge: '+1D', desc: 'Draw +1 card every turn when Strip is at 0.' },
  { id: 'eternal_taper', name: 'Eternal Taper', rarity: 'rare', icon: 'red_wax', badge: '×1.6', desc: 'Lit cards gain +60% power instead of +50%.' },

  // Boss (3)
  { id: 'grand_striker_board', name: 'Grand Striker Board', rarity: 'boss', icon: 'flint_wheel', badge: '+1E', desc: 'Gain +1 Max Energy every turn. Start at 2 Notches.' },
  { id: 'four_color_crown', name: 'Four-Color Crown', rarity: 'boss', icon: 'red_wax', badge: '+1E', desc: 'Gain +1 Max Energy. Start combat with 1 Lit card.' },
  { id: 'sovereign_tin_vault', name: 'Sovereign Tin Vault', rarity: 'boss', icon: 'tin_snuffer', badge: '+1E', desc: 'Gain +1 Max Energy & +3 Plated Armor each battle.' },
];

const RELIC_BY_ID = Object.fromEntries(RELIC_CATALOG.map((r) => [r.id, r]));

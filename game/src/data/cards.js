// 66 Hand-Authored Cards across 3 Official Archetypes (Strike Chain, Phosphor Flare, Tin & Flint) + Starter & Ash Curses.

const CARD_CATALOG = [
  // === STARTER DECK CORE (4) ===
  { id: 'match_strike', name: 'Match Strike', cost: 1, type: 'Attack', archetype: 'strike', rarity: 'starter', art: 'striker_slash', target: 'enemy', damage: 6, notch: 1, tags: ['strike', 'notch'], desc: 'Deal {D} Damage. Strike +1 Notch.' },
  { id: 'tin_guard', name: 'Tin Guard', cost: 1, type: 'Skill', archetype: 'flint', rarity: 'starter', art: 'tin_buckler', target: 'self', block: 5, tags: ['block'], desc: 'Gain {B} Block.' },
  { id: 'quick_flick', name: 'Quick Flick', cost: 0, type: 'Attack', archetype: 'strike', rarity: 'starter', art: 'sulfur_spark', target: 'enemy', damage: 4, ignite: 1, tags: ['strike', 'ignite'], desc: 'Deal {D} Damage. Ignite 1 card.' },
  { id: 'kindle_press', name: 'Kindle Press', cost: 1, type: 'Skill', archetype: 'flare', rarity: 'starter', art: 'bellows_draft', target: 'self', notch: 2, draw: 1, tags: ['notch', 'draw'], desc: 'Strike +2 Notches. Draw 1 card.' },

  // === ARCHETYPE 1: STRIKE CHAIN (19) ===
  { id: 'striker_slash', name: 'Striker Slash', cost: 1, type: 'Attack', archetype: 'strike', rarity: 'common', art: 'striker_slash', target: 'enemy', damage: 9, notch: 1, tags: ['strike', 'notch'], desc: 'Deal {D} Damage. Strike +1 Notch.' },
  { id: 'sulfur_spark', name: 'Sulfur Spark', cost: 1, type: 'Attack', archetype: 'strike', rarity: 'uncommon', art: 'sulfur_spark', target: 'enemy', damage: 7, hits: 2, ignite: 1, tags: ['strike', 'ignite', 'multi'], desc: 'Deal {D} twice. Ignite 1 hand card.' },
  { id: 'double_strike', name: 'Double Strike', cost: 1, type: 'Attack', archetype: 'strike', rarity: 'common', art: 'match_volley', target: 'enemy', damage: 5, hits: 2, notch: 1, tags: ['strike', 'multi', 'notch'], desc: 'Deal {D} twice. Strike +1 Notch.' },
  { id: 'box_edge_rip', name: 'Box Edge Rip', cost: 1, type: 'Attack', archetype: 'strike', rarity: 'common', art: 'striker_slash', target: 'enemy', damage: 8, vuln: 2, tags: ['strike', 'vuln'], desc: 'Deal {D} Damage. Apply 2 Vuln.' },
  { id: 'flint_ricochet', name: 'Flint Ricochet', cost: 1, type: 'Attack', archetype: 'strike', rarity: 'common', art: 'spark_wheel', target: 'all', damage: 7, notch: 1, tags: ['strike', 'aoe', 'notch'], desc: 'Deal {D} to ALL foes. +1 Notch.' },
  { id: 'tinder_volley', name: 'Tinder Volley', cost: 2, type: 'Attack', archetype: 'strike', rarity: 'uncommon', art: 'match_volley', target: 'enemy', damage: 6, hits: 3, ignite: 1, tags: ['strike', 'multi', 'ignite'], desc: 'Deal {D} ×3. Ignite 1 hand card.' },
  { id: 'friction_combo', name: 'Friction Combo', cost: 0, type: 'Attack', archetype: 'strike', rarity: 'uncommon', art: 'striker_slash', target: 'enemy', damage: 5, drawIfHot: 1, notch: 1, tags: ['strike', 'notch', 'draw'], desc: 'Deal {D}. +1 Notch. Hot(3+): Draw 1.' },
  { id: 'crossed_matches', name: 'Crossed Matches', cost: 1, type: 'Attack', archetype: 'strike', rarity: 'common', art: 'sunburst_crest', target: 'enemy', damage: 8, block: 4, notch: 1, tags: ['strike', 'block', 'notch'], desc: 'Deal {D}, Gain {B} Blk. +1 Notch.' },
  { id: 'red_tip_jab', name: 'Red-Tip Jab', cost: 0, type: 'Attack', archetype: 'strike', rarity: 'common', art: 'sulfur_spark', target: 'enemy', damage: 5, ignite: 1, tags: ['strike', 'ignite'], desc: 'Deal {D} Damage. Ignite 1 card.' },
  { id: 'chain_spark', name: 'Chain Spark', cost: 1, type: 'Skill', archetype: 'strike', rarity: 'uncommon', art: 'spark_wheel', target: 'self', ignite: 2, draw: 2, tags: ['ignite', 'draw'], desc: 'Ignite 2 hand cards. Draw 2.' },
  { id: 'matchbook_fan', name: 'Matchbook Fan', cost: 1, type: 'Attack', archetype: 'strike', rarity: 'common', art: 'match_volley', target: 'all', damage: 6, ignite: 1, tags: ['strike', 'aoe', 'ignite'], desc: 'Deal {D} to ALL foes. Ignite 1.' },
  { id: 'hot_press', name: 'Hot Press', cost: 1, type: 'Power', archetype: 'strike', rarity: 'rare', art: 'press_roller', target: 'self', spark: 2, notch: 1, tags: ['strike', 'spark'], desc: 'Gain 2 Spark (+2 Atk). +1 Notch.' },
  { id: 'strike_rhythm', name: 'Strike Rhythm', cost: 1, type: 'Skill', archetype: 'strike', rarity: 'uncommon', art: 'kiosk_ledger', target: 'self', notch: 2, energyGain: 1, tags: ['notch', 'energy'], desc: 'Strike +2 Notches. +1 Energy.' },
  { id: 'tip_to_tip', name: 'Tip-to-Tip', cost: 1, type: 'Attack', archetype: 'strike', rarity: 'uncommon', art: 'sunburst_crest', target: 'enemy', damage: 11, bonusPerLit: 4, tags: ['strike', 'lit'], desc: 'Deal {D} (+4 per Lit card in hand).' },
  { id: 'kindling_rush', name: 'Kindling Rush', cost: 0, type: 'Skill', archetype: 'strike', rarity: 'common', art: 'wax_dip', target: 'self', notch: 1, draw: 1, tags: ['notch', 'draw'], desc: 'Strike +1 Notch. Draw 1 card.' },
  { id: 'brimstone_flurry', name: 'Brimstone Flurry', cost: 2, type: 'Attack', archetype: 'strike', rarity: 'rare', art: 'match_volley', target: 'all', damage: 7, hits: 2, vuln: 2, tags: ['strike', 'aoe', 'vuln'], desc: 'Deal {D} ×2 to ALL. Apply 2 Vuln.' },
  { id: 'matchstick_rain', name: 'Matchstick Rain', cost: 2, type: 'Attack', archetype: 'strike', rarity: 'uncommon', art: 'paper_tiger', target: 'all', damage: 12, notch: 1, ignite: 1, tags: ['strike', 'aoe', 'ignite'], desc: 'Deal {D} to ALL. +1 Notch, Ignite 1.' },
  { id: 'overstrike_gamble', name: 'Overstrike Gamble', cost: 1, type: 'Attack', archetype: 'strike', rarity: 'rare', art: 'pyre_box', target: 'enemy', damage: 17, notch: 2, vuln: 1, tags: ['strike', 'notch', 'vuln'], desc: 'Deal {D}, 1 Vuln. +2 Notches (risk!).' },
  { id: 'grand_igniter', name: 'Grand Igniter', cost: 2, type: 'Power', archetype: 'strike', rarity: 'rare', art: 'sunburst_crest', target: 'self', spark: 3, ignite: 2, tags: ['strike', 'spark', 'ignite'], desc: 'Gain 3 Spark. Ignite 2 hand cards.' },

  // === ARCHETYPE 2: PHOSPHOR FLARE (19) ===
  { id: 'phosphor_flare', name: 'Phosphor Flare', cost: 2, type: 'Attack', archetype: 'flare', rarity: 'rare', art: 'phosphor_flare', target: 'enemy', damage: 6, isFlare: true, snuffLit: true, tags: ['flare', 'snuff'], desc: 'Deal {D} + {F} (Flare) = {T}. Snuff Lit (+4 Blk each)!' },
  { id: 'bellows_draft', name: 'Bellows Draft', cost: 0, type: 'Skill', archetype: 'flare', rarity: 'uncommon', art: 'bellows_draft', target: 'enemy', scorch: 3, energyGain: 1, tags: ['scorch', 'energy'], desc: 'Apply 3 Scorch. Gain +1 Energy.' },
  { id: 'copper_snuffer', name: 'Copper Snuffer', cost: 1, type: 'Skill', archetype: 'flare', rarity: 'common', art: 'snuff_bell', target: 'self', block: 7, snuffLit: true, tags: ['snuff', 'block'], desc: 'Gain {B} Blk. Snuff Lit (+4 Blk each).' },
  { id: 'flashpoint_burst', name: 'Flashpoint Burst', cost: 2, type: 'Attack', archetype: 'flare', rarity: 'rare', art: 'phosphor_flare', target: 'all', damage: 4, isFlare: true, snuffLit: true, tags: ['flare', 'aoe', 'snuff'], desc: 'Deal {D} + {F} to ALL foes. Snuff Lit.' },
  { id: 'brimstone_nova', name: 'Brimstone Nova', cost: 2, type: 'Attack', archetype: 'flare', rarity: 'uncommon', art: 'foundry_furnace', target: 'all', damage: 9, scorch: 4, notch: 1, tags: ['aoe', 'scorch', 'notch'], desc: 'Deal {D} & 4 Scorch to ALL. +1 Notch.' },
  { id: 'sulfur_cloud', name: 'Sulfur Cloud', cost: 1, type: 'Skill', archetype: 'flare', rarity: 'common', art: 'boiler_vent', target: 'all', scorch: 5, weak: 1, tags: ['scorch', 'aoe', 'weak'], desc: 'Apply 5 Scorch & 1 Weak to ALL.' },
  { id: 'kiln_vent', name: 'Kiln Vent', cost: 1, type: 'Attack', archetype: 'flare', rarity: 'common', art: 'boiler_vent', target: 'enemy', damage: 7, scorch: 4, tags: ['flare', 'scorch'], desc: 'Deal {D} Damage. Apply 4 Scorch.' },
  { id: 'cinder_sweep', name: 'Cinder Sweep', cost: 1, type: 'Attack', archetype: 'flare', rarity: 'common', art: 'pyre_box', target: 'enemy', damage: 5, isFlare: true, tags: ['flare'], desc: 'Deal {D} + {F} (Flare) = {T}. Resets Strip.' },
  { id: 'smother_bell', name: 'Smother Bell', cost: 0, type: 'Skill', archetype: 'flare', rarity: 'uncommon', art: 'snuff_bell', target: 'self', block: 4, snuffLit: true, draw: 1, tags: ['snuff', 'draw'], desc: 'Gain {B} Blk. Snuff all Lit. Draw 1.' },
  { id: 'flare_conduit', name: 'Flare Conduit', cost: 1, type: 'Skill', archetype: 'flare', rarity: 'uncommon', art: 'cobalt_lantern', target: 'self', notch: 2, block: 5, tags: ['notch', 'block'], desc: 'Strike +2 Notches. Gain {B} Block.' },
  { id: 'scorch_brand', name: 'Scorch Brand', cost: 1, type: 'Skill', archetype: 'flare', rarity: 'common', art: 'wax_dip', target: 'enemy', scorch: 6, vuln: 2, tags: ['scorch', 'vuln'], desc: 'Apply 6 Scorch and 2 Vuln.' },
  { id: 'controlled_burn', name: 'Controlled Burn', cost: 1, type: 'Skill', archetype: 'flare', rarity: 'uncommon', art: 'foundry_furnace', target: 'enemy', doubleScorch: true, tags: ['scorch'], desc: 'Double enemy Scorch stacks.' },
  { id: 'pyre_stamp', name: 'Pyre Stamp', cost: 2, type: 'Attack', archetype: 'flare', rarity: 'uncommon', art: 'pyre_box', target: 'enemy', damage: 14, scorch: 5, tags: ['flare', 'scorch'], desc: 'Deal {D} Damage. Apply 5 Scorch.' },
  { id: 'matchbox_bomb', name: 'Matchbox Bomb', cost: 2, type: 'Attack', archetype: 'flare', rarity: 'rare', art: 'phosphor_flare', target: 'all', damage: 16, notch: 2, exhaust: true, tags: ['aoe', 'notch'], desc: 'Deal {D} to ALL. +2 Notches. Exhaust.' },
  { id: 'white_hot_core', name: 'White-Hot Core', cost: 1, type: 'Skill', archetype: 'flare', rarity: 'rare', art: 'cobalt_lantern', target: 'self', setNotch: 4, energyGain: 1, exhaust: true, tags: ['notch', 'energy'], desc: 'Set Strip to 4 HOT. +1 Energy. Exhaust.' },
  { id: 'ash_harvest', name: 'Ash Harvest', cost: 1, type: 'Skill', archetype: 'flare', rarity: 'uncommon', art: 'crow_quill', target: 'self', exhaustAsh: true, block: 6, draw: 2, tags: ['draw', 'block', 'snuff'], desc: 'Purge Ash in hand. +6 Blk, Draw 2.' },
  { id: 'heat_sink', name: 'Heat Sink', cost: 1, type: 'Skill', archetype: 'flare', rarity: 'common', art: 'snuff_bell', target: 'self', blockFromNotch: 4, snuffLit: true, tags: ['block', 'snuff'], desc: 'Gain 4 Blk per Notch & Snuff Lit.' },
  { id: 'crown_ignition', name: 'Crown Ignition', cost: 2, type: 'Attack', archetype: 'flare', rarity: 'rare', art: 'sunburst_crest', target: 'enemy', damage: 12, isFlare: true, vuln: 2, tags: ['flare', 'vuln'], desc: 'Deal {D} + {F} = {T}. Apply 2 Vuln.' },
  { id: 'solar_matchbook', name: 'Solar Matchbook', cost: 3, type: 'Attack', archetype: 'flare', rarity: 'rare', art: 'phosphor_flare', target: 'all', damage: 14, isFlare: true, snuffLit: true, scorch: 6, tags: ['flare', 'aoe', 'scorch'], desc: 'Deal {D}+{F} & 6 Scorch to ALL. Snuff.' },

  // === ARCHETYPE 3: TIN & FLINT (21) ===
  { id: 'tin_buckler', name: 'Tin Buckler', cost: 1, type: 'Skill', archetype: 'flint', rarity: 'common', art: 'tin_buckler', target: 'self', block: 8, draw: 1, tags: ['block', 'draw'], desc: 'Gain {B} Block. Draw 1 card.' },
  { id: 'rivet_wall', name: 'Rivet Wall', cost: 2, type: 'Skill', archetype: 'flint', rarity: 'common', art: 'anvil_guard', target: 'self', block: 15, plated: 2, tags: ['block', 'plated'], desc: 'Gain {B} Block & 2 Plated Armor.' },
  { id: 'brass_lid', name: 'Brass Lid', cost: 1, type: 'Skill', archetype: 'flint', rarity: 'common', art: 'snuff_bell', target: 'self', block: 9, snuffLit: true, tags: ['block', 'snuff'], desc: 'Gain {B} Block. Snuff 1 Lit safely.' },
  { id: 'flint_wheel', name: 'Flint Wheel', cost: 1, type: 'Skill', archetype: 'flint', rarity: 'uncommon', art: 'spark_wheel', target: 'self', block: 6, notch: 1, spark: 1, tags: ['block', 'notch', 'spark'], desc: 'Gain {B} Blk, +1 Notch, +1 Spark.' },
  { id: 'press_plate', name: 'Press Plate', cost: 1, type: 'Attack', archetype: 'flint', rarity: 'common', art: 'press_roller', target: 'enemy', damageFromBlock: true, block: 4, tags: ['block', 'strike'], desc: 'Gain {B} Blk. Deal dmg equal to Block.' },
  { id: 'kiosk_shutter', name: 'Kiosk Shutter', cost: 1, type: 'Skill', archetype: 'flint', rarity: 'common', art: 'kiosk_ledger', target: 'self', block: 7, weakAll: 1, tags: ['block', 'weak'], desc: 'Gain {B} Blk. Apply 1 Weak to ALL.' },
  { id: 'iron_matchcase', name: 'Iron Matchcase', cost: 2, type: 'Power', archetype: 'flint', rarity: 'rare', art: 'anvil_guard', target: 'self', plated: 4, tags: ['plated', 'block'], desc: 'Gain 4 Plated (+4 Block each turn).' },
  { id: 'copper_foil', name: 'Copper Foil', cost: 0, type: 'Skill', archetype: 'flint', rarity: 'common', art: 'tin_buckler', target: 'self', block: 4, draw: 1, tags: ['block', 'draw'], desc: 'Gain {B} Block. Draw 1 card.' },
  { id: 'steam_valve', name: 'Steam Valve', cost: 1, type: 'Attack', archetype: 'flint', rarity: 'uncommon', art: 'boiler_vent', target: 'enemy', damage: 8, weak: 2, block: 5, tags: ['block', 'weak'], desc: 'Deal {D}, Gain {B} Blk, 2 Weak.' },
  { id: 'draft_shield', name: 'Draft Shield', cost: 1, type: 'Skill', archetype: 'flint', rarity: 'uncommon', art: 'bellows_draft', target: 'self', block: 8, energyNext: 1, tags: ['block', 'energy'], desc: 'Gain {B} Blk. +1 Energy next turn.' },
  { id: 'smokestack_guard', name: 'Smokestack Guard', cost: 2, type: 'Skill', archetype: 'flint', rarity: 'uncommon', art: 'boiler_vent', target: 'self', block: 12, scorchAll: 3, tags: ['block', 'scorch'], desc: 'Gain {B} Blk. 3 Scorch to ALL.' },
  { id: 'proof_press', name: 'Proof Press', cost: 1, type: 'Skill', archetype: 'flint', rarity: 'uncommon', art: 'press_roller', target: 'self', draw: 3, tags: ['draw'], desc: 'Draw 3 cards.' },
  { id: 'lead_type_block', name: 'Lead Type Block', cost: 2, type: 'Attack', archetype: 'flint', rarity: 'common', art: 'anvil_guard', target: 'enemy', damage: 12, block: 10, tags: ['block', 'strike'], desc: 'Deal {D} Damage. Gain {B} Block.' },
  { id: 'damp_rag', name: 'Damp Rag', cost: 0, type: 'Skill', archetype: 'flint', rarity: 'common', art: 'snuff_bell', target: 'enemy', weak: 2, snuffLit: true, tags: ['weak', 'snuff'], desc: 'Apply 2 Weak. Snuff all Lit cards.' },
  { id: 'safety_latch', name: 'Safety Latch', cost: 1, type: 'Power', archetype: 'flint', rarity: 'uncommon', art: 'tin_soldiers', target: 'self', thorns: 3, block: 5, tags: ['block', 'thorns'], desc: 'Gain {B} Blk & 3 Counter-Spark.' },
  { id: 'foundry_apron', name: 'Foundry Apron', cost: 1, type: 'Skill', archetype: 'flint', rarity: 'uncommon', art: 'tin_buckler', target: 'self', block: 11, ignite: 1, tags: ['block', 'ignite'], desc: 'Gain {B} Block. Ignite 1 hand card.' },
  { id: 'anvil_counter', name: 'Anvil Counter', cost: 1, type: 'Attack', archetype: 'flint', rarity: 'uncommon', art: 'anvil_guard', target: 'enemy', damage: 10, block: 7, tags: ['block', 'strike'], desc: 'Deal {D} Damage. Gain {B} Block.' },
  { id: 'box_reinforce', name: 'Box Reinforce', cost: 1, type: 'Skill', archetype: 'flint', rarity: 'rare', art: 'kiosk_ledger', target: 'self', doubleBlock: true, tags: ['block'], desc: 'Double your current Block.' },
  { id: 'match_tin_vault', name: 'Match-Tin Vault', cost: 2, type: 'Skill', archetype: 'flint', rarity: 'rare', art: 'tin_soldiers', target: 'self', block: 20, draw: 2, exhaust: true, tags: ['block', 'draw'], desc: 'Gain {B} Blk, Draw 2. Exhaust.' },
  { id: 'watchmans_cap', name: 'Watchman Cap', cost: 1, type: 'Skill', archetype: 'flint', rarity: 'common', art: 'cobalt_lantern', target: 'self', block: 7, heal: 3, exhaust: true, tags: ['block', 'heal'], desc: 'Gain {B} Blk, Heal 3 HP. Exhaust.' },
  { id: 'master_stamp', name: 'Master Stamp', cost: 2, type: 'Power', archetype: 'flint', rarity: 'rare', art: 'brass_moth', target: 'self', plated: 3, spark: 2, tags: ['plated', 'spark'], desc: 'Gain 3 Plated and 2 Spark.' },

  // === STATUS & CURSE CARDS (3) ===
  { id: 'ash_clinker', name: 'Ash Clinker', cost: 1, type: 'Curse', archetype: 'curse', rarity: 'curse', art: 'ash_clinker', target: 'self', exhaust: true, tags: ['curse'], desc: 'Soot clutter. Play (1) to Exhaust.' },
  { id: 'damp_match', name: 'Damp Match', cost: 1, type: 'Curse', archetype: 'curse', rarity: 'curse', art: 'ash_clinker', target: 'self', exhaust: true, noIgnite: true, tags: ['curse'], desc: 'Cannot Ignite. Play (1) to Exhaust.' },
  { id: 'sulfur_fume', name: 'Sulfur Fume', cost: 1, type: 'Curse', archetype: 'curse', rarity: 'curse', art: 'boiler_vent', target: 'self', exhaust: true, endTurnSelfDmg: 2, tags: ['curse'], desc: 'If unplayed: -2 HP. Play to Exhaust.' },
];

const CARD_BY_ID = Object.fromEntries(CARD_CATALOG.map((c) => [c.id, c]));

const DRAFTABLE_CARDS = CARD_CATALOG.filter((c) => c.rarity !== 'starter' && c.rarity !== 'curse');

const STARTER_DECK_IDS = [
  'match_strike', 'match_strike', 'match_strike', 'match_strike',
  'tin_guard', 'tin_guard', 'tin_guard', 'tin_guard',
  'quick_flick', 'kindle_press',
];

// 24 Distinct Regular & Elite Enemies + 6 Multi-Phase Act Bosses across 3 Acts.

const ENEMY_CATALOG = [
  // === ACT I: THE CHIPBOARD KIOSK (8 Foes: 6 Regular + 2 Elites) ===
  { id: 'newsprint_peddler', name: 'Newsprint Peddler', act: 1, tier: 'normal', rig: 'kiosk_peddler', tint: '#1E456E', hp: 36, moves: [
    { type: 'attack', damage: 7, sub: 'SWIPE' },
    { type: 'defend_attack', block: 6, damage: 5 },
    { type: 'attack', damage: 10, sub: 'SLAM' },
  ] },
  { id: 'chipboard_rat', name: 'Chipboard Rat', act: 1, tier: 'normal', rig: 'paper_tiger', tint: '#7D442B', hp: 30, moves: [
    { type: 'multi', damage: 4, hits: 2, sub: 'GNAW' },
    { type: 'attack', damage: 8, sub: 'BITE' },
    { type: 'buff', spark: 2, sub: 'SHARPEN' },
  ] },
  { id: 'tin_drummer', name: 'Tin Drummer', act: 1, tier: 'normal', rig: 'tin_drummer', tint: '#2B6E53', hp: 38, moves: [
    { type: 'defend_attack', block: 7, damage: 6 },
    { type: 'attack', damage: 9, sub: 'MARCH' },
    { type: 'debuff', weak: 2, damage: 5, sub: 'RATTLE' },
  ] },
  { id: 'ink_pot_imp', name: 'Ink-Pot Imp', act: 1, tier: 'normal', rig: 'moth_lantern', tint: '#122B47', hp: 32, moves: [
    { type: 'debuff', vuln: 2, damage: 5, sub: 'SPLASH' },
    { type: 'attack', damage: 9, sub: 'BLOT' },
    { type: 'curse', curseId: 'damp_match', block: 6, sub: 'SOAK' },
  ] },
  { id: 'glue_brush_hound', name: 'Glue-Brush Hound', act: 1, tier: 'normal', rig: 'boiler_hound', tint: '#2B6E53', hp: 42, moves: [
    { type: 'attack', damage: 10, sub: 'SNAP' },
    { type: 'defend', block: 10, sub: 'COAT' },
    { type: 'attack', damage: 12, sub: 'LUNGE' },
  ] },
  { id: 'paper_clip_sentry', name: 'Paper-Clip Sentry', act: 1, tier: 'normal', rig: 'flint_smith', tint: '#1E456E', hp: 40, moves: [
    { type: 'defend_attack', block: 8, damage: 6 },
    { type: 'multi', damage: 5, hits: 2, sub: 'CLAMP' },
  ] },
  { id: 'kiosk_bouncer', name: 'Kiosk Bouncer', act: 1, tier: 'elite', rig: 'press_golem', tint: '#7D442B', hp: 72, moves: [
    { type: 'attack', damage: 13, sub: 'CRUSH' },
    { type: 'defend_attack', block: 10, damage: 8 },
    { type: 'buff', spark: 3, block: 8, sub: 'BRACE' },
    { type: 'attack', damage: 16, sub: 'HEAVE' },
  ] },
  { id: 'stamp_mill_warden', name: 'Stamp-Mill Warden', act: 1, tier: 'elite', rig: 'tin_drummer', tint: '#1E456E', hp: 68, moves: [
    { type: 'debuff', vuln: 2, damage: 8, sub: 'BRAND' },
    { type: 'multi', damage: 6, hits: 2, sub: 'STAMP' },
    { type: 'defend_attack', block: 12, damage: 9 },
  ] },

  // === ACT II: THE PHOSPHORUS FOUNDRY (8 Foes: 6 Regular + 2 Elites) ===
  { id: 'dipping_vat_imp', name: 'Dipping-Vat Imp', act: 2, tier: 'normal', rig: 'moth_lantern', tint: '#7D442B', hp: 48, moves: [
    { type: 'attack', damage: 11, sub: 'DRIP' },
    { type: 'curse', curseId: 'sulfur_fume', damage: 7, sub: 'FUME' },
    { type: 'attack', damage: 14, sub: 'SCALD' },
  ] },
  { id: 'sulfur_sifter', name: 'Sulfur Sifter', act: 2, tier: 'normal', rig: 'kiosk_peddler', tint: '#B88410', hp: 54, moves: [
    { type: 'debuff', weak: 2, damage: 9, sub: 'DUST' },
    { type: 'defend_attack', block: 10, damage: 8 },
    { type: 'attack', damage: 15, sub: 'DUMP' },
  ] },
  { id: 'flint_smith', name: 'Flint-Smith Automaton', act: 2, tier: 'normal', rig: 'flint_smith', tint: '#2B6E53', hp: 52, startPlated: 3, moves: [
    { type: 'defend_attack', block: 10, damage: 8 },
    { type: 'attack', damage: 14, sub: 'HAMMER' },
    { type: 'buff', spark: 2, block: 8, sub: 'TEMPER' },
  ] },
  { id: 'cinder_sweeper', name: 'Cinder Sweeper', act: 2, tier: 'normal', rig: 'tin_drummer', tint: '#522A19', hp: 56, moves: [
    { type: 'multi', damage: 6, hits: 2, sub: 'SWEEP' },
    { type: 'attack', damage: 13, sub: 'RAKE' },
    { type: 'defend', block: 12, sub: 'BANK' },
  ] },
  { id: 'brass_bellows_bot', name: 'Brass Bellows-Bot', act: 2, tier: 'normal', rig: 'press_golem', tint: '#B88410', hp: 60, moves: [
    { type: 'buff', spark: 3, sub: 'STOKED' },
    { type: 'attack', damage: 15, sub: 'BLAST' },
    { type: 'defend_attack', block: 9, damage: 9 },
  ] },
  { id: 'kiln_stoker', name: 'Kiln Stoker', act: 2, tier: 'normal', rig: 'kiosk_peddler', tint: '#1E456E', hp: 58, moves: [
    { type: 'attack', damage: 12, sub: 'POKE' },
    { type: 'debuff', vuln: 2, damage: 8, sub: 'SEAR' },
    { type: 'multi', damage: 7, hits: 2, sub: 'SHOVEL' },
  ] },
  { id: 'boiler_hound', name: 'Bellows-Hound Boiler', act: 2, tier: 'elite', rig: 'boiler_hound', tint: '#1E456E', hp: 86, moves: [
    { type: 'attack', damage: 16, sub: 'STRIKE' },
    { type: 'defend_attack', block: 12, damage: 11 },
    { type: 'multi', damage: 8, hits: 2, sub: 'CHOMP' },
    { type: 'buff', spark: 3, block: 10, sub: 'PRESSURE' },
  ] },
  { id: 'crucible_furnace', name: 'Crucible Furnace', act: 2, tier: 'elite', rig: 'press_golem', tint: '#522A19', hp: 94, startPlated: 4, moves: [
    { type: 'defend_attack', block: 14, damage: 10 },
    { type: 'curse', curseId: 'ash_clinker', damage: 12, sub: 'BELCH' },
    { type: 'attack', damage: 20, sub: 'SMELT' },
  ] },

  // === ACT III: THE GRAND PHILLUMENY PRESS (8 Foes: 6 Regular + 2 Elites) ===
  { id: 'cyan_plate_knight', name: 'Cyan Plate-Knight', act: 3, tier: 'normal', rig: 'flint_smith', tint: '#1E456E', hp: 72, startPlated: 4, moves: [
    { type: 'defend_attack', block: 12, damage: 12 },
    { type: 'attack', damage: 18, sub: 'LANCE' },
    { type: 'buff', spark: 3, block: 10, sub: 'PROOF' },
  ] },
  { id: 'halftone_phantom', name: 'Halftone Phantom', act: 3, tier: 'normal', rig: 'moth_lantern', tint: '#122B47', hp: 66, moves: [
    { type: 'debuff', weak: 2, damage: 12, sub: 'BLUR' },
    { type: 'multi', damage: 8, hits: 2, sub: 'DOTS' },
    { type: 'curse', curseId: 'sulfur_fume', block: 10, sub: 'MIST' },
  ] },
  { id: 'lead_type_golem', name: 'Lead-Type Golem', act: 3, tier: 'normal', rig: 'press_golem', tint: '#4B4640', hp: 82, moves: [
    { type: 'attack', damage: 19, sub: 'STAMP' },
    { type: 'defend', block: 16, sub: 'CAST' },
    { type: 'attack', damage: 22, sub: 'PRESS' },
  ] },
  { id: 'registration_sentinel', name: 'Registration Sentinel', act: 3, tier: 'normal', rig: 'tin_drummer', tint: '#2B6E53', hp: 74, moves: [
    { type: 'multi', damage: 7, hits: 3, sub: 'ALIGN' },
    { type: 'defend_attack', block: 12, damage: 11 },
  ] },
  { id: 'gilded_match_moth', name: 'Gilded Match-Moth', act: 3, tier: 'normal', rig: 'moth_lantern', tint: '#B88410', hp: 68, moves: [
    { type: 'buff', spark: 3, sub: 'FLUTTER' },
    { type: 'multi', damage: 9, hits: 2, sub: 'WING' },
    { type: 'attack', damage: 17, sub: 'DIVE' },
  ] },
  { id: 'litho_roller_beast', name: 'Litho-Roller Beast', act: 3, tier: 'normal', rig: 'paper_tiger', tint: '#1E456E', hp: 78, moves: [
    { type: 'attack', damage: 17, sub: 'ROLL' },
    { type: 'debuff', vuln: 2, damage: 12, sub: 'FLATTEN' },
    { type: 'attack', damage: 21, sub: 'CRUSH' },
  ] },
  { id: 'four_color_chimera', name: 'Four-Color Chimera', act: 3, tier: 'elite', rig: 'paper_tiger', tint: '#7D442B', hp: 112, moves: [
    { type: 'multi', damage: 9, hits: 2, sub: 'CLAW' },
    { type: 'debuff', vuln: 2, damage: 14, sub: 'MISPRINT' },
    { type: 'defend_attack', block: 14, damage: 14 },
    { type: 'attack', damage: 24, sub: 'OVERPRINT' },
  ] },
  { id: 'royal_cutter_bot', name: 'Royal Cutter Automaton', act: 3, tier: 'elite', rig: 'flint_smith', tint: '#122B47', hp: 108, startPlated: 5, moves: [
    { type: 'attack', damage: 20, sub: 'GUILLOTINE' },
    { type: 'defend_attack', block: 16, damage: 13 },
    { type: 'multi', damage: 8, hits: 3, sub: 'TRIM' },
  ] },
];

const BOSS_CATALOG = [
  // Act I Bosses (2)
  { id: 'folded_press_baron', name: 'The Folded Press-Baron', act: 1, tier: 'boss', rig: 'press_golem', tint: '#1E456E', hp: 124, startPlated: 3, moves: [
    { type: 'defend_attack', block: 12, damage: 11 },
    { type: 'attack', damage: 18, sub: 'IMPRINT' },
    { type: 'buff', spark: 3, block: 10, sub: 'RE-INK' },
    { type: 'multi', damage: 8, hits: 3, sub: 'FOLIO SLAM' },
  ] },
  { id: 'clock_kiosk_colossus', name: 'Clock-Kiosk Colossus', act: 1, tier: 'boss', rig: 'match_king', tint: '#2B6E53', hp: 118, moves: [
    { type: 'multi', damage: 7, hits: 2, sub: 'CHIME' },
    { type: 'debuff', vuln: 2, damage: 10, sub: 'TOLL' },
    { type: 'defend_attack', block: 14, damage: 12 },
    { type: 'attack', damage: 21, sub: 'GRAND STRIKE' },
  ] },

  // Act II Bosses (2)
  { id: 'arch_stoker_vulcanus', name: 'Arch-Stoker Vulcanus', act: 2, tier: 'boss', rig: 'match_king', tint: '#7D442B', hp: 168, startPlated: 4, moves: [
    { type: 'attack', damage: 18, sub: 'BLAZE' },
    { type: 'curse', curseId: 'ash_clinker', block: 14, sub: 'SOOT STORM' },
    { type: 'multi', damage: 9, hits: 3, sub: 'BELLOWS' },
    { type: 'attack', damage: 26, sub: 'KILN ERUPT' },
  ] },
  { id: 'twin_bellows_engine', name: 'Twin-Bellows Engine', act: 2, tier: 'boss', rig: 'boiler_hound', tint: '#522A19', hp: 174, moves: [
    { type: 'defend_attack', block: 16, damage: 14 },
    { type: 'buff', spark: 4, sub: 'SUPERHEAT' },
    { type: 'multi', damage: 11, hits: 2, sub: 'PISTON' },
    { type: 'attack', damage: 24, sub: 'BOILER BURST' },
  ] },

  // Act III Bosses (2)
  { id: 'master_lithograph', name: 'The Master Lithograph', act: 3, tier: 'boss', rig: 'press_golem', tint: '#122B47', hp: 220, startPlated: 6, moves: [
    { type: 'debuff', vuln: 2, damage: 16, sub: 'KEYPLATE' },
    { type: 'defend_attack', block: 18, damage: 16 },
    { type: 'multi', damage: 10, hits: 3, sub: '4-COLOR RUN' },
    { type: 'attack', damage: 30, sub: 'FINAL PROOF' },
  ] },
  { id: 'emperor_match_king', name: 'Emperor Match-King', act: 3, tier: 'boss', rig: 'match_king', tint: '#B88410', hp: 235, startPlated: 5, moves: [
    { type: 'attack', damage: 22, sub: 'ROYAL STRIKE' },
    { type: 'curse', curseId: 'sulfur_fume', block: 16, sub: 'CROWN ASH' },
    { type: 'buff', spark: 4, block: 14, sub: 'IGNITE THRONE' },
    { type: 'multi', damage: 11, hits: 3, sub: 'PHOSPHOR REIGN' },
  ] },
];

const ENEMY_BY_ID = Object.fromEntries([...ENEMY_CATALOG, ...BOSS_CATALOG].map((e) => [e.id, e]));

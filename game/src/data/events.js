// 24 Hand-Authored Branching Workshop & Kiosk Events, 3 Acts, and 10 Proof Ascensions.

const ACT_DEFINITIONS = [
  { index: 1, roman: 'I', name: 'THE CHIPBOARD KIOSK', subtitle: 'Pinewood Crates & Street Printers', floors: 15, skyTint: '#1E4C7A' },
  { index: 2, roman: 'II', name: 'PHOSPHORUS FOUNDRY', subtitle: 'Dipping Vats & Sulfur Kilns', floors: 15, skyTint: '#84452B' },
  { index: 3, roman: 'III', name: 'GRAND PHILLUMENY PRESS', subtitle: 'Master 4-Color Silkscreen Hall', floors: 15, skyTint: '#2A7256' },
];

const ASCENSION_DEFINITIONS = [
  { level: 0, name: 'PROOF I (STANDARD)', foeHpMult: 1.0, foeDmgBonus: 0, startGold: 95, desc: 'Standard factory run across all 3 Acts.' },
  { level: 1, name: 'PROOF II (HOT PRESS)', foeHpMult: 1.08, foeDmgBonus: 1, startGold: 90, desc: 'Foes +8% HP and +1 Attack damage.' },
  { level: 2, name: 'PROOF III (SULFUR DRAFT)', foeHpMult: 1.14, foeDmgBonus: 1, startGold: 85, desc: 'Foes +14% HP and +1 Attack damage.' },
  { level: 3, name: 'PROOF IV (RED PHOSPHOR)', foeHpMult: 1.20, foeDmgBonus: 2, startGold: 80, desc: 'Foes +20% HP and +2 Attack damage.' },
  { level: 4, name: 'PROOF V (KILN LOCK)', foeHpMult: 1.26, foeDmgBonus: 2, startGold: 75, desc: 'Foes +26% HP and +2 Attack damage.' },
  { level: 5, name: 'PROOF VI (DOUBLE INK)', foeHpMult: 1.32, foeDmgBonus: 3, startGold: 70, desc: 'Foes +32% HP and +3 Attack damage.' },
  { level: 6, name: 'PROOF VII (IRON PLATE)', foeHpMult: 1.38, foeDmgBonus: 3, startGold: 65, desc: 'Foes +38% HP and +3 Attack damage.' },
  { level: 7, name: 'PROOF VIII (OVERSTRIKE)', foeHpMult: 1.44, foeDmgBonus: 4, startGold: 60, desc: 'Foes +44% HP and +4 Attack damage.' },
  { level: 8, name: 'PROOF IX (FLASHPOINT)', foeHpMult: 1.50, foeDmgBonus: 4, startGold: 55, desc: 'Foes +50% HP and +4 Attack damage.' },
  { level: 9, name: 'PROOF X (GRAND MASTER)', foeHpMult: 1.58, foeDmgBonus: 5, startGold: 50, desc: 'Ultimate Master Edition challenge.' },
];

const EVENT_CATALOG = [
  { id: 'street_collector', title: 'The Phillumeny Collector', body: 'A monocled collector inspects your matchbooks beside a gaslit kiosk.', choices: [
    { label: 'Trade 45 Gold for a Rare Relic', goldDelta: -45, grantRelic: 'rare', desc: '-45G -> Random Rare Relic' },
    { label: 'Sell a duplicate card (+55 Gold)', goldDelta: 55, removeWeakest: true, desc: 'Remove 1 Starter card, +55G' },
    { label: 'Decline politely (+12 HP rest)', heal: 12, desc: 'Heal 12 HP' },
  ] },
  { id: 'dipping_vat', title: 'Warm Sulfur Dipping Vat', body: 'Fresh scarlet phosphorus bubbles inside an unattended dipping trough.', choices: [
    { label: 'Dip your matches (-8 HP, gain Rare Flare card)', hpDelta: -8, grantCardArch: 'flare', grantRarity: 'rare', desc: '-8 HP -> Rare Phosphor Flare card' },
    { label: 'Skim the brass slag (+60 Gold)', goldDelta: 60, desc: '+60 Gold' },
    { label: 'Move past safely (+6 Max HP)', maxHpDelta: 6, desc: '+6 Max HP' },
  ] },
  { id: 'abandoned_press', title: 'Idle Four-Color Press', body: 'An ink roller hums quietly with a blank proof sheet clamped in its bed.', choices: [
    { label: 'Run a fresh Strike proof (+1 Uncommon Strike)', grantCardArch: 'strike', grantRarity: 'uncommon', desc: 'Add Uncommon Strike Chain card' },
    { label: 'Clean out soot (Purge all Curses & +8 HP)', purgeCurses: true, heal: 8, desc: 'Remove Curses, Heal 8 HP' },
    { label: 'Pry loose a brass plate (+1 Common Relic)', grantRelic: 'common', desc: 'Gain Common Relic' },
  ] },
  { id: 'tin_tinkerer', title: 'The Tin-Box Tinkerer', body: 'An old tinsmith hammers rivets onto miniature hinged matchsafes.', choices: [
    { label: 'Buy Tin Reinforcement (-35G, +10 Max HP)', goldDelta: -35, maxHpDelta: 10, desc: '-35G -> +10 Max HP' },
    { label: 'Trade 7 HP for a Tin & Flint Rare', hpDelta: -7, grantCardArch: 'flint', grantRarity: 'rare', desc: '-7 HP -> Rare Tin & Flint card' },
    { label: 'Share tea (+18 HP)', heal: 18, desc: 'Heal 18 HP' },
  ] },
  { id: 'misprint_bin', title: 'The Misprint Bin', body: 'Stacks of gloriously off-register 1934 labels overflow a cedar crate.', choices: [
    { label: 'Grab 2 Uncommon cards (+1 Ash Clinker)', grantCards: 2, addCurse: 'ash_clinker', desc: '+2 Uncommon cards & 1 Ash' },
    { label: 'Salvage clean stock (+45 Gold)', goldDelta: 45, desc: '+45 Gold' },
    { label: 'Leave the bin untouched (+10 HP)', heal: 10, desc: 'Heal 10 HP' },
  ] },
  { id: 'watchman_brazier', title: 'Watchman’s Brazier', body: 'A cast-iron street brazier crackles beside the foundry gates.', choices: [
    { label: 'Warm your hands (Heal 22 HP)', heal: 22, desc: 'Heal 22 HP' },
    { label: 'Temper your match-halberd (+1 Common Relic)', grantRelic: 'common', hpDelta: -5, desc: '-5 HP -> Common Relic' },
  ] },
  { id: 'rain_soaked_crate', title: 'Rain-Soaked Crate', body: 'Damp newspaper wraps a heavy brass chest on the loading dock.', choices: [
    { label: 'Break the lock (+80 Gold, +1 Damp Match)', goldDelta: 80, addCurse: 'damp_match', desc: '+80G & 1 Damp Match' },
    { label: 'Dry the crate patiently (+1 Uncommon Relic)', grantRelic: 'uncommon', hpDelta: -6, desc: '-6 HP -> Uncommon Relic' },
    { label: 'Walk away dry (+8 HP)', heal: 8, desc: 'Heal 8 HP' },
  ] },
  { id: 'engraver_bench', title: 'Master Engraver’s Bench', body: 'Copper woodblocks and fresh vermilion ink jars line a tidy desk.', choices: [
    { label: 'Commission a Rare Strike card (-50G)', goldDelta: -50, grantCardArch: 'strike', grantRarity: 'rare', desc: '-50G -> Rare Strike Chain card' },
    { label: 'Trim excess deck weight (Remove 1 Starter)', removeWeakest: true, desc: 'Remove 1 Starter card' },
  ] },
  { id: 'chimney_draft', title: 'The Chimney Draft', body: 'A sudden updraft lifts glowing match-sparks toward the skylight.', choices: [
    { label: 'Harness the draft (+1 Flare card, +25G)', grantCardArch: 'flare', grantRarity: 'uncommon', goldDelta: 25, desc: 'Uncommon Flare + 25G' },
    { label: 'Seal the flue (+8 Max HP)', maxHpDelta: 8, desc: '+8 Max HP' },
  ] },
  { id: 'copper_foundry_scale', title: 'Foundry Balance Scale', body: 'Two brass pans swing gently: one piled with coins, one holding tin shields.', choices: [
    { label: 'Take the coins (+65 Gold)', goldDelta: 65, desc: '+65 Gold' },
    { label: 'Take the tin shield (+1 Tin & Flint card, +10 HP)', grantCardArch: 'flint', grantRarity: 'uncommon', heal: 10, desc: 'Uncommon Flint + 10 HP' },
  ] },
  { id: 'night_shift_kettle', title: 'Night-Shift Tea Kettle', body: 'Press operators left a steaming kettle beside fresh newsprint bundles.', choices: [
    { label: 'Drink deeply (Heal 26 HP)', heal: 26, desc: 'Heal 26 HP' },
    { label: 'Pocket spare matchbooks (+40G, +5 HP)', goldDelta: 40, heal: 5, desc: '+40G & Heal 5 HP' },
  ] },
  { id: 'phosphor_peddler', title: 'Phosphor Alley Peddler', body: 'A hooded peddler flashes three crimson matchboxes from inside his coat.', choices: [
    { label: 'Buy the crimson box (-40G -> Uncommon Relic)', goldDelta: -40, grantRelic: 'uncommon', desc: '-40G -> Uncommon Relic' },
    { label: 'Buy the blue box (-30G -> Rare Flint card)', goldDelta: -30, grantCardArch: 'flint', grantRarity: 'rare', desc: '-30G -> Rare Tin & Flint' },
    { label: 'Decline (+10 HP)', heal: 10, desc: 'Heal 10 HP' },
  ] },
  { id: 'guild_ledger', title: 'Matchmaker Guild Ledger', body: 'A gilded registry book records every master craftsman since 1912.', choices: [
    { label: 'Sign the ledger (+12 Max HP, +20G)', maxHpDelta: 12, goldDelta: 20, desc: '+12 Max HP & +20G' },
    { label: 'Study old formulas (Remove 1 Starter, +1 Rare)', removeWeakest: true, grantCardArch: 'flare', grantRarity: 'rare', hpDelta: -8, desc: '-8 HP, Trim Starter, +Rare Flare' },
  ] },
  { id: 'broken_automaton', title: 'Stalled Tin Automaton', body: 'A clockwork press-guard sits slumped with its flint wheel intact.', choices: [
    { label: 'Salvage its flint wheel (+1 Common Relic)', grantRelic: 'common', desc: 'Gain Common Relic' },
    { label: 'Extract its brass coins (+70 Gold)', goldDelta: 70, desc: '+70 Gold' },
  ] },
  { id: 'litho_stone_shrine', title: 'Bavarian Litho Stone', body: 'An ancient limestone slab etched with a radiant sunburst crest.', choices: [
    { label: 'Press a golden emblem (-10 HP, +Rare Relic)', hpDelta: -10, grantRelic: 'rare', desc: '-10 HP -> Rare Relic' },
    { label: 'Rest beside the warm stone (+20 HP)', heal: 20, desc: 'Heal 20 HP' },
  ] },
  { id: 'paper_mill_ferry', title: 'Paper-Mill Barge', body: 'A quiet canal barge carries bales of unbleached cotton-rag cardstock.', choices: [
    { label: 'Hire passage (-30G, Heal 30 HP)', goldDelta: -30, heal: 30, desc: '-30G -> Heal 30 HP' },
    { label: 'Help load bales (+55 Gold)', goldDelta: 55, desc: '+55 Gold' },
  ] },
  { id: 'spark_contest', title: 'One-Match Wager', body: 'Press apprentices challenge you to light three wicks on a single strike.', choices: [
    { label: 'Accept the wager (+75G, -6 HP)', goldDelta: 75, hpDelta: -6, desc: '+75G, -6 HP' },
    { label: 'Coach them instead (+1 Strike card, +8 HP)', grantCardArch: 'strike', grantRarity: 'uncommon', heal: 8, desc: 'Uncommon Strike + 8 HP' },
  ] },
  { id: 'velvet_display_case', title: 'Velvet Display Case', body: 'An exhibition frame holds prized 1930s international matchbox labels.', choices: [
    { label: 'Borrow a master label (+1 Rare Card)', grantCardArch: 'flare', grantRarity: 'rare', desc: 'Gain Rare Phosphor Flare card' },
    { label: 'Purge curses & mend box (+14 HP)', purgeCurses: true, heal: 14, desc: 'Remove Curses & Heal 14 HP' },
  ] },
  { id: 'boiler_catwalk', title: 'High Boiler Catwalk', body: 'Hot updrafts roar between riveted iron pipes far above the factory floor.', choices: [
    { label: 'Sprint the shortcut (-6 HP, +1 Uncommon Relic)', hpDelta: -6, grantRelic: 'uncommon', desc: '-6 HP -> Uncommon Relic' },
    { label: 'Walk the lower rail (+12 HP, +25G)', heal: 12, goldDelta: 25, desc: 'Heal 12 HP & +25G' },
  ] },
  { id: 'royal_proof_vault', title: 'Royal Proof Vault', body: 'Behind a brass-latched door gleam the original 4-color master plates.', choices: [
    { label: 'Claim a Master Relic (-12 HP, Rare Relic)', hpDelta: -12, grantRelic: 'rare', desc: '-12 HP -> Rare Relic' },
    { label: 'Take gold leaf (+90 Gold)', goldDelta: 90, desc: '+90 Gold' },
    { label: 'Recover strength (Heal 28 HP)', heal: 28, desc: 'Heal 28 HP' },
  ] },
  { id: 'apothecary_tin_rack', title: 'Tin-Elixir Rack', body: 'A brass shelf holds sealed Match-Tin potions beside glowing phosphorus jars.', choices: [
    { label: 'Take 2 Match-Tin Potions (-25G)', goldDelta: -25, grantPotions: 2, desc: '-25G -> +2 Potions' },
    { label: 'Claim 1 Free Potion (+10 HP)', grantPotions: 1, heal: 10, desc: '+1 Potion & Heal 10 HP' },
  ] },
  { id: 'ink_mixer_vat', title: 'Prussian Ink Vat', body: 'Deep sapphire silkscreen ink swirls slowly inside a copper mixing drum.', choices: [
    { label: 'Coat your armor (+10 Max HP, -5 HP)', maxHpDelta: 10, hpDelta: -5, desc: '+10 Max HP, -5 HP' },
    { label: 'Draft a Tin & Flint Uncommon', grantCardArch: 'flint', grantRarity: 'uncommon', desc: '+1 Tin & Flint card' },
  ] },
  { id: 'gaslamp_clocktower', title: 'Gaslamp Clocktower', body: 'High above the factory courtyard, brass gears tick beside a lantern perch.', choices: [
    { label: 'Take the Oil Flask (+1 Potion, +35G)', grantPotions: 1, goldDelta: 35, desc: '+1 Potion & +35G' },
    { label: 'Rest beneath the warm lamp (+20 HP)', heal: 20, desc: 'Heal 20 HP' },
  ] },
  { id: 'master_box_maker', title: 'Master Box-Maker', body: 'A veteran craftsman offers to re-cut your matchbox strip with fresh grit.', choices: [
    { label: 'Upgrade 1 Card & Heal 10 HP', upgradeOne: true, heal: 10, desc: 'Upgrade 1 Deck Card & +10 HP' },
    { label: 'Sell spare chipboard (+60 Gold)', goldDelta: 60, desc: '+60 Gold' },
  ] },
];

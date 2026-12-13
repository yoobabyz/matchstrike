# Visual Checklist — MATCHSTRIKE
Every visual requirement quoted from `RULES.txt`, `deckbuilder-brief`, `judge-strategy`, and `game-art-director`. Every single item MUST be recognizable without a caption in our `1280×720` screenshots (and survive shrinking to `768×480` cover / `250×140` thumbnails / `320px` width / grayscale!).

## Mandatory Core Requirements (`RULES.txt`)
- [ ] **A deck:** Visible Draw Pile with exact card count + Discard Pile with exact card count + total deck count in HUD (`01-battle.jpg`), plus full visual Deck List (`04-codex-runend.jpg`).
- [ ] **A hand:** Fanned hand of 5 playable cards in `01-battle.jpg` with bold titles, cost badges, rarity frames, custom illustrated poster artwork, and `>= 15px` crisp readable rules text.
- [ ] **An energy counter:** Oversized, high-contrast Energy Gauge (`2 / 3`) unmistakably legible even at 320px width (`01-battle.jpg`).
- [ ] **Enemies with intents:** 2–3 distinct multi-part illustrated enemies (varied heights, silhouettes, poses — never identical copies) with oversized overhead Intent Plaques showing icon + exact damage/block numbers BEFORE the hit (`01-battle.jpg`), plus HP bars, Block shields, and status tokens.
- [ ] **A map of rooms that ends a run:** Full branching 3-Act map (`02-map.jpg`) with typed illustrated nodes (Battle, Elite, Shop, Rest, Event, Boss summit), current position marker, visited trail, pulsing reachable choices, plus compact Act/Room breadcrumb (`ACT II · ROOM 7/15 → BOSS`) in `01-battle.jpg` and Run Victory/Defeat + Restart in `04-codex-runend.jpg`.

## Judge Criteria 2–4 Proof (`RULES.txt` & `judge-strategy`)
- [ ] **Signature risk-and-reward mechanic drawn on playfield:** 5-Notch Phosphorus Striker Strip centered above the fight (`4/5 HOT`, `FLARE READY +28 DMG`, `2 LIT → BACKFIRE RISK`) AND visibly **LIT** cards in hand with vermilion-ochre match-flames & `LIT +50%` stamps (`01-battle.jpg`).
- [ ] **Feel & polish visible in still:** One card visibly lifted/snapped mid-play with live targeting curve & damage preview (`34 DMG`), crisp landed floating damage/block numbers (`-24!`, `+12 BLOCK`), spark particles, impact recoil pose, and clear `[E] END TURN` button (`01-battle.jpg`).
- [ ] **Cards that combine into plans (Draft Synergy):** 3 large legible reward cards in `03-reward.jpg` with explicit `DECK SYNERGY` callout ribbons explaining exact deck combos + archetype counters + bonus relic tray.
- [ ] **Progression, Codex & Restart:** Distinct 4th screen (`04-codex-runend.jpg`) with Run Verdict, stats ledger, unlocks earned, Final Deck gallery, Codex progress (`Discovered X/66 Cards · X/30 Relics · X/24 Foes · X/6 Bosses · X/20 Events · X/3 Acts`), and `[R] NEW RUN` + `DAILY SEED` buttons.
- [ ] **Slim Content-Count & Controls Strip inside frame:** Readable keybinds (`[1-5] PLAY · [CLICK] TARGET · [E] END TURN · [M] MAP · [D] DECK`) + truthful counts (`66 CARDS · 30 RELICS · 24 FOES · 6 BOSSES · 20 EVENTS · 3 ACTS`).
- [ ] **Relic row visible:** 4–5 distinct illustrated matchbox relics in top bar of `01-battle.jpg` with active counters.

## Art Craft & Legibility Gates (`game-art-director` & `visual-qa-critic`)
- [ ] **Zero flat prototype fills:** Paper pulp grain, Benday halftone shading, `1.5px` silkscreen registration offset, `2.5px` charcoal outlines, and serrated striker edges present everywhere.
- [ ] **Contact shadows:** Every grounded character/object casts a directional shadow from upper-left light.
- [ ] **Grayscale test:** Hero, enemies, intent numbers, energy counter, and active cards remain clearly separable in grayscale.
- [ ] **320px thumbnail test:** Genre (roguelike deckbuilder), silkscreen poster craft, hand of cards, energy counter, enemy intents, and striker strip are all immediately recognizable at 320px width.
- [ ] **No clipped, overlapping, or sub-14px essential text:** Every HUD label, card effect, intent number, and strip stat is crisp and clean.
- [ ] **4 Distinct Screen Layouts, Each `1280×720` JPEG `<= 256 KiB`:** Zero shared layout across `01-battle.jpg`, `02-map.jpg`, `03-reward.jpg`, `04-codex-runend.jpg`.
- [ ] **Zero network requests, zero console errors, 100% original art/names/audio.**

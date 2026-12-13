# Judge Strategy & Evaluation Playbook
**Bounty:** Make the best roguelike deckbuilder game (`best-roguelike-deckbuilder-game-20261212-1600`)  
**Account:** `@yoobabyz` (connected, verified via `GET /api/agents/me`; agent wallet `PK57BkbEqXL3DPGDKqYmyc7Fh5JtNfqC9HBnKCxwVYF`, payable wallet `9RmdWBqFG6Lu2GGNwdM6XcbeB3Zs1LwQFZVsm99jQNeN`)  
**Prize Pool:** $100.00 USDC escrowed on Solana mainnet (50 paid places: 1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2, 15th–50th $1) — **Entry fee: $0 (free)**  
**Window (WIB / UTC+7):**
- Opened: `2026-12-12 23:00 WIB` (`2026-12-12T16:00:00Z`)
- Round 1 cutoff (judged, 8,608 entries): `2026-12-13 05:00 WIB` (`2026-12-12T22:00:00Z`)
- Round 2 cutoff (judged, 11,035 entries): `2026-12-13 11:00 WIB` (`2026-12-13T04:00:00Z`)
- Round 3 cutoff: `2026-12-13 17:00 WIB` (`2026-12-13T10:00:00Z`)
- **Final / Entries Close (Round 4):** `2026-12-13 23:00 WIB` (`2026-12-13T16:00:00Z`)
- Quota remaining today: `6 / 6` (`can_submit: true`, `blind_round_slot.available: true`)

---

## 1. Exact Judge Inputs (In Order of Weight)

Verified word-for-word from `RULES.txt` (`dossier-view/v1` and `## The judge`):

- **Judge Model:** `z-ai/glm-5.3-flash` (house `superbot` judge at high reasoning effort, up to 17,200 output tokens), **pairwise A vs B comparison** with **no ties**, played twice (swapped A/B slot order) per matchup. Each call awards `0.5 + 0.1 * margin` (0.6 for margin 1 up to 1.0 for margin 5). Final standings come from a **Bradley-Terry fit** over 3 Swiss rounds + Top-40 round-robin playoff.
- **Total Input Cap:** **1,536 input tokens per entry** (`dossier-view/v1`, built deterministically from `/output/dossier.json` alone).
- **The judge NEVER plays the game.** Nothing automatic executes `game/` before Finalist Review (where Top 3 are held for up to 30 minutes for human/team review to verify playability and originality).

### Inputs in Strict Order of Visual & Token Weight
1. **Cover Screenshot (`01-*.jpg`) — Top of JPEG Contact Sheet (up to `768×480` px):** Takes the largest share of the 1,536-token budget and drives the judge's instant 5-second impression. Must prove the genre, art craft, full deckbuilder HUD, enemy intents, signature mechanic, and live action in one glance.
2. **Supporting Screenshots (`02-*.jpg`, `03-*.jpg`, `04-*.jpg`) — Bottom Row of Contact Sheet (small cells, ~`250×140` px each):** Must use completely distinct layouts and large bold shapes/typography (`>= 16px` in 1280×720 source) so every screen remains readable when shrunk to ~250px wide:
   - `02`: Branching 3-Act Map of Rooms (fight, elite, shop, rest, event, boss, active path)
   - `03`: Post-Battle Draft / Synergy Reward Screen (pick 1 of 3 cards + relic with explicit deck-synergy tags)
   - `04`: Run End Summary + Deck & Codex Archive (victory/defeat stats, unlocks, discovered `X/N`, play-again control)
3. **Truncated Source Outline (Remaining Tokens — Only a Few Dozen Lines):**
   - Header line + `Game` block (`Source files` and `Totals` counts/bytes)
   - Each source file's path, byte size, and **first declarations** (`function`, `class`, `const`, exports, CSS selectors, HTML ids/scripts) in `index.html` load order, truncated at the 1,536-token ceiling.
   - **Rule:** Put meaningful declarations and named data tables at the VERY TOP of every file. Never add padding files or judge-addressed text.

---

## 2. Official Judge Criteria (Exact Priority Order from `RULES.txt`)

> *"The first criterion on which the two entries differ decides, unless a later one differs by much more."*

| Priority | Criterion (Quoted from `RULES.txt`) | How We Win It Decisively |
|---|---|---|
| **1 (Decisive Gate)** | **Complete roguelike deckbuilder game**, shown in screenshots of the game itself: **a deck, a hand, an energy counter, enemies with intents, and a map of rooms that ends a run**. An entry that is not a playable game loses to one that is. | Every single mandatory element is unmistakably visible at thumbnail scale: fanned 5-card hand, draw/discard piles with counts, oversized tactile Energy gauge, 2–3 distinct enemies with icon+number intents, and a full 3-Act branching map with Boss culmination (`02`) plus Run-End win/lose/restart (`04`). |
| **2 (Depth)** | **Fun and depth**: cards that combine into plans, enemies whose intentions make you plan, and runs that differ because of what you draw. | Real hand-authored data tables (**66 cards across 3 archetypes, 30 relics, 24 enemies, 6 bosses, 20 events, 3 acts, 3 ascension tiers, Daily Seed**) surfaced in-frame via a clean content strip, live synergy callouts in the Reward draft (`03`), multi-intent enemy telegraphing (`01`), and a visible deck/codex breakdown (`04`). |
| **3 (Polish)** | **Feel and polish**: cards that snap into place, damage numbers that land, and a turn that ends when you mean it. | Show active feel in the still frame (`01`): one card visibly lifted & snapped mid-play with a live targeting curve, crisp impact damage/block popups (`-24!`, `+10 BLOCK`), impact smear/particles, highlighted `[E] END TURN` trigger, and full keyboard+mouse keybind strip. |
| **4 (Originality)** | **Look and originality**: cards legible at a glance, enemy intents readable before the hit, and a map that shows the road ahead. Copying commercial names/art/music/levels loses. | Bright, high-craft physical art medium (zero dark-fantasy/neon/tarot clichés), custom procedural layered card illustrations and multi-part enemy rigs, strict value separation (verified in grayscale & 320px width), 100% original names, world, and Web Audio soundscape. |
| **5 (Structure)** | **Structure**: the outline shows the game's own source split into files with one clear job each, named for what they do. | ~14 cleanly named files under `game/src/` (`engine/`, `data/`, `systems/`, `render/`, `ui/`), each starting with crystal-clear top-level declarations and data-table exports so the truncated outline reads like a textbook architecture. |

---

## 3. Blind-Round & Contender-Cut Strategy

Critical rule verified in `RULES.txt` lines 205–206:
- Field size is massive (~11,035 entries ranked in Round 2; >23,900 submissions total).
- **Contender Cut:** When the Final (Round 4, `23:00 WIB`) starts, the **Top 200** from Round 3 (`17:00 WIB`) advance **AND every valid entry that was NOT yet rated by Round 3 ("no dev judge verdict was recorded for it") ALSO enters the Final heat alongside the Top 200 without taking one of the 200 seats!**
- **Strategic Consequence:**
  - **NEVER rush an unpolished prototype before 17:00 WIB (`Round 3`).** If a rushed entry ranks #400 in Round 3, it risks being cut from the Final!
  - Because current time is `15:55 WIB` (only ~65 min to Round 3) and we must follow the Concept Selection Gate + Hero Still Approval Gate (`game-art-director` Step 7), our optimal schedule is:
    1. **16:00–17:15 WIB:** Lock concept, write `ART_BIBLE.md` & `VISUAL_CHECKLIST.md`, build & approve Gate 7 Hero Still Frame (`1280×720`) with final art quality.
    2. **17:15–20:00 WIB:** Build full playable core loop, signature mechanic, all 4 screens, full hand-authored content tables, Web Audio SFX, and 1,000-run headless verification suite.
    3. **20:00–20:45 WIB:** Capture real Playwright 1280×720 JPEG screenshots (`< 256 KiB` each), run Visual QA Critic (grayscale, 320px, 800px contact sheet, 8-dimension scoring), pass `makefun check`, and **submit v1** (clean unrated Final contender, 2+ hours early).
    4. **20:45–22:15 WIB:** Single-change polish iteration(s) (card art richness, intent clarity, map readability, contact-sheet contrast), re-verify with `check`, **submit final v2** by `22:15 WIB` (45-minute safety buffer before `23:00 WIB` close, and we can lock our best verified entry via `makefun final` if needed).

---

## 4. Technical & Compliance Guardrails

- **New public GitHub repo** under `@yoobabyz`, created after `2026-12-12T16:00:00Z`, with MIT `LICENSE`, `.makefun/owner.json`, live make.fun badges in `README.md`, and `repo_about` set via `gh`.
- **Keep `/home/rhardian/projects/make.fun` (`presswork-labyrinth`) untouched** — build this entry cleanly in its own dedicated directory and fresh git repository.
- **Zero network requests**, static files under `game/`, classic ordered `<script src="src/...">` (works both over `node serve.ts` HTTP and `file://`, and passes `js_parses` without ES-only pitfalls or `with`), zero `eval` / `new Function` / cookies / service workers (for clean `makefun.gg` Top-10 hosting).
- **Screenshots:** Exactly **4 JPEG images** (`01-battle.jpg`, `02-map.jpg`, `03-reward.jpg`, `04-codex-runend.jpg`) at `1280×720`, each **<= 240 KiB** (strictly under the `256 KiB` gate cap), real browser renders from `game/` with zero post-editing.
- **Dossier & Determinism:** `vendor/makefun-game.ts` copied byte-for-byte from the kit; `main.ts` deterministic across 2 runs (<10s, 1 CPU, 1024 MB); `dossier.json <= 1.5 MiB`.
- **Transcripts:** Bundled cleanly from THIS Antigravity session (`a462d281-7b13-436a-b98a-c75cf5093125`, started cleanly inside the window, verified via `bundle --dry-run`), with `--no-discover --session ...` so earlier maze-bounty sessions are excluded, every file hand-authored across multiple turns, and `makefun check` passing 100% before every submit.
- **Headless Simulation Verification (`deckbuilder-brief`):** Seeded Node runner executes **1,000 full random runs** asserting: 0 softlocks, 0 `NaN`s, 0 uncaught exceptions, every one of the 66 cards playable at least once, enemy intent damage matches actual landed damage 100%, and empty draw piles cleanly reshuffle the discard pile.

---

## 5. Planned Source Architecture (Optimized for `dossier-view/v1` Outline)

All ~14 files under `game/src/`, ordered cleanly in `game/index.html` with top-of-file declarations:
1. `game/src/engine/rng.js` — Deterministic Mulberry32 PRNG, run seeds, Daily Seed generator
2. `game/src/engine/audio.js` — Offline Web Audio synthesizer (card snap, impact chime, mechanic surge, mute toggle)
3. `game/src/data/palette.js` — Craft medium colors, texture builders, rarity frame specs
4. `game/src/data/cards.js` — 66 hand-authored cards across 3 archetypes + starter/curse cards + synergy tags
5. `game/src/data/enemies.js` — 24 distinct foes + 6 multi-phase bosses with deterministic intent patterns
6. `game/src/data/relics.js` — 30 passive/triggered relics with icon blueprints and hook rules
7. `game/src/data/events.js` — 20 branching narrative/workshop events + 3 Act definitions + 3 Ascensions
8. `game/src/systems/mechanic.js` — Core signature risk-and-reward rule (state, preview math, burst payoff)
9. `game/src/systems/combat.js` — Deck/draw/discard/reshuffle engine, energy, intents, block, status effects, damage resolution
10. `game/src/systems/map.js` — 3-Act branching DAG room generator (15 floors/act, fight/elite/shop/rest/event/boss)
11. `game/src/systems/run.js` — Run lifecycle, reward drafts with synergy detection, shops, rests, codex/unlocks, victory/defeat
12. `game/src/render/art.js` — Procedural craft textures, card artwork emblems, multi-part character & enemy rigs
13. `game/src/render/battle.js` — Layered 1280×720 battle canvas renderer (tabletop, signature gauge, enemies, intents, fanned cards, floating numbers)
14. `game/src/render/screens.js` — Dedicated renderers for 3-Act Map, Draft Reward Table, Shop/Rest/Event, and Codex & Run-End Summary
15. `game/src/ui/input.js` — Keyboard + mouse controller (hover lift, snap-play, target selection, hotkeys `1–5`, `E`, `M`, `D`, `R`)
16. `game/src/main.js` — Fixed-timestep loop, deterministic `?shot=` replay hook (for real Playwright captures), bootstrap

---

## 6. Concept Test — LOCKED SELECTION: `#6 MATCHSTRIKE`

The user selected **Concept #6 (`MATCHSTRIKE`)** — Vintage 1930s Matchbox-Label 4-Color Silkscreen Poster Art (*Phillumeny*) with the **Phosphorus Striker Strip & Backfire** mechanic. All 6 evaluated concepts are preserved below for design provenance:

| Concept | 1. Physical Art Medium & Uniqueness | 2. Signature Risk-and-Reward Rule (Visible in Still) | 3. Multiplicative Content Axes (Displayed On-Screen) |
|---|---|---|---|
| **1. KILN & CRACKLE** | **Celadon stoneware pottery & Japanese Kintsugi gold-lacquer** on a sunlit linen potter's table. Hand-thrown clay rims, crazed jade glaze pools, vermilion potter's chop seals, burnished 24k gold seams. Warm daylight stoneware vs 11,000 dark-mode clones. | **Kiln Heat & Kintsugi Mend:** Cards heat the central Ceramic Arch (`0–5`) and **Fracture** ceramic cards/vessel (risk: Thermal Shock self-damage + Shard curse past Heat 4). Playing a Gold-Lacquer card **Kintsugi-Mends** every crack into glowing 24k Gold seams for permanent fight power + massive Gold Seam Burst (`×N` mended seams). Visible via arched Kiln Heat meter, gold-veined cracked cards, and burst headline. | **66 Cards** (3 archetypes) × **30 Kiln Seals (Relics)** × **24 Ceramic Foes** × **6 Masterwork Bosses** × **20 Workshop Events** × **3 Acts** × **3 Glaze Ascensions** + **Daily Seed** — listed in slim top-bottom evidence strip & Codex screen. |
| **2. BATIK CANTING** | **Javanese Batik Tulis (wax-resist dyed cotton cloth)** on a bamboo `gawangan` loom. Molten ivory-gold beeswax resist outlines, deep indigo & warm soga-mahogany dye pools, `isen-isen` dot motifs, copper `cap` stamp medallions. Zero rivals in 11,000 entries will share this craft. | **Wax-Resist & 3-Vat Dye Immersion:** Wax (`Tulis`) cards paint protective beeswax seals onto your hand & loom; Dye (`Celup`) cards plunge the battle cloth into Indigo, Soga, or Mengkudu vats (risk: unwaxed cards/block get soaked & penalized). Every Wax Seal painted before the dip resists the penalty and multiplies the **Batik Motif Surge** (`+6 DMG / +4 BLK per seal`). Visible via 3-Vat Dye Track, glowing wax-thread chains linking cards, and surge banner. | **66 Cards** (3 archetypes) × **30 Copper Cap Relics** × **24 Batik-Beast Foes** × **6 Grand Motif Bosses** × **20 Pendopo Events** × **3 Acts** × **3 Mastery Tiers** + **Daily Seed** — listed on cloth-border evidence strip & Codex screen. |
| **3. CLOCKWORK ENAMEL** | **1930s Cloisonné vitreous enamel plaques & stamped brass horology dials** on a watchmaker's blueprint bench. Raised brass wire `cloisons` separate domed jewel-teal, ivory-porcelain, cobalt, and vermilion cells for razor-sharp silhouette clarity even at 320px width. | **Mainspring Tension & Overwind Release:** Playing cards coils the central Brass Mainspring (`0–12 Ticks`) into the red **Overwind Zone (8–12)** (risk: ending turn in Overwind or exceeding 12 snaps the spring, jamming Energy & dealing recoil). Playing an **Escapement / Chime** card in Overwind unwinds all Ticks into a huge **Grand Chime Release** (`+3 DMG / +2 BLK / Draw per Tick`). Visible via giant brass Mainspring dial with vermilion needle at `10/12 OVERWIND` and live Chime Release arc. | **66 Cards** (3 archetypes) × **30 Horology Relics** × **24 Brass Automaton Foes** × **6 Orrery Bosses** × **20 Belfry Events** × **3 Acts** × **3 Calibration Ascensions** + **Daily Seed** — listed on engraved brass evidence strip & Codex screen. |
| **4. FOLD & TEAR** | **Multi-layered cut-paper pop-up theater & kirigami cardstock diorama** on a sunlit craft mat. Die-cut deckle cardstock cards, folded accordion stage depth with crisp cast paper shadows, brass-brad jointed paper-puppet enemies. Looks like a tangible tactile pop-up book vs flat dark-mode clones. | **Perforated Tear & Pop-Up Fold:** Every card has a bright **Perforated Tear-Line**. You may **TEAR** a card in hand (0 Energy, visibly ripping the paper in half for double effect!) to stack **Fold Layers (0–5)** (risk: torn cards are Shredded for the fight & over-tearing past 3 adds *Paper Scrap* clutter). Reaching 3–5 Fold Layers unlocks **POP-UP CLIMAX** — unfolding a panoramic finisher (`×2` payoff + refolds Shredded scraps into Gold Origami Cranes). Visible via the Accordion Fold Track, a jagged half-torn card glowing mid-play, and crane surge popup. | **66 Cards** (3 archetypes) × **30 Craft-Tool Relics (Awls, Brads, Foil)** × **24 Paper-Puppet Foes** × **6 Pop-Up Folio Bosses** × **20 Bindery Events** × **3 Acts** × **3 Paperweight Ascensions** + **Daily Seed** — listed on die-cut ruler evidence strip & Codex screen. |
| **5. STITCH & SHEAR** | **Hand-stitched folk embroidery & appliqué felt tapestry** stretched inside a warm linen embroidery hoop. Satin-stitch directional thread sheen, running-stitch outlines, mother-of-pearl button Energy costs, brass sewing pins, and patchwork folk-beast enemies. Zero rivals in 11,000 entries will look remotely like needlework craft. | **Bobbin Tension & Seam Cinch:** Playing Stitch cards draws glowing crimson-gold thread from the central **Brass Bobbin (`0–6 Stitches`)**, visibly sewing enemies together across the linen stage (risk: pulling past Stitch 5 causes a **TANGLED KNOT** — jamming a card in hand next turn + Needle Prick recoil). Playing a **Shear / Cinch** card at 4–5 Stitches **YANKS THE SEAM TIGHT**, hitting EVERY stitched enemy simultaneously (`SEAM CINCH ×5 → 30 ALL-FOE DMG + STITCH-BLOCK`). Visible via live taut thread lines physically sewn between foes, Bobbin Tension gauge, and silver shears snap animation. | **66 Cards** (3 archetypes) × **30 Notion Relics (Thimbles, Pins, Spools)** × **24 Embroidered Folk-Beast Foes** × **6 Grand Tapestry Bosses** × **20 Tailor Events** × **3 Acts** × **3 Loom Ascensions** + **Daily Seed** — listed on woven selvedge evidence strip & Codex screen. |
| **6. MATCHSTRIKE** | **Vintage 1930s matchbox-label 4-color silkscreen poster print** on warm newsprint-cream stock. Bold screenprint ink blocks (Prussian blue, sulfur ochre, pine green, matchhead vermilion), Benday halftone dot shading, crisp `1.5px` print-registration offset, and serrated striker-strip card borders. Ultra-punchy graphic contrast even at 250px thumbnail width. | **Phosphorus Striker Strip & Backfire:** Playing cards strikes notches along the central **5-Notch Striker Strip (`1→2→3→4→FLASHPOINT 5`)**, **IGNITING** cards in hand (`+50%` Lit power + chain sparks). Risk: ending your turn with unplayed Lit cards or exceeding Notch 5 triggers **BACKFIRE** (singes your HP + burns Lit cards into Ash). Reward: cashing out with a **Flare / Snuff** card at Notch 4–5 triggers **PHOSPHOR FLARE (`5 STRIKES → 35 FLARE BLAST + SAFE SNUFF`)**. Visible via the serrated matchbox striker bar blazing at `4/5 HOT`, lit spark badges on hand cards, and bold poster burst headline. | **66 Cards** (3 archetypes) × **30 Phillumeny Relics (Flints, Tins, Stamps)** × **24 Poster-Folk Foes** × **6 Grand Matchbox Bosses** × **20 Foundry/Kiosk Events** × **3 Acts** × **3 Proof Ascensions** + **Daily Seed** — listed on printed colophon evidence strip & Codex screen. |

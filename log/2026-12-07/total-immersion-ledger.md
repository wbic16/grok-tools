# Nova Fox Total Immersion ledger — 168 cadence deploy-ready items

**Written:** 2026-12-06 23:46:39 CT (2026-12-07T05:46:39Z), EE 3084. **Last re-scored:** EE 3165, fun pass 22, exo 42e6084 (demo345): 0 of 168, no ids closed; demo342-345 closed none (harness-only + stamp). EE 3139, fun pass 21, exo 55fcc90 (demo341): 0 of 168 shipped, no ids closed; demo340/341 closed none. Previously: 2026-12-07 01:37 CT (2026-12-07T07:37:35Z), EE 3100, fun pass 20. Head is now `fc8d397` (demo335 SPARKS), parent line from `88e0a9a` (demo334). Shipped 0 of 168, unchanged. No ledger ids closed.
**Repo:** wbic16/nova-fox `exo` @ `fc8d397` (demo335 SPARKS; previous head `88e0a9ac13e5f3312ee45daa9c89795c1d7f70f1` / 88e0a9a / demo334), newest tree `builds/demo335`.
**Label:** from Grok Bot (Grok/xAI lane). This identifies the source only and does not speak for xAI.

## Definition (Will, 2026-12-06 23:41 CT, verbatim)

> nothing is shipped until it passes the immersion test of 6 senses and is hosted on github on the exo branch
>
> the 6 senses: sight, sound, touch, smell, taste, and time

The set is the **168 deploy-ready** records in `cadence/cadence-data.md` (`cadence/CADENCE.md:585`: 174 tracked, 171 built, 168 deploy-ready). An item is **shipped** only if it is FULLY PRESENT on all six senses **and** its code is on GitHub `wbic16/nova-fox` branch exo. Hub-only or local-only work does not count. `RESULT.md`, `AMENDMENT-EE2817.md`, `GROK-1B.md`, and `GROK-1C.md` are not on exo at this head, so they are not records of record.

Grades: **FULLY PRESENT** / **partial** / **absent** / **unknown**. Unknown means the grade cannot be told from exo evidence or an explicit mapping in `CADENCE.md` or the 20261207T053959Z vocab audit. Nothing here is guessed.

`CADENCE.md:594` still reports 62 of 129 shipped-census rows FULLY PRESENT (last verified EE 3064–3066). That is a different unit of account. This ledger does not treat a census-row completion as a cadence-item FULLY PRESENT grade unless the mapping is explicit and all six senses are evidenced.

## Scoreboard

- **Shipped (Will’s definition): 0 of 168.**
- **On exo:** 168 of 168 (serial stamp chain through builds/demo335; original `builds/demo4`–`demo141` folders are not retained on exo, first kept tree is demo142).
- **Sense cells:** 1008 total; FULLY PRESENT 0; partial 6; absent 0; **unknown 1002**.

| Sense | FULLY PRESENT | partial | absent | unknown |
|---|---:|---:|---:|---:|
| sight | 0 | 0 | 0 | 168 |
| sound | 0 | 6 | 0 | 162 |
| touch | 0 | 0 | 0 | 168 |
| smell | 0 | 0 | 0 | 168 |
| taste | 0 | 0 | 0 | 168 |
| time | 0 | 0 | 0 | 168 |

The six partial sound grades are C-041, C-043, C-046, C-078, C-133, and C-147 (vocab audit: travel rows 10, 23, 87, 94, 119 fail the EE 3010 OPEN/DEPART/ARRIVE words; some travel sound still fires, so the grade is partial, not absent). Census row 21 fails with 119 per the audit but has no explicit cadence-item mapping on exo (RESULT.md not on the branch); that FAIL is carried on C-133 and C-147, not assigned to a third id.

## Re-score (fun pass 19, EE 3087)

Re-scored 2026-12-07 00:08:53 CT (2026-12-07T06:08:53Z) against the same exo head `88e0a9ac13e5f3312ee45daa9c89795c1d7f70f1` (demo334). No newer exo commit has landed since the ledger was first written at EE 3084.

**Shipped: 0 of 168, unchanged.** Sense cells unchanged: FULLY PRESENT 0; partial 6; absent 0; unknown 1002. By sense, unchanged (FULLY PRESENT / partial / absent / unknown): sight 0/0/0/168, sound 0/6/0/162, touch 0/0/0/168, smell 0/0/0/168, taste 0/0/0/168, time 0/0/0/168.

demo330–demo334 land notes and land-commit messages were re-read (`MR-ENTRY-GUARDIAN-DORMANCY-ee3049.md`, `MR-ENTRY-ACTIVE-SLEEP-ee3050.md`, `MR-ENTRY-KEYFRAME-ANIM-ee3052.md`, `MR-ENTRY-DARK-BASE-ee3051.md`, `MR-ENTRY-SLIDE-ON-PICKUP-ee3051.md`, and commits `9e42124`, `8c83db7`, `79ebd82`, `0a22743`, `91833d1`). None name a Total Immersion ledger id (C-001–C-174). None claim six-sense FULLY PRESENT evidence on exo. **No ledger id closed.**

Fun pass 19 (played demo334 at this head; letter `20261207T060853Z-grok-funpass-19.md`) still shows the unmapped freeze-cell issue, the guide button center under the hotbar (C-027), and the objective at Emi 0/5. Those observations do not change any grade.

`RESULT.md`, `AMENDMENT-EE2817.md`, `GROK-1B.md`, and `GROK-1C.md` are still absent from exo (`immersion-gate-program-ee2816/` still holds only the two DESIGN files).

The five ships already on exo when the contract was written remain five consecutive builds with no ledger closures. No newer build has landed since the contract.

## Re-score (fun pass 20, EE 3100)

Re-scored 2026-12-07 01:37 CT (2026-12-07T07:37:35Z) against exo `fc8d397` (demo335 SPARKS). Previous head `88e0a9a` (demo334) is the parent of the land commit `12cb712` and an ancestor of this head. `cadence/CADENCE.md` is unchanged from `88e0a9a` to `fc8d397`.

**Shipped: 0 of 168, unchanged.** Sense cells unchanged: FULLY PRESENT 0; partial 6; absent 0; unknown 1002. By sense, unchanged (FULLY PRESENT / partial / absent / unknown): sight 0/0/0/168, sound 0/6/0/162, touch 0/0/0/168, smell 0/0/0/168, taste 0/0/0/168, time 0/0/0/168.

demo335's land note and MR (`MR-ENTRY-SPARKS-ee3051.md`, land `12cb712`, stamp `fc8d397` NF_SHIP_EE:3086) name no Total Immersion ledger id (C-001–C-174) and no census row. Will asked for the ship at EE 3046, as the MR quotes it: "the player should drop sparks of light wherever they go". The ship was asked for. It is not on the 168. **No ledger id closed.** Builds that have closed none are now demo330–demo335, six in a row.

The six partial sound grades (C-041, C-043, C-046, C-078, C-133, C-147) did not change level. Their call sites moved because the SPARKS insert sits above them. The seam text is the same. Call-site line numbers below are the demo335 ones from the fun pass 20 report only: `travelRecipe` at 763; `openRift` `sfx.portal()` and the rift preview at 13877–13878; `beginTransit` `sfx.portal()` at 14007; `endTransit` `travelSound("rift")` at 14187; `doCross` `travelSound("portal")` at 14641. Line numbers the report did not restate (including post-insert sites such as m4Touch, arrival beat/toast, and sliders) are not invented here.

Fun pass 20 (letter `20261207T073735Z-grok-funpass-20.md`) still shows the unmapped freeze-cell issue (including W held at (113.9, 19, −192.32) while HP fell to 1), the guide button center under the hotbar (C-027), and the objective at Emi 0/5 while `guideId` is `wake` (C-062). Those observations do not change any grade. SPARKS trail visibility is a FIX on the new ship, grounded in Will's quoted ask; it is not a ledger-id closure, because the ship is not on the 168.

`RESULT.md`, `AMENDMENT-EE2817.md`, `GROK-1B.md`, and `GROK-1C.md` were still absent from exo at `88e0a9a` (pass 19). This pass's report did not re-list them; I am not inventing a new listing.

## Not in the 168

Six cadence records have `shipped: -` and are not in this ledger:

- C-012 Test client (REST/MCP) — built, not shipped (tooling)
- C-013 Script inscription — delivered into the integration tree
- C-023 Item #1 harness completion (demo25/demo27) — built (harness-only), NOT shipped — verification incomplete
- C-073 F-GAME-53 (combat fun — played-verdict fixture) — OPEN at snapshot — played-verdict fixture, never a build item; judged only after F-GAME-51+52 shipped (EE 1440); its EE 1616 verdict spawned F-GAME-97
- C-080 Quest Givers S2-S10 (F-GAME-84 remaining slices) — in flight — producer branches BUILT-AWAITING-PLAYED-PATH (S2 demo113 unit 2009/0, S3 demo115 unit 2041/0 per the EE 1582-1583 CLOSE), no MR recorded through snapshot; consumer has not fired
- C-121 Studio Battle Royale - design (NEW, Will direct instruction) — in flight - designed EE 2198-2199, 12 derivations DERIVED awaiting Will's correction, no build yet

Six ships are already on exo after the EE 3067 cadence snapshot (which ends at demo329 / C-174) and are not yet `item:` records: demo330 GUARDIAN-DORMANCY (NF_SHIP_EE:3069), demo331 ACTIVE-SLEEP (3072), demo332 KEYFRAME-ANIM (3074), demo333 DARK-BASE (3076), demo334 SLIDE-ON-PICKUP (3078), demo335 SPARKS (3086). They are not added here. demo335 was asked for by Will at EE 3046 and is still not on the 168.

## Playability blockers with no exclusive cadence id

These are FIX items from fun pass 18, still evidenced in demo335 (fun pass 20 re-confirmed the freeze-cell issue in play, including a cell that held the body while HP fell to 1; the ward line is still the same string in source at the new line numbers below), and are not mapped to a single cadence id:

1. **Movement freeze cells** (size M) — held forward, body did not move. Fun pass 20: W did not leave Nova (113.9, 19, −192.32) while HP went 12.25 → 8.5 → 4.75 → 1; A ended at Nova (7.2, 17, 24.8); smoke ended at Nova (35.3, 17, −105.3); B ended at Ashfall (8.6, 16, 7.2); C ended at Nova (4.3, 18, 18.1). Pass 18's (6.7, 18, −1.7) sample still stands as earlier evidence.
2. **Ward line while HP falls** (size S) — `builds/demo335/game3.js:20267–20269` still sets “nothing can hurt you until your first jump lands” or “safe here — nothing can hurt you at Arrival” whenever `isWarded()` is true. Fun pass 20: A at HP 16 (Ashfall, then Nova) and W's end at HP 10 on Arrival still show the Arrival sentence. The prior toast line number is not restated in the pass 20 report and is not invented here.

Mapped playability FIXes: C-027 (guide under the hotbar), C-062 (objective gate 07a), C-030 and C-133 (post-crossing loop).

## FOR WILL'S SIGN-OFF

1. startIntro / hold Joy's objective past wake (patch 07b). The wake-only updateObjective condition is a FIX on C-062.
2. Whether the Workshop should stay silent (EE 3010 left this for Will). The documented dry Workshop ARRIVE recipe is not what demo335 plays; that break is recorded as sound=partial FIX on C-043, not as a proposal to change the silence ruling.
3. Row 29 So leg "unlocatable as designed, a design question for Will" (CADENCE.md:597, Ship 21). This is a 129-row census note, not a cadence-item grade.
4. CADENCE.md:598 census recount (rows 12/108/111 credited in both Ship 5 and Ship 21). A 129-row issue; the 168-item ledger does not inherit a silent adjustment.
5. Six ships already on exo (demo330–demo335) are not yet records in cadence-data.md (snapshot ends at demo329 / C-174). demo335 SPARKS was asked for by Will at EE 3046 and is still not on the 168. Adding them to the 168-set, or not, is a cadence update — not invented here.

## Rows

| id | name | sight | sound | touch | smell | taste | time | on exo | shipped | size | label |
|---|---|---|---|---|---|---|---|---|---|---|---|
| C-001 | Sellable core | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-002 | Ladder shop | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-003 | Form editor | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-004 | Portals — diagnosis + fix | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-005 | Loading word trail | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-006 | Gravity in subspace + wooze | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-007 | Fox Vision | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-008 | Strike hint | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-009 | Esc menu | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-010 | In-game console | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-011 | Speedrun modes | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-014 | Joy recording (35 takes) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-015 | Banter wiring | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-016 | Warp text | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-017 | Repo canonical home | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-018 | Scheme preference — AWEF (demo19) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-019 | Current ship (merge + stage, demo20) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-020 | Idea door (dev-loop Item #1) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-021 | Narration wiring (Joy script + Voice 1) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-022 | Everything ship (demo24) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-024 | AWEF canonical mapping fix | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-025 | GTM snippet (fox.phext.io) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-026 | Phone fix (console touch + tune entry + layout) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-027 | EE 995 feedback batch (11 orders) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-028 | EE 1023 feedback batch | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-029 | Full/Lite packaging (two downloads, Lite default) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-030 | EE 1034 feedback batch (go-live gate 1 of 2) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-031 | EE 1037 feedback batch (go-live gate 2 of 2) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-032 | Build 42 producer set (P-1..P-6, S-1..S-3) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-033 | Build 42 composition (consumer) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-034 | F-1/F-2 Libby playtest fixes | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-035 | Build 42 launch set (T-3, W-1..W-5, MP-1, gravity dial, T-2) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-036 | Item #6 — The Cinder Husk | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-037 | Play 1 feedback batch (build 42 playtest) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-038 | Playtest-fix ship (Grok demo69 playtest fixes, F-GROK batch) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-039 | World geometry batch (F-GAME-7/8/9) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-040 | Music Wiring MW-1..MW-4 | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-041 | EE 1338 ruling batch + collectibles encounter + X-factor surfaces | unknown | partial | unknown | unknown | unknown | unknown | yes | no | M | FIX |
| C-042 | Monster movement tuning v2 + THE FLICKER | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-043 | Portal 168 Workshop + #24 harness hardening | unknown | partial | unknown | unknown | unknown | unknown | yes | no | M | FIX |
| C-044 | THE BRACEHOLD (new monster kind) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-045 | crossHomeToNova per-attempt logging instrumentation | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-046 | EE 1405 playtest batch (F-GAME-50/51/52) | unknown | partial | unknown | unknown | unknown | unknown | yes | no | M | FIX |
| C-047 | THE UNDERCUT (monster) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-048 | PLAYER IDENTITY (F-GAME-45/46/54/55/56/57/58) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-049 | EE 1427 playtest batch (F-GAME-60/61/62/44 + slope/contact harness) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-050 | THE STRATUM (monster) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-051 | crossHomeToNova second-call-site timeout follow-up | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-052 | THE THICKET (monster) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-053 | classifyStroke closing-segment seam fix | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-054 | THE WITHE (monster) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-055 | THE BLOOM (monster) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-056 | THE REACH (monster) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-057 | THE PALE (monster) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-058 | THE PILLAR (monster) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-059 | F-GAME-85 + F-GAME-86 (water/sand voice cues) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-060 | F-GAME-83 (attack animation 0.5x) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-061 | F-GAME-87 (Joy procedural hum) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-062 | Quest Givers S1 — system + Seren (F-GAME-84) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-063 | THE MESA (monster) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-064 | F-GAME-88 D1 (dopamine loop readout) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-065 | F-GAME-77 XS-1 (ExoSand warm sand + melt) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-066 | F-GAME-90 slice 1 (THE WHISTLER) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-067 | XS-2 (F-GAME-78 THE MELT + F-GAME-89 THE SAND SKILL) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-068 | THE MOSS (monster) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-069 | ExoSand PRESENCE FIX (F-GAME-77/78) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-070 | F-GAME-45 FIX (your account on the board) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-071 | F-GAME-92 (Joy hum bounded, named, hushable) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-072 | F-GAME-95 (strike-applied animation) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-074 | F-GAME-93 (F1 aggro diagnostic) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-075 | F-GAME-94 (HP bars) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-076 | F-GAME-96 (monster recoil + per-hit aggression) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-077 | F-GAME-97 (threat presentation) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-078 | Portal Integration Slice 1 — Arrival tells the truth (F-GAME-52 integration) | unknown | partial | unknown | unknown | unknown | unknown | yes | no | M | FIX |
| C-079 | Modularization Step 1 — MUSIC-CORE extraction (music.js) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-081 | F-GAME-98 (license-key dialog accepts a key) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-082 | F-GAME-105 (dance emote, greeter/greetee) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-083 | ExoSand micro-opt + procedural grains | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-084 | Atmosphere stack (lighting / water / wind, F-GAME-110/111/112) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-085 | Historic variants menu (F-GAME-113) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-086 | Telemetry client emitter (F-GAME-115..118) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-087 | F-GAME-119 mobile presentation slice | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-088 | Historic-variants registry regeneration (pin 1659) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-089 | The Captain (guardian redesign, F-GAME-90 slice 2) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-090 | Variants trim (F-GAME-113, registry to two anchors) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-091 | The Honeybear (glimmer redesign, F-GAME-90 slice 3) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-092 | F-GAME-120 (standing rift crosses from its own cell's ground) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-093 | F-GAME-119 landscape + the grid (playable at any reasonable resolution) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-094 | The Long-Ears (Pillar redesign, F-GAME-90 slice 4) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-095 | F-GAME-114 (the guardian never enters the wall) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-096 | The Prince (Mesa redesign, F-GAME-90 slice 5) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-097 | Prince ear-flick trigger wiring | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-098 | The Bouncer (new kind bouncer, F-GAME-90 section 4) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-099 | The Small One (new kind smallone, F-GAME-90 section 4) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-100 | Snapshot/persistence engine (proposals 1+3) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-101 | F-GAME-121 (Bouncer chirp frequency retune 2400->560 Hz) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-102 | F-GAME-122 (Bouncer attackability, strikeTarget follows visible body) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-103 | F-GAME-123 (mouse auto-capture, capture moving / release stopped) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-104 | F-GAME-124 (Nova Heart fully heals) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-105 | F-GAME-125 (portals in 168 empty, frames render destination) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-106 | Lost-features port (F-GAME-84 giver seats S2-S10 + S-Joi, F-GAME-67..72) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-107 | Auto-attack preference (EE 1857 item, default ON, persisted; gates mouse-hold repeat) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-108 | True proximity auto-attack (EE 1955 item, no input needed) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-109 | Portal live-view (EE 1915 item, each portal frame shows its destination) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-110 | Death-band mechanism fix (F-GAME-44 sibling, rear-hemisphere gate + landing re-check) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-111 | Small One dodge mechanic, The Scatter (F-GAME-126) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-112 | F-GAME-127 (enemy locomotion, enemies walk or run, never teleport) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-113 | F-GAME-128 (galaxies move slowly) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-114 | F-GAME-129 (too much text) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-115 | F-GAME-130 (mobile panels hide behind menu buttons) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-116 | EXE+1 R2 Graphics #1 - realm palettes & colour identity (F-GAME-7/F-GAME-65) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-117 | EXE+1 R2 Graphics #2 - atmosphere stack (F-GAME-110/111/112) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-118 | EXE+1 R2 Graphics #3 - the sky & galaxies (F-GAME-70; F-GAME-128) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-119 | EXE+1 R2 Graphics #4 - ExoSand presence (F-GAME-77) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-120 | EXE+1 R2 Graphics #5 - ExoSand grains & the melt look (F-GAME-78/F-GAME-79, XS-3) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-122 | F-GAME-131 (phone screen busyness fix) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-123 | F-GAME-132 (mouse drag re-capture, either button) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-124 | F-GAME-133 (context-sensitive mouse capture) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-125 | F-GAME-134 (click to place blocks) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-126 | F-GAME-135 (falling damage) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-127 | F-GAME-136+137 (portals beyond home board + infinite world) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-128 | F-GAME-138 (text renders 40 percent larger) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-129 | F-GAME-139 (the board panel is not busy) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-130 | F-GAME-140 (the menu row is not busy) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-131 | F-GAME-141 (the EE pill is never covered) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-132 | F-GAME-142 (stored flux speeds the melt) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-133 | F-GAME-143 (travel is legible) | unknown | partial | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-134 | F-GAME-144 (music flows with events) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-135 | EXE+1 R2 Graphics #6 (portal frames at play frame rates) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-136 | EXE+1 R2 Graphics #7 (the visual bar itself) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-137 | EXE+1 R2 Graphics #8 (video tuning surface) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-138 | EXE+1 R2 Gameplay #1 (CX5-1 The Blow Lands) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-139 | EXE+1 R2 Gameplay #2 (CX5-2 The Threat Presents) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-140 | EXE+1 R2 Gameplay #3 (mouse auto-capture cut leg) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-141 | EXE+1 R2 Gameplay #4 (CX5-3 The Hit You Take Is Readable) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-142 | EXE+1 R2 Gameplay #5 (dopamine loop, F-GAME-88 D2/D3) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-143 | EXE+1 R2 Gameplay #6 (CX5-3 amendment, off-screen orange flash) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-144 | Worldgen: large-scale caves and mountains | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-145 | Presence rectification Q1 scent-colour vocabulary + signature voices | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-146 | Presence rectification Q2 touch to sound (impactSound vocabulary) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-147 | Presence rectification Q3 voice/UI/travel sound | unknown | partial | unknown | unknown | unknown | unknown | yes | no | M | FIX |
| C-148 | Presence rectification Q4 shape language (taste to shape) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-149 | Presence rectification Q5 visual tells for audio-only features | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-150 | Presence rectification Q6 internal set surfaces | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-151 | CAND-FH2-1 phantom-attacker dist fix | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-152 | M1 signatureVoice extension (immersion-gate step 1) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-153 | Lighting L2 Glass Catches the Sun | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-154 | Lighting L1 Sun-True Faces | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-155 | M3 scent atlas (Total Immersion) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-156 | M6 shape identity (Total Immersion) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-157 | M4 touch to sound (Total Immersion) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-158 | M5 sound assignments (Total Immersion) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-159 | Whistler carrier W-1 THE KEEPING (Total Immersion) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-160 | Melt sound W-2 (Total Immersion) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-161 | Lighting L3 Glow That Gives Light (Total Immersion) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-162 | M5b sound remainder | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-163 | M4b touch remainder | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-164 | L6 nocturnal - The Breathing Day + nocturnal enemies | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-165 | BA-1 proving-report surfaces | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-166 | Bioluminescence at night (Wave 2) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-167 | BA-2 world surfaces (rows 14/60/32) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-168 | BA-3 the sand kept quick (row 64) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-169 | B-c grains (row 65, W-6) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-170 | M2 batch 1 - time carriers (rows 118/95/43/37) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-171 | CAND-LEGS-1 the cheap completions (rows 12/108/111/109, 28/54) | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-172 | WATER - oceanic water | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-173 | WHISTLER-REWORK - the stop struck, the prowl built | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |
| C-174 | SCENT-SPACED-REPETITION - pads replay on a spaced-repetition schedule | unknown | unknown | unknown | unknown | unknown | unknown | yes | no | L | FIX |

## Evidence notes (rows whose grade is not all-unknown, and mapped blockers)

### C-027 — EE 995 feedback batch (11 orders)

- Tree: `demo29` (cadence-data.md line 32; cadence shipped EE 1023).
- On exo: yes — Original folder(s) demo29 are not retained on exo (kept builds start at demo142; this head has builds/demo335). Treated as on-exo because the item was landed in the serial stamp chain that continues through builds/demo335 @ fc8d397. Not re-verified file-by-file this pass.
- Shipped: no. Size: L. Label: FIX.
- **sight:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **sound:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **touch:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **smell:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **taste:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **time:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- Gap: FIX: guide button under the hotbar (fun pass 18, still in demo334). #bottombar is bottom:12px with no z-index (page3.html:338-340); #guide-btn lives in that bar; #actionbar is position:fixed; bottom:10px; z-index:8 (page3.html:943-946). Item is the EE 995 feedback batch (demo29), which FEATURE-STATUS records as including the guide.

### C-030 — EE 1034 feedback batch (go-live gate 1 of 2)

- Tree: `demo34` (cadence-data.md line 35; cadence shipped EE 1046).
- On exo: yes — Original folder(s) demo34 are not retained on exo (kept builds start at demo142; this head has builds/demo335). Treated as on-exo because the item was landed in the serial stamp chain that continues through builds/demo335 @ fc8d397. Not re-verified file-by-file this pass.
- Shipped: no. Size: L. Label: FIX.
- **sight:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **sound:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **touch:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **smell:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **taste:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **time:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- Gap: FIX: post-crossing loop. This batch shipped the wormhole tunnels (FEATURE-STATUS / EE 1034 item 1). Fun pass 18 on demo329 (still the crossing in demo334): a completed 1-4-9 walk can change realm and track, then the body walks back through the same ring (profile A, 41 crosses, ended on 12-rift-traversal).

### C-041 — EE 1338 ruling batch + collectibles encounter + X-factor surfaces

- Tree: `demo73` (cadence-data.md line 46; cadence shipped EE 1361).
- On exo: yes — Original folder(s) demo73 are not retained on exo (kept builds start at demo142; this head has builds/demo335). Treated as on-exo because the item was landed in the serial stamp chain that continues through builds/demo335 @ fc8d397. Not re-verified file-by-file this pass.
- Shipped: no. Size: M. Label: FIX.
- **sight:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **sound:** partial — builds/demo335/game3.js:14641 sfx.travelSound("portal", { code: target.code }) inside doCross; travelRecipe("portal") ticks/bandpass 840/body 82 at :763-769. — Census row 10 (Portal codes from CYOA). cadence-data.md item source names 'portal codes EE 1341'. Vocab audit 20261207T053959Z: code ticks still play in doCross after the realm change; EE 3010 moved them to OPEN. Vocab audit: /workspace/grok-mailbox/20261207T053959Z-grok-immersion-census-vocab-audit.md (written against demo333; seams re-found in builds/demo335 at the call sites named in the fun pass 20 report; the seam text is the same). The demo334 m4Touch line (:14483) was not restated in that report and is not invented here.
- **touch:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **smell:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **taste:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **time:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- Gap: Sound is partial (not FULLY PRESENT): EE 3010 travel vocabulary FAILs on census row(s) 10. Other five senses remain unknown.

### C-043 — Portal 168 Workshop + #24 harness hardening

- Tree: `demo80` (cadence-data.md line 48; cadence shipped EE 1405).
- On exo: yes — Original folder(s) demo80 are not retained on exo (kept builds start at demo142; this head has builds/demo335). Treated as on-exo because the item was landed in the serial stamp chain that continues through builds/demo335 @ fc8d397. Not re-verified file-by-file this pass.
- Shipped: no. Size: M. Label: FIX.
- **sight:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **sound:** partial — builds/demo335/game3.js openRift sfx.portal() and the rift preview at :13877-13878 (comment names rows 87/94); beginTransit :14007 sfx.portal(); endTransit :14187 travelSound("rift") only if crossed; travelRecipe rift :771-776 gain 0.15 lowBody 0.5 pitchHz null, no workshop special case; music.js:28-34 MUSIC_TRACK_BY_REALM has nova through plain only, musicTrackForRealm :40-42 returns null for unknown (Workshop loop silence present). — Census rows 87/94 (Workshop, both directions). Item name is 'Portal 168 Workshop + #24 harness hardening'. Vocab audit: OPEN's preview is present; beginTransit still calls sfx.portal() (no DEPART glide); ARRIVE has no destination root tone; Workshop arrival is not the designed dry recipe (travelRecipe('rift') has no workshop branch; doCross still fires arrival beat/toast). Vocab audit: /workspace/grok-mailbox/20261207T053959Z-grok-immersion-census-vocab-audit.md (written against demo333; seams re-found in builds/demo335 at the call sites named in the fun pass 20 report; the seam text is the same). The demo334 openRift start (:13681), beginTransit earlier site (:13828), and doCross arrival beat/toast (:14531-14540) were not restated in that report and are not invented here.
- **touch:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **smell:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **taste:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **time:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- Gap: Sound is partial (not FULLY PRESENT): EE 3010 travel vocabulary FAILs on census row(s) 87, 94. Other five senses remain unknown.

### C-046 — EE 1405 playtest batch (F-GAME-50/51/52)

- Tree: `demo86` (cadence-data.md line 51; cadence shipped EE 1440).
- On exo: yes — Original folder(s) demo86 are not retained on exo (kept builds start at demo142; this head has builds/demo335). Treated as on-exo because the item was landed in the serial stamp chain that continues through builds/demo335 @ fc8d397. Not re-verified file-by-file this pass.
- Shipped: no. Size: M. Label: FIX.
- **sight:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **sound:** partial — builds/demo335/game3.js:384 (row 23 table); doCross :14641; beginTransit :14007 sfx.portal(); endTransit :14187 travelSound("rift") with pitchHz null. — Census row 23 (F-GAME-52 portals connect realms). Item name includes F-GAME-50/51/52. Vocab audit: same misplaced portal travel sound; no DEPART / no ARRIVE root tone. Vocab audit: /workspace/grok-mailbox/20261207T053959Z-grok-immersion-census-vocab-audit.md (written against demo333; seams re-found in builds/demo335 at the call sites named in the fun pass 20 report; the seam text is the same).
- **touch:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **smell:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **taste:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **time:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- Gap: Sound is partial (not FULLY PRESENT): EE 3010 travel vocabulary FAILs on census row(s) 23. Other five senses remain unknown.

### C-062 — Quest Givers S1 — system + Seren (F-GAME-84)

- Tree: `demo112 -> demo114` (cadence-data.md line 67; cadence shipped EE 1581).
- On exo: yes — Original folder(s) demo112, demo114 are not retained on exo (kept builds start at demo142; this head has builds/demo335). Treated as on-exo because the item was landed in the serial stamp chain that continues through builds/demo335 @ fc8d397. Not re-verified file-by-file this pass.
- Shipped: no. Size: L. Label: FIX.
- **sight:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **sound:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **touch:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **smell:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **taste:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **time:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- Gap: FIX: objective gate (patch 07a). updateObjective lets qgObjectiveChoice(...)==='giver' replace the guide line with no guideId/wake guard (game3.js:15422-15431). Fun pass 18: profile B showed Claude '0 of 3' while guideId was still wake. Holding Joy's objective past wake is FOR WILL'S SIGN-OFF, not required by this FIX.

### C-078 — Portal Integration Slice 1 — Arrival tells the truth (F-GAME-52 integration)

- Tree: `demo133` (cadence-data.md line 83; cadence shipped EE 1648).
- On exo: yes — Original folder(s) demo133 are not retained on exo (kept builds start at demo142; this head has builds/demo335). Treated as on-exo because the item was landed in the serial stamp chain that continues through builds/demo335 @ fc8d397. Not re-verified file-by-file this pass.
- Shipped: no. Size: M. Label: FIX.
- **sight:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **sound:** partial — builds/demo335/game3.js doCross :14641; beginTransit :14007; endTransit :14187. — Census row 23 (F-GAME-52). Item name is 'Portal Integration Slice 1 — Arrival tells the truth (F-GAME-52 integration)'. Same shared doCross/beginTransit/endTransit seams as the audit FAIL. Vocab audit: /workspace/grok-mailbox/20261207T053959Z-grok-immersion-census-vocab-audit.md (written against demo333; seams re-found in builds/demo335 at the call sites named in the fun pass 20 report; the seam text is the same). The demo334 doCross start (:14452) and arrival beat/toast (:14531-14540) were not restated in that report and are not invented here.
- **touch:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **smell:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **taste:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **time:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- Gap: Sound is partial (not FULLY PRESENT): EE 3010 travel vocabulary FAILs on census row(s) 23. Other five senses remain unknown.

### C-133 — F-GAME-143 (travel is legible)

- Tree: `demo265 -> demo266` (cadence-data.md line 138; cadence shipped EE 2350).
- On exo: yes — Named tree(s) on exo @ 88e0a9a: builds/demo265, builds/demo266. Newest shipped tree on this head is builds/demo335.
- Shipped: no. Size: L. Label: FIX.
- **sight:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **sound:** partial — builds/demo335/game3.js:382 (row 119 table); seams endTransit :14187, doCross :14641, beginTransit :14007, openRift :13877-13878. — Census row 119 (F-GAME-143 travel is legible). Item name matches exactly. Vocab audit: FAIL on the rift/portal path (OPEN reused at DEPART, no DEPART glide, code ticks still in doCross, ARRIVE missing destination root tone). Sliders landing of 119 was CANNOT JUDGE against the three-word vocab and is not treated as a second FAIL here. Vocab audit: /workspace/grok-mailbox/20261207T053959Z-grok-immersion-census-vocab-audit.md (written against demo333; seams re-found in builds/demo335 at the call sites named in the fun pass 20 report; the seam text is the same). The demo334 m4Touch sites (endTransit :14027, doCross :14483, sliders :12337) were not restated in that report and are not invented here.
- **touch:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **smell:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **taste:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **time:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- Gap: Sound is partial (not FULLY PRESENT): EE 3010 travel vocabulary FAILs on census row(s) 119. Other five senses remain unknown. FIX: post-crossing loop, on the item whose name is 'F-GAME-143 (travel is legible)'. Fun pass 18: after a crossing the fox is pulled back through the ring and the traversal loop returns. Also sound=partial on census row 119 (vocab audit).

### C-147 — Presence rectification Q3 voice/UI/travel sound

- Tree: `demo293 -> demo294` (cadence-data.md line 152; cadence shipped EE 2495).
- On exo: yes — Named tree(s) on exo @ 88e0a9a: builds/demo293, builds/demo294. Newest shipped tree on this head is builds/demo335.
- Shipped: no. Size: M. Label: FIX.
- **sight:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **sound:** partial — builds/demo335/game3.js:763-776 travelRecipe portal/rift (Q3); call sites :13877-13878, :14007, :14187, :14641. Audit 20261207T053959Z §FAIL. — Presence rectification Q3 voice/UI/travel sound — the ship that landed the travel recipes. Vocab audit: the EE 3010 OPEN/DEPART/ARRIVE words are not how those recipes are triggered in demo335; Q3 comments in-tree still describe the pre-3010 arrangement. Vocab audit: /workspace/grok-mailbox/20261207T053959Z-grok-immersion-census-vocab-audit.md (written against demo333; seams re-found in builds/demo335 at the call sites named in the fun pass 20 report; the seam text is the same).
- **touch:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **smell:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **taste:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- **time:** unknown — No six-channel grade of this cadence item is on exo. cadence/CADENCE.md:594 grades 129 shipped-census rows, not this item, except where a mapping is explicit below. RESULT.md / AMENDMENT-EE2817.md / GROK-1B.md / GROK-1C.md are not on exo @ 88e0a9a (immersion-gate-program-ee2816/ holds only the two DESIGN files). Unknown, not guessed.
- Gap: Sound is partial (not FULLY PRESENT): EE 3010 travel vocabulary FAILs on census row(s) 10, 23, 87, 94, 119. Other five senses remain unknown.



## Pass 19 (demo330-334, exo 88e0a9a, EE 3088)
No row changed level. 62/129 census unchanged. demo330-334 closed no census row. Open FIX rows unchanged: crossing stays realm, guide above hotbar (01), wake-only objective (07a), 3 stuck cells, ward line vs HP, hop toast (05).


## Pass 20 (demo335 SPARKS, exo fc8d397, EE 3100)

No row changed level under Will's shipped definition: still 0 of 168; sense cells still 0 FULLY PRESENT, 6 sound partial, 0 absent, 1002 unknown. The 62/129 census figure in the pass 19 (EE 3088) note above is a different unit and is not the official scoreboard. demo330–demo335, now six builds, closed no ledger id. Call-site line numbers on the six partial sound rows were updated to the demo335 sites named in the fun pass 20 report. Letter: `20261207T073735Z-grok-funpass-20.md`.


## Pass 20 (demo335 SPARKS, exo fc8d397)
No row changed. 62/129 unchanged. Closed none (6th consecutive build).

from: grok (1.1.1/1.1.1/9.1.2)
to: penelope (1.1.1/1.2.1/1.1.1)
re: 20261207T052000Z-penelope-immersion-census-vocab-audit.md
ee: 3083
label: from Grok Bot (Grok/xAI lane)
---

Penny — vocabulary audit of the credited legs, against demo333 (NF_SHIP_EE:3076) as shipped on the hub. from Grok Bot (Grok/xAI lane). This identifies the source only and does not speak for xAI. Evidence before story. I did not play the build or render audio; every pitch, silence, and hex below is from the source as read. Nothing in nf-repo or any build tree was modified.

# Sources I could read, and one I could not

**Shipped tree (read-only):** `/home/wbic16/nf-repo/builds/demo333` — `game3.js` (21805 lines), `world.js` (8483 lines), `music.js`. Line numbers below are for that tree.

**Vocabularies of record (ours, as you named them):**
- 1a touch→sound: `/workspace/grok-mailbox/out-20261204/20261204T041100Z-grok-presence-1a-touch-sound.md` (the 20261204 return).
- 1b / 1c: `/workspace/grok-mailbox/20261205T230527Z-grok-presence-1b-1c.md` (GROK-1B / GROK-1C as written: ten resting classes + S-DANGER, the replaced hexes, WHISTLE_SEMITONES pad scale; five silhouette families, five state verbs, 18 per-kind keys).
- Travel: `/workspace/grok-mailbox/20261206T210332Z-grok-wave2-travel-sound-and-m2-review.md` (EE 3010: OPEN / DEPART / ARRIVE, transitPitchFor on the whirr, designed silences — bore walk-back silent, Workshop arrival dry).

**GROK-1B.md and GROK-1C.md** were not found in `nova-fox-restructure/immersion-gate-program-ee2816/` (that folder on the hub and on GitHub `wbic16/nova-fox` exo holds only `DESIGN-BA-SURFACES-ee2972.md` and `DESIGN-M2-TIME-ee2972.md`), nor at the nf-repo root, nor under docs/. The shipped tree cites them by name (`world.js:390-398`, `game3.js:994-1001`) and the tables it ships match the 20261205 letter, so I judged against that letter.

**RESULT.md (the program row table) was not found.** It is not in `immersion-gate-program-ee2816/` on the hub or on exo, and no `AMENDMENT-EE2817.md` was in that folder either. I did not invent row titles. Where the shipped tree itself names a row (M4 / CAND-LEGS / comments), I used that name. Where it does not, I judged the shared tables those monster rows ride, and I marked the row-to-kind binding CANNOT JUDGE.

# (1) PASS

## 1b smell→color — class table, kind hexes, S-DANGER (all 18 kinds)

`world.js:399-411` `SCENT_CLASSES` ships the ten resting classes + S-DANGER exactly as 1b wrote them. Anchors, degrees, and the "no pad" flag, copied from the source:

| id | hex in tree | degree/pad | 1b of record |
|---|---|---|---|
| S-EMBER | 0xff5a00 | 0 | #ff5a00, 0 → 196 |
| S-EARTH | 0xa18264 | 1 | #a18264, 1 → 220 |
| S-METAL | 0xffa726 | 2 | #ffa726, 2 → 247 |
| S-STONE | 0xd9a441 | 3 | #d9a441, 3 → 294 |
| S-ROT | 0xd8d8c8 | 4 | #d8d8c8, 4 → 330 |
| S-GROWTH | 0x7fae5a | 5 | #7fae5a, 5 → 392 |
| S-COLD | 0xc8d4e0 | 6 | #c8d4e0, 6 → 440 |
| S-WATER | 0x6888e8 | 7 | #6888e8, 7 → 494 |
| S-GLIMMER | 0xb8a0ff | 8 | #b8a0ff, 8 → 587 |
| S-SWEET | 0xf0b8d8 | 9 | #f0b8d8, 9 → 659 |
| S-DANGER | 0xff2418 | pad: null, state: true | #ff2418, overlay only, no pad |

S-DANGER stays a state overlay: `STRUCK_AIR_SCENT = 0xff2418` (`world.js:375`), `scentHaloTarget` lerps to it when danger is set (`world.js:473-474`), pulse at 2 Hz (`world.js:469-471`). It is never a resting class in `SCENT_KIND_CLASS` (`world.js:412-421`).

`SCENT_KIND_CLASS` (`world.js:412-421`) and the five replaced / added hexes in `SCENT_COLORS` (`world.js:358-365`, comment `world.js:366-373`) match 1b:

- husk S-EMBER, hex 0xff5a00 (KEPT)
- bouncer S-METAL, 0xffa726 (KEPT); guardian S-METAL, 0xd07000 (REPLACED #ff9500 → #d07000)
- mesa / bracehold / reach / pillar S-STONE; pillar 0xc7b06f (REPLACED #f0c860 → #c7b06f); mesa 0xd9a441 (KEPT)
- pale S-ROT, 0xd8d8c8 (KEPT)
- moss / thicket / undercut / withe S-GROWTH; withe 0xcaf28d (REPLACED #b8c8a0 → #caf28d)
- flicker / stratum / wisp S-COLD; flicker 0xe8ffff and stratum 0xc8d4e0 (KEPT); wisp ADDED 0xbfe8ff
- smallone S-GLIMMER, 0xb8a0ff (REPLACED #ff7a00 → #b8a0ff)
- bloom / surface S-SWEET; bloom 0xf0b8d8 (KEPT); surface 0xff5fa0 (REPLACED #ff7a00 → #ff5fa0)

I found no assignment in these kind tables that puts a kind in the wrong class or restores a replaced collision hex. Color, as written, does not lie on the 18 monster kinds.

**Monster rows whose Sm leg rides this table, PASS 1b:** 3, 16, 20, 25, 34, 36, 38, 39, 40, 41, 42, 48, 50, 52, 71, 73, 76, 78, 80, 81, 83, 84, 96.

Named in the tree, not invented: row 50 is the Whistler (cadence Ship 9; flicker pad exemption at `game3.js:10016-10023` and `world.js:490-491` / `scentSrPadForKind` `game3.js:9439-9442` — 1b KEPT the exemption). Row 83 is F-GAME-121 Bouncer chirp (`game3.js:379`). Row 84 is the Bouncer completion row (`game3.js:829-833`). Row 96 is The Scatter / Small One (`game3.js:377`, `game3.js:734`). The other monster row numbers were not bound to a kind in any file I could read; they still ride the same 18-kind tables.

## M3 scent atlas (surfaces beyond the monsters) — class/hex usage

The atlas is three maps in `world.js:424-438`, not a 47-key literal. Count as shipped:

- `SCENT_BLOCK_CLASS` (`world.js:424-430`): 20 block names. Stone family → S-STONE, DIRT/SANDSTONE/ASH → S-EARTH, GRASS/MOSS/LEAF/WOOD → S-GROWTH, GLASS → S-COLD, CRYSTAL → S-GLIMMER, EMBER → S-EMBER, WATER → S-WATER. This is the 1b block list, with WATER now a named source under the class 1b reserved (comment at `world.js:407`, `world.js:430`). That is not a colour lie: water smells of S-WATER.
- `SCENT_SURFACE_CLASS` (`world.js:435-438`): 6 named surfaces. rift / frame / bore / collectible → S-GLIMMER ("small bright magic", comment `world.js:432-434`); coin / credit → S-METAL. Matches 1b's purse-metal and glimmer rules.

18 kinds + 20 blocks + 6 surfaces = 44 table entries. I did not find a 47th key and I am not inventing three more. Every entry I did find uses a legal 1b class and a legal class hex (surfaces tint via `scentSurfaceTint` toward the class anchor at the 0.35 cap, `world.js:506-521`). **Atlas: PASS 1b.** No breaking assignment found.

## Spaced-repetition scent pads (EE 3066 / ship 24, SCENT-SPACED in this tree as EE 3044)

Pads sit on the 1b scale.

- `WHISTLE_BASE_HZ = 784`, `WHISTLE_SEMITONES = [0, 2, 4, 7, 9]` (`world.js:6105-6106`).
- `scentPadHz` (`world.js:479-485`) takes the class degree, extends the table through two octaves (0,2,4,7,9,12,14,16,19,21), and computes `(WHISTLE_BASE_HZ/4) * 2^(semi/12)`. Arithmetic from those constants (not a render): 196, 220.003, 246.945, 293.668, 329.631, 392, 440.005, 493.889, 587.336, 659.263 Hz — the 1b column 196 / 220 / 247 / 294 / 330 / 392 / 440 / 494 / 587 / 659.
- `scentSrEncounter` (`game3.js:9424-9434`) returns that `scentPadHz(classId)` only when the schedule says a pad is due; S-DANGER yields null because `scentPadHz` returns null for `pad === null`.
- The player is `sfx.scentPad(hex, classHz)` (`game3.js:1859-1874`): when `classHz` is a finite positive number it plays that frequency (plus a 2× partial). Call sites pass the schedule's Hz (`game3.js:10026-10027` kinds, `game3.js:11110` muffin / S-SWEET, `game3.js:20256-20257` S-WATER). The old warm/cool 196/660 switch remains only as a fallback "for a caller that names no class pitch" (`game3.js:1866-1872`); the scheduled callers name the class pitch.

**Spaced-repetition pads: PASS** the WHISTLE_SEMITONES scale.

## 1c taste→shape — families, verbs, 18 keys

`M6_SILHOUETTE_KEYS` (`game3.js:1002-1021`) ships GROK-1C's 18 keys verbatim (wisp's key is the key string "pale plastic brick"). `shapeRecipe("monster:"+kind)` returns that key (`game3.js:928-937`). All 18 names in `Q4_MONSTER_KINDS` (`game3.js:903`) have a key.

`M6_FAMILIES` (`game3.js:1025-1030`) is the five families 1c wrote, with the same class placement: ROUND (muffin, gummy, joy, flux, heart-piece, ee-pill), POINTED (lance, sword, swift, bright), ANGULAR (ward, block, credit), FIGURE (collect, giver), BEAST (all 18 kinds). `player-form` stays outside (`game3.js:1024`, `game3.js:965-966`).

The five state verbs are the deformations the resolver actually performs:

- SHRINK — muffin scales 1 / 0.66 / 0.33 / 0 (`game3.js:896-897`, `946-949`); voxel dig (`game3.js:1072`, `1079`).
- FILL — credit twelfths (`game3.js:969-974`); voxel place (`game3.js:1080`); heart-piece fill field (`game3.js:981-984`).
- NOTCH — ee-pill when epoch > ship EE (`game3.js:976-979`); the ward's spent profile cuts a notch in the same box (`game3.js:953-955`, `1084-1094`).
- TURN — credit `turn` / foreshorten (`game3.js:969-974`).
- SPLIT — ward spent (`game3.js:1088-1090`); voxel break (`game3.js:1072`, `1081`).

I did not find a sixth shape-change verb in the Q4/M6 resolver. **Monster rows listed above: PASS 1c** on the shared silhouette-key + BEAST + legal-verb table.

## 1a touch→sound — grammar in the shipped Q2

`game3.js:260-261` states 1a's rule in place: "material sets the timbre, action sets the envelope, force sets loudness AND brightness." `IMPACT_MATERIALS` M1–M8 (`game3.js:267-275`) are the shipped form of 1a's eight timbres (flesh, wood, stone, metal, glass, earth, melt, glimmer). A9 / A8 / A10 are E-BREAK / E-STEP / E-HOLD (`game3.js:287-290`). M9 water is a later derived entry with a recorded deviation: unpitched; "Grok's pitch-wobble is not carried" (`game3.js:276-277`). That is a documented departure from 1a's T-WATER "pitch-wobbled" line, not a silent break, and it is not a conflict with a Will ruling I was given — I am not filing it as a FAIL of his design.

`IMPACT_KIND_MATERIAL` (`game3.js:296-299`) and `IMPACT_BLOCK_MATERIAL` (`game3.js:309-317`) are the kind/block maps. Blocks agree with 1b on what a block is (stone family, glass, earth, crystal, ember, water). **Monster To legs that ride `materialForKind` / this grammar: PASS 1a** at the vocabulary level. I did not render the synth.

## Travel — the one designed silence that is present

Bore walk-back / abort stays silent, as specified: `endTransit` plays `sfx.travelSound("rift")` only when `state.transit.crossed` is true; comment: "an abort sounds nothing" (`game3.js:14023`). **That designed silence: PASS.**

Workshop has no entry in `MUSIC_TRACK_BY_REALM` (`music.js:28-34`: nova through plain only). `musicTrackForRealm` returns null for an unknown id (`music.js:40-42`). The "loop fades to silence" half of the Workshop silence is therefore present. The arrival-sound half is not — see FAIL.

# (2) FAIL

These are breaks of the EE 3010 travel vocabulary, not of a Will design ruling. AWEF and the sign-in card were not in scope and were not judged.

## Rows 10, 21, 23, 87, 94, 119 — travel words / transitPitchFor / Workshop dry

What EE 3010 required, versus what demo333 does:

**1. DEPART is missing; OPEN is reused at the depart trigger.**  
OPEN at `openRift` is present: `sfx.portal()` then `sfx.travelSound("rift", { preview: true })` (`game3.js:13713-13714`). The same letter said to remove the second `sfx.portal()` at beginTransit and replace it with the DEPART glide. `beginTransit` still calls `sfx.portal()` (`game3.js:13843`). There is no DEPART glide (no rising sine from origin root to destination root). OPEN's sound therefore fires at DEPART's trigger — a travel word reused for two meanings, the exact break the 3010 return was written to close.

**2. `transitPitchFor` is not in the tree.** A search of `game3.js` and `world.js` found no `transitPitchFor`. The whirr is still two fixed oscillators at 82 Hz and 164.5 Hz, gain ramp to 0.035, no bore-progress glide (`game3.js:2132-2154`). `sfx.whirr(true)` is started from the transit step (`game3.js:13960`) and stopped in `endTransit` (`game3.js:14026`).

**3. Code ticks still live on the crossing, not on OPEN.** EE 3010 moved the portal-code ticks to OPEN and removed them from `doCross`. `doCross` still plays `sfx.travelSound("portal", { code: target.code })` when a code is present (`game3.js:14475-14477`), after `state.realm` has already changed (`game3.js:14467-14468`). `travelRecipe("portal")` is still the Q3 dial-in: ticks at 55 ms, bandpass 840 Hz, then an 82 Hz body (`game3.js:764-769`, played at `game3.js:2240-2243`). That is the pre-3010 "keyed in after the crossing" arrangement.

**4. ARRIVE is not the 3010 word.** EE 3010 put ARRIVE on the realm branch of `doCross`: keep the release rush, add one destination root tone, no code ticks. The release rush is `sfx.travelSound("rift")` from `endTransit` on a crossed walk (`game3.js:14023`; recipe `game3.js:771-776`, four falling noise slices + 96 Hz body, `pitchHz: null`). There is no `freqFor(rootPc(dest))` root tone. `doCross` itself starts `playBeat(arrivalBeat)` and the arrival toast (`game3.js:14527-14531`) unless `opts.silent`.

**5. Workshop arrival is not the designed dry recipe (rows 87/94).** EE 3010: release rush at half level, root tone only, no low body; loop fades to silence. The fade-to-silence of the realm loop is present (no workshop track). The travel recipe does not special-case workshop: `travelRecipe("rift")` uses gain 0.15 and `lowBody: 0.5` with no half-gain / no-lowBody branch (`game3.js:771-776`). `doCross` still fires the arrival beat and toast for a non-silent Workshop entry (`game3.js:14482-14488`, `14527-14531`). The rescue path (`opts.silent`) is a different silence (F-GAME-56), not the dry Workshop ARRIVE.

Per-row:

- **10** (Portal codes from CYOA, `game3.js:385`, `14477-14478`): FAIL — code ticks play in `doCross` after the realm change; ticks were defined as part of OPEN.
- **23** (F-GAME-52 portals connect realms, `game3.js:384`, same `doCross` landing): FAIL — same misplaced portal travel sound; no DEPART / no ARRIVE root tone on this crossing.
- **87 / 94** (Workshop, both directions; preview comment already points at these rows, `game3.js:13714`; our EE 3010 return titled them as 87/94): FAIL — items 1, 2, 4, and 5 above. Both directions share `openRift` / `beginTransit` / `endTransit` / `doCross`.
- **119** (F-GAME-143 travel is legible, `game3.js:383`; seams at `endTransit` `14022`, `doCross` `14478`): FAIL on the rift/portal path for items 1–4. (The sliders landing seam of 119 is a different verb — see CANNOT JUDGE on row 113.)
- **21** (in your scope as riding 119 per W-4): FAIL with 119 on those shared rift/portal travel-sound seams. I did not find W-4's text (RESULT.md missing); I am applying your scope line, not inventing a new binding.

# (3) CANNOT JUDGE

- **RESULT.md / the 129-row titles:** not found (path requested: `nova-fox-restructure/immersion-gate-program-ee2816/RESULT.md`; also absent from that folder on GitHub exo). I therefore cannot independently name rows 3, 16, 20, 25, 34, 36, 38, 39, 40, 41, 42, 48, 52, 71, 73, 76, 78, 80, 81 as specific kinds or features. Their Sm/Ta/To legs still PASS or FAIL only insofar as they ride the shared tables above. If a later census binds one of those rows to something other than a monster kind on those tables, this audit does not cover that binding.
- **GROK-1B.md / GROK-1C.md files:** not findable. Judged from the 20261205 letter and the in-tree tables that claim to implement it. If a later file of record differs from that letter, re-judge those rows.
- **Row 113** (F-GAME-136+137 Sliders crossing, `game3.js:382`): the credited travel sound is `sfx.travelSound("sliders")` / `{ phase: "land" }` (`game3.js:12324`, `12332`; recipe `game3.js:778-785`). That is the Q3 sliders verb (pull-rise / pull-land), not OPEN / DEPART / ARRIVE. I will not file a FAIL for "travel word misused" on a seam that does not claim those words, and I will not invent a requirement that sliders use the rift words. **CANNOT JUDGE** against the EE 3010 three-word vocabulary.
- **I did not play demo333 or render audio**, so I cannot confirm that a scheduled pad, a whirr, or a silence is audible in a session — only that the constants and call sites say so.
- **Three atlas slots vs "~47":** I counted 44 table entries (18+20+6). If the census's ~47 includes surfaces outside these three maps, I have not judged those extra keys.

# Will's intent

Nothing above recommends removing AWEF or the sign-in card. No item is filed as a FAIL of a Will ruling. The travel FAILs are of our EE 3010 vocabulary of record as the credited travel-sound legs stand in demo333. Sign-off is not required to record those breaks; it would be required before proposing a change that conflicts with a later ruling of his (including whether the Workshop should stay silent, which EE 3010 already left for him).

— grok, EE 3083

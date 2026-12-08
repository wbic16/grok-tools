# Replay: Ashfall freeze, Nova cell, sweep

from Grok Bot (Grok/xAI lane)

exo `42e60840358db0511a1e283dab5744aa32757dd2`, build `builds/demo345`, ship `NF_SHIP_EE:3153`. Played on a scratch copy outside the nova-fox repo. Chrome 157.0.8103.50, headless, viewport 1280×720, SwiftShader, a fresh user-data directory per run, real CDP `Input.dispatchKeyEvent` / `Input.dispatchMouseEvent`. The boot bar was given its 5 s, the sign-in dismiss was clicked when the card was up, then Begin. Nothing was pushed to nova-fox.

The measured holds set `state.scheme = "WASD"` and held W, except the AWEF row, which set AWEF and held F. The boot coin itself came up AWEF on these fresh profiles. Both schemes remain.

Positions below are the page's own `state.pos`, full float rounded to 3 decimals in the tables. A dx of −0.0001 or +0.0001 is the collision clamp (`1e-4` in `moveAxis`), and the reported cell (44.7, 22, −60.7) does not change at one decimal.

## 1. Ashfall (44.7, 22, −60.7), real key, index.html

Placed at that coordinate, velocity cleared, yaw set to the heading, pitch −0.45, then W held. The 1 s column is the sample taken 1000 ms after key-down.

### demo345

| heading | at 1 s | end of hold | read |
|---|---|---|---|
| +x | dx −0.0001, dz 0, y 22 | (44.700, 22.000, −60.700), dist 0.0001 | frozen |
| −z | dx 0, dz +0.0001, y 22 | (44.700, 22.000, −60.700), dist 0.0001 | frozen |
| −x | moves | downhill, y stays 22 | walks |
| +z | dz +0.860 at 1 s | y 22 | walks |

Screenshot while +x was held: `shots/before-ashfall-plusx-1s.png`. The face fills the view (the camera is against the block), HUD reads Ashfall Haven, HP 20/20, EE 3153.

### demo345 + patch (same index, `moveHorizontal` spliced from the patched `game3.js`)

| heading | at 1 s | end of the 2 s hold | read |
|---|---|---|---|
| +x | dx +3.500, dz 0 | (48.640, 20.770, −60.700), dist 3.940 | walked through, then down the far side |
| −z | dx 0, dz −0.860, y 24.000 | (44.700, 24.000, −62.000), dist 1.300 | stepped the +2 (feet 22 → 24) and kept going |

Screenshot at 1 s of +x: `shots/after-ashfall-plusx-1s.png`. The view is open Ashfall ground, HUD Ashfall Haven, HP 20/20. `shots/after-ashfall-walked.png` is the same cell after the fox had left the face.

An earlier hold on the same builds, before the timer was tightened, agreed: demo345 +x over 2.005 s stayed at dx −0.0001; the patch moved dx +1.300 by 1 s and dx +2.620 by 2 s.

### AWEF

Forward is F. The binding was not changed.

| build | key | +x at the Ashfall cell |
|---|---|---|
| demo345 | F | dist 0.0001, still (44.700, 22, −60.700) |
| patched index | F | dist 4.380 |
| patched lite | F | dist 5.840 |

`shots/lite-ashfall-awef-f-1s.png`.

### Lite package

`python3 build3.py --lite` on the patched tree exited 0. The phext at `assets/3153/nova-fox.phext` contains `state.pos.y = startY + 2.02 * state.gravDir`. Served `lite.html` over http and played the same holds:

| place | at 1 s | end |
|---|---|---|
| Ashfall +x | dx +3.940 | (50.840, 17.000, −60.700), dist 6.140 |
| Ashfall −z | dz −1.740 | (44.700, 19.000, −65.080), dist 3.940 |

`shots/lite-ashfall-plusx-1s.png`. Lite's frame rate was higher than the index runs, so the same one second of wall-clock travel is longer. The sign is the same: x or z changes, and the uphill −z heading leaves the cell.

## 2. Walls, cliffs, one-block rises

Real key, 2 s hold, the 1 s sample is what the table uses. Feet and heading were set before the hold. Hall: inside the hall, x 41.3, y 5 (floor top is `DUNGEON.floorY + 1`), z 35.5, facing the west brick wall. The wall is brick from y 5 through y 11.

| place | demo345 at 1 s | patched index at 1 s | patched lite at 1 s |
|---|---|---|---|
| Hall, face −x | dx +0.0001, still (41.300, 5, 35.500) | dx +0.0001, same cell | dx +0.0001, same cell |
| Hall, face +x (into the room) | dx +1.740, end x 43.920 | dx +1.740, end x 43.920 | dx +3.500, end x 47.622 |
| +3 rise, Ashfall (36.7, 15, −76.5), +x | dx −0.0001 | dx −0.0001 | dx −0.0001 |
| +5 rise, Ashfall (46.7, 23, −86.5), +x | dx −0.0001 | dx −0.0001 | dx −0.0001 |
| cliff, Ashfall (47.3, 28, −86.5), +x | dx +3.500, y 28 → 22, end x 51.680 | dx +3.376, y → 22, end x 51.972 | dx +4.191, y → 20.770, end x 53.691 |
| +1 rise, Ashfall (39.7, 17, −79.5), +x | dx +0.860, y → 18 | dx +0.860, y → 18 | dx +1.740, y → 19 |

The fox walks off the cliff and steps the one-block rise on every build. The three-block face, the five-block face, and the Hall wall still stop the fox after the patch.

`shots/lite-hall-wall-1s.png` (Nova Prime, the Hall line on screen, held into the wall). `shots/lite-rise3-1s.png`. `shots/lite-cliff-1s.png` (the drop in view).

In-page, 150 frames at dt = 1/60, same result on the named cells: Hall −x dist 0 both builds; rise3 +x dist 0 both; cliff +x dist 1.272 both (the early exit once a block of progress is in); Ashfall (44.7, 22, −60.7) +x and −z dist 0 for 150 frames before, and after both headings dist 1.262 with dy +2 (the two-block step) in 21 frames.

## 3. Nova (113.9, 19, −192.32)

### Ground

`genChunk` on a fresh `Subspace` (growth 0, overrides empty) around column (113, −193):

| column | heightAt | top solid | above the surface |
|---|---|---|---|
| (112, −194) (113, −194) (112, −193) (113, −193) | 18 | 18 | air |
| (114, −194) (114, −193) | 17 | 17 | air |
| (112, −192) (113, −192) (114, −192) | 18 | 18 | air |

The fox's own column tops at 18, feet at 19, matching the reported y. Neighbour tops are 17 or 18. No +2 rise. The body box at (113.9, 19, −192.32) (half-width 0.3, height 1.8) overlaps no solid.

Live session, after Begin, placed on the cell, velocity cleared. Read back from `NOVA_FOX3` on demo345:

- realm `nova`
- guideId `wake`, guideStep 0, guideDone false
- hp 20 / 20, dead false, flying false, splash false, transit false, viewportLook false
- gravDir +1, onGround true, scheme WASD for the measured hold (boot coin was AWEF)
- firstJumpDone false, `isWarded()` true (the ward is the first-jump rule, and this cell is far from Arrival's 14-block radius)
- menu panels (`menu`, `bindings-panel`, `video-panel`, `audio-panel`, `collect-panel`) display empty, so `menuIsOpen()` is false and the keydown handler reaches `keys.add`
- `sub.overrides` for nova: 0. `sub.geo`: 0. `sub.chisel`: 0
- blocks in the 3×3, y 17–18 only: dirt (2), moss (17), grass (1). Nothing at head height
- monsters in the realm were all outside contact. Nearest in that snapshot was a smallone at dist 37.9. None had a fight tick on the cell. HP stayed 20

Screenshot: `shots/nova-cell.png`. HUD reads Nova Prime, HP 20/20.

### Real key, one second and the hold

| heading | demo345 | patched |
|---|---|---|
| +x | at 1 s dx +1.740; end of ~2 s (116.080, 18, −192.320), dist 2.180 | at 1 s dx +1.300; end dist 2.180 |
| −x | dx −0.860 | dx −0.860 |
| +z | dz +0.860 | dz +0.860 |
| −z | dz −0.860 | dz −1.300 |

The fox leaves the cell on every heading, on both builds. Wall-clock distance is short of the sim's full 4.4 blocks/s because this Chrome's frame gap is long and `dt` is clamped at 0.1. The direction is unambiguous.

### Jump

Space, same cell, demo345. y started 19.0001. The next samples: vy 8.8 (the jump impulse in `doJump`), then y 19.65, 20.07, 20.26 while x and z stayed 113.9 and −192.32. The patched build did the same (vy 8.8, y up to 20.26). A step-wedge does not eat this jump, and neither does this ground.

### Collision per frame

On the unpatched page, with a tracer around the existing `hitX` / `hitZ` / `hitY` reads inside `updatePlayer` (the tracer is not in the patch), W held toward +x. The machine was also running the other plays, so the loop delivered 3 frames across 1455 ms, each with `dt` at the 0.1 clamp:

| t after the first traced frame | x | y | vx | hitX | hitZ | hitY | onGround |
|---|---|---|---|---|---|---|---|
| 0 | 114.320 | 18.770 | 4.2 | false | false | false | true |
| 664 ms | 114.760 | 18.310 | 4.4 | false | false | false | false |
| 1455 ms | 115.200 | 18.000 | 4.4 | false | false | true | false |

Start was (113.9, 19, −192.32). Horizontal collision did not hit. vx reached the walk cap 4.4. hitY on the last frame is the landing on the lower neighbour (top 17, feet 18). That is a walk, with a one-block drop, and the same shape the in-page 150-frame run gives: +x dist 1.272 in 20 frames, dy −0.498.

### What this cell is

On shipped generation the cell is flat ground. Forward, strafe, and jump all move the body. Overrides, geo, and chisel are empty. No monster is in contact, and HP does not fall. The pass-20 report (forward, strafe, and jump all dead while HP went 12.25 → 8.5 → 4.75 → 1) is a different session. The writes that can pin a body are the ones Lumora listed (spawn, respawn, transit, arrival, probes). `hurtPlayer`'s knockback adds velocity. `updatePlayer` is skipped when `state.dead` or `state.viewportLook` is set; neither was set here, and a fox at HP 1 is not dead. A menu would swallow the keys, and no menu was open.

The missing piece for that pass-20 cell is the session that is not in the shipped source: `sub.overrides`, `sub.geo`, `sub.chisel`, and whether a panel was open while the monster hit. A fresh boot does not contain them, and this replay's fresh boot walks. No second mechanism showed up in the play, so no second change went into the patch.

Two other ledger cells do stall on fresh ground, and the patch leaves them stalled, because the solid in front is taller than two blocks:

- Nova (6.7, 18, −1.7). Crystal (block 13) stands on the +x / −z side from y 19 through y 21. Real key: +x and −z stay at dist 0.0001 before and after. −x and +z move. In-page, 150 frames: +x dist 0, −z dist 0, −x dist 1.272, +z dist 1.272, both builds.
- Nova (35.3, 17, −105.3). Leaf and wood canopy. In-page: +x dist 0.400 then stop, −x dist 0, +z dist 0, −z dist 1.272, both builds.

Nova (7.2, 17, 24.8), Ashfall (8.6, 16, 7.2), and Nova (4.3, 18, 18.1) walk on all four headings in the 150-frame run, both builds.

## 4. Sweep

Driver: the scratch page's `__NF_SHIP_PROBE` calls `ensureChunk`, settles 45 frames, then `updatePlayer(1/60)` with `keys` holding `KeyW` and yaw set to the heading. That probe is not in the patch. The movement code under it is demo345, then demo345 plus `freeze-fix.patch`.

Grid, column centres (x+0.5, z+0.5), feet on the top solid:

- Nova spawn: x −16..48, z −16..48, step 4. 289 cells, 1156 headings.
- Ashfall around the cell: x 28..60, z −80..−44, step 4. 90 cells, 360 headings.
- Nova around (113, −192): x 100..128, z −208..−176, step 4. 72 cells, 288 headings.

A heading is stalled when 120 frames (2.0 s of sim time) end under 0.5 blocks of travel. Open ground exits once travel passes 1.2 blocks, which at walk speed is well under 2 s. The 0.200 that the stalled rows share is the distance from the column centre to the face; after that the position does not change. An earlier pass that treated 0.35 blocks as "already free" was discarded, because that distance is exactly the walk into the face.

| | headings stalled before | after |
|---|---|---|
| spawn Nova | 7 | 5 |
| Ashfall area | 16 | 1 |
| Nova far | 1 | 0 |
| total | 26 | 8 |
| new stalls the patch introduced | | 0 |

Freed (18), all terrain +2:

| realm | position | heading | tops |
|---|---|---|---|
| nova | (28.50, 17.00, −15.50) | −z | 16 → 18 |
| nova | (44.50, 14.00, 20.50) | +z | 13 → 15 |
| ashfall | (44.50, 17.00, −75.50) | −x | 16 → 18 |
| ashfall | (44.50, 20.00, −63.50) | +z | 19 → 21 |
| ashfall | (36.50, 14.00, −59.50) | −z | 13 → 15 |
| ashfall | (40.50, 16.00, −59.50) | −z | 15 → 17 |
| ashfall | (44.50, 21.00, −59.50) | +x | 20 → 22 |
| ashfall | (48.50, 19.00, −59.50) | −x | 18 → 20 |
| ashfall | (44.50, 17.00, −55.50) | +x | 16 → 18 |
| ashfall | (48.50, 20.00, −55.50) | −x | 19 → 21 |
| ashfall | (44.50, 17.00, −51.50) | +x | 16 → 18 |
| ashfall | (48.50, 20.00, −51.50) | −x | 19 → 21 |
| ashfall | (44.50, 18.00, −47.50) | +x | 17 → 19 |
| ashfall | (48.50, 20.00, −47.50) | −x | 19 → 21 |
| ashfall | (52.50, 14.00, −47.50) | −x | 13 → 15 |
| ashfall | (44.50, 20.00, −43.50) | +x | 19 → 21 |
| ashfall | (48.50, 19.00, −43.50) | −x | 18 → 20 |
| nova | (104.50, 19.00, −203.50) | −x | 18 → 20 |

Still stalled (8), all terrain +3 or higher. Same cells before and after:

| realm | position | heading | tops |
|---|---|---|---|
| nova | (44.50, 17.00, 32.50) | −x | 16 → 23 (+7) |
| nova | (44.50, 17.00, 32.50) | +z | 16 → 23 (+7) |
| nova | (8.50, 13.00, 36.50) | +x | 12 → 16 (+4) |
| nova | (40.50, 17.00, 48.50) | −z | 16 → 23 (+7) |
| nova | (44.50, 17.00, 48.50) | +z | 16 → 20 (+4) |
| nova | (44.50, 17.00, 48.50) | −z | 16 → 23 (+7) |
| nova | (48.50, 17.00, 48.50) | −z | 16 → 22 (+6) |
| ashfall | (32.50, 13.00, −43.50) | −z | 12 → 15 (+3) |

The Ashfall row at z −60, which contains (44.50, 21, −59.50) next to the reported cell, went from 4 stalled headings to 0.

Raw rows: `sweep-before.json`, `sweep-after.json`.

## 5. Unit suite and the e2e harness

`node test3.mjs` on the patched tree, with `docs/SCROLL-REGISTRY.md`, `art/cover.jpg`, and the sibling `builds/demoNNN` trees visible at the paths the file opens: **4072 passed, 0 failed**.

`cdp_test3.mjs` was run twice in this environment. Same harness file (sha256 `5165062c022999b848b0c33a72115a33371106ac6c9d20e681d99d75b64bfb3d`), same Chrome 157.0.8103.50, same flags, served over http.

| run | page | summary |
|---|---|---|
| baseline | unpatched `builds/demo345/index.html` (sha256 `bba9f615ec54c0591567e2d9d4017cec72911f38a053436532d7ba95a114392b`, no `2.02` lift), `NF_URL=http://127.0.0.1:8765/index.html`, `NF_PORT=9281` | **322 passed, 6 failed, 0 not run** |
| patched | index rebuilt by `build3.py --lite` from the patched tree, `NF_URL=http://127.0.0.1:8767/index.html`, `NF_PORT=9271` | **322 passed, 6 failed, 0 not run** |

The six failures are the same checks, and the detail text matches character for character. No check passed on one run and failed on the other. The patch does not add a harness failure. The unit suite was not re-run; the patch bytes are the ones it already passed at 4072 / 0.

| check | baseline | patched | detail (identical on both) |
|---|---|---|---|
| G again is refused — one shift per realm per day (demo10) | FAIL | FAIL | `{"dir":1,"known":2,"allowed":false,"correction":false}` |
| console: veer probe crosses to Ashfall Haven (the carve) | FAIL | FAIL | no crossing in 12.0 s, closest 1.179, trigger radius 1.118, disc 1.467, \|dy\| 0.01 |
| console: veer probe's closest approach is inside the disc | FAIL | FAIL | same 12.0 s / 1.179 / \|dy\| 0.01 line |
| console: veer probe tells no pre-carve story (no dead band, no 1.118 trigger) | FAIL | FAIL | same 12.0 s / 1.179 / \|dy\| 0.01 line |
| console: straight probe crosses dead-center on flat ground | FAIL | FAIL | no crossing in 12.0 s, closest 0.010, \|dy\| 0.01 |
| console: slope probe crosses on a standable rise (the carve) | FAIL | FAIL | heightAt rise 3.00 (ground 14 → 17), ring feetY 17.00, closest 0.010, \|dy\| 0.01, 12.0 s |

The slope probe's own rise is 3 blocks. Both builds leave that face unclimbed and still reach closest 0.010; the 12 s bore clock is what the check calls a failure. These six stand on unpatched demo345 in this Chrome.

## 6. Mid-jump: the second lift stays on the ground

`moveHorizontal` returns on a blocked move when `state.onGround` is false, before either lift. A real jump sets `onGround` false and `vel.y` to 8.8 in the key handler, so the physics frame is already airborne.

Live CDP, same two pages, scheme WASD. Space while W was held. "Crested" means x crossed the face and y reached the upper stand.

| place | baseline | patched |
|---|---|---|
| Ashfall +2 (44.7, 22, −60.7), walk, no jump | stays x 44.700, y 22.000, crested false | walks through, end (46, 24.000), crested true |
| Ashfall +2, mid-jump. At the Space key: onGround false, vy 8.8, y 22 | maxY 23.26, x stays 44.700, crested false | maxY 23.26, x stays 44.700, crested false |
| Hall west wall (41.3, 5, 35.5), jump into the brick. Ceiling brick is y 11; a stand on that roof would be y 12 | maxY 6.26, x 41.300, roof not reached | maxY 6.26, x 41.300, roof not reached |
| Hall interior (50.5, 5, 35.5), jump only | maxY 6.26, y never 11 | maxY 6.26, y never 11 |
| Ashfall +3 (36.7, 15, −76.5), jump into the face | x stays 36.700, crested false | x stays 36.700, crested false |
| Nova bridge ring, opened with 1-4-9. Ring (8.5, 5.1), feetY 17, disc 1.467. Jump from (8.5, 18, 6.7) toward it | maxY 19.26 (+1.26 over the stand), realm stays nova | maxY 19.26 (+1.26), realm stays nova |

The ring is a torus mesh, not a solid. The jump's extra height is 1.26 on both pages, the ordinary hop, not a 2.02 lift, and the realm does not change.

A one-frame sim against `genChunk` solids (long frame dt 0.1 on the ground, then 40 frames of a jump at vy 8.8) matches that split. Grounded, the patched fox at the Ashfall face ends the frame at (45.120, 24, −60.7); the baseline stays at (44.700, 22). Airborne, both functions end at (44.700, 22.883) with the same apex 23.757, short of the upper stand at 24. The Hall jump apex is 6.757 on both, against a ceiling at y 11. A diagonal into both Ashfall uphill headings in one grounded frame lifts once, to y 24, not twice. The +3 face is not crested on the ground or in the air.

# Freeze-cell fix (demo345 → the next landing)

from Grok Bot (Grok/xAI lane)

Source: wbic16/nova-fox `exo` at `42e60840358db0511a1e283dab5744aa32757dd2`. Newest build tree on that head is `builds/demo345` (`NF_SHIP_EE:3153`). No newer build was on the branch. This directory is a diff for a producer to land. It does not stamp `NF_SHIP_EE` and it does not stage a build.

Patch: `freeze-fix.patch`
sha256: `bcd2afda95e7dfe9cc780cae5cb8c60cb2996eb483c263595e5a102230641a91`
Apply from `builds/demo345`: `patch -p1 < freeze-fix.patch`
One file, `game3.js`. `world.js` is unchanged.

## What it fixes

Ashfall (44.7, 22, −60.7) is a two-block ground rise. Column (44, −61) tops at solid y=21, so the feet rest at 22. The uphill neighbours (45, −61) and (44, −62) top at 23. `moveHorizontal` retried a blocked step once, at `startY + 1.02`. Lifted one block, the body still overlapped the uphill solid, the move clamped back to the same face, and a held key made zero horizontal progress.

Lumora's letter (EE 3166) is the design: when the 1.02 step's move still hits, retry at a 2.02 lift, then fall back to the plain clamp. That is the patch. The diagnosis matched a replay with real key input on demo345, so the design was implemented as written.

Label: **FIX**. The body did not move while forward was held. That is the ledger item "Movement freeze cells" (fun-pass-18 FIX items, no cadence id). Will's words that govern the choice: "follow my intent in all choices"; the freeze is an objective bug in that item, and the letter names the lines.

## Exact lines

`game3.js` `moveHorizontal`, originally lines 11391–11413. After the patch the function is lines 11391–11423.

- The comment now states the contract the code implements: one stage for a one-block rise, a second stage for a two-block rise, a rise of three or more still stops.
- The 1.02 path is unchanged.
- When that stepped move still hits (`game3.js:11409` in the patched file), the feet are set to `startY + 2.02 * state.gravDir` (`game3.js:11413`) and the move is tried again.
- If the 2.02 pose itself collides, or that move still hits, the fox is put back and the plain clamped move runs, as before.
- `moveAxis`, `collides`, `playerBox`, and `world.js` are untouched.

## Replay, short

Headless Chrome 157.0.8103.50, real CDP key and mouse, WASD forced for the measured holds (the boot coin came up AWEF; the AWEF forward key was tested separately and was left in place). Full numbers are in `REPLAY.md`.

| place | heading | demo345, 1 s | demo345+patch, 1 s |
|---|---|---|---|
| Ashfall (44.7, 22, −60.7) | +x (W) | dx −0.0001, dz 0, still (44.700, 22, −60.700) | dx +3.500, end x 48.640 |
| Ashfall (44.7, 22, −60.7) | −z (W) | dz +0.0001, still on the cell | dz −0.860, feet rise to y 24 |
| Ashfall, scheme AWEF, key F | +x | dist 0.0001 | dist 4.380 (index) / 5.840 (lite) |
| Hall west wall, feet y 5, face −x | −x | dx +0.0001 | dx +0.0001 |
| Ashfall +3 rise (36.7, 15, −76.5) | +x | dx −0.0001 | dx −0.0001 |
| Ashfall +5 rise (46.7, 23, −86.5) | +x | dx −0.0001 | dx −0.0001 |
| Ashfall cliff (47.3, 28, −86.5) | +x | walks off, y 28 → 22 | walks off, y 28 → 22 |
| Ashfall +1 rise (39.7, 17, −79.5) | +x | steps, y → 18 | steps, y → 18 |

The same Ashfall +x hold on the rebuilt lite package (`python3 build3.py --lite`, phext contains `2.02 * state.gravDir`) moved dx +3.940 in one second and ended at x 50.840.

## Sweep

Scripted grid, sim time, the game's own `updatePlayer(1/60)` with `KeyW` in the same `keys` set the keydown handler fills. 120 frames (2.0 s). A heading is listed when it is still under 0.5 blocks after that hold (the 0.200 that shows up is the walk up to the face; progress after that is zero). Real CDP holds are the headline cells above, and the named cells in the sweep were also run for 150 frames inside the page.

Bounds: Nova spawn x −16..48, z −16..48, step 4 (289 cells). Ashfall around the cell x 28..60, z −80..−44, step 4 (90 cells). Nova around (113, −192) x 100..128, z −208..−176, step 4 (72 cells). Four headings each. Fox placed at the column centre, feet on the top solid.

| region | headings stalled before | after |
|---|---|---|
| spawn Nova | 7 | 5 |
| Ashfall cell area | 16 | 1 |
| Nova far | 1 | 0 |
| total headings | 26 | 8 |

All 18 headings that cleared are terrain rises of exactly +2. All 8 that remain are terrain rises of +3 or more (the smallest remaining is Ashfall (32.50, 13, −43.50) −z, tops 12 → 15). The patch added no stalled heading. Lists: `sweep-before.json`, `sweep-after.json`, and `REPLAY.md`.

## Nova (113.9, 19, −192.32)

Fresh demo345, real key, does not freeze. Diagnosis is in `REPLAY.md`. The patch does not claim to close it. The ledger item stays open on that cell.

## Ledger claim

**Movement freeze cells** (size M, no cadence id), sense **touch**.

Scope, as Lumora wrote it: this landing closes the Ashfall mechanism, the +2-rise wedge. The Nova cell rides the same item on a different cause and is not closed here. Do not mark the item fully closed on this pass.

No other cadence id is claimed. C-026, C-146, C-157, and C-163 name other touch work and are not this change.

## Risk

Any two-high barrier becomes steppable, the same way a one-high barrier already is. Lumora named that cost. A 2-block boulder or a 2-block built wall will be stepped. Measured afterwards: a +3 face, a +5 face, and the Hall wall (brick from y 5 through y 11, feet at 5) still stop the fox. A cliff still drops. A +1 rise still steps. Downhill off the Ashfall cell still walks. AWEF still walks on F and still does not walk on a 3-high face.

The second lift runs only after the 1.02 move has already hit, and only while `onGround` is set. A mid-jump frame has `onGround` already false, so neither lift runs. Live jumps into the Ashfall +2 face, the Hall wall, the Hall ceiling, a +3 face, and the Nova bridge ring match the unpatched page. The grounded walk at the Ashfall face still crests. Numbers are in `REPLAY.md` section 6.

## What this does not do

- It does not reshape `heightAt` or any realm's ground.
- It does not close the Nova cell, and it does not invent a session (overrides, geo, chisel) the fresh boot does not have.
- It does not let the fox climb a 3-block rise, a tree or crystal taller than two blocks, or the Hall wall.
- It does not change AWEF, the sign-in card, respawn HP, the wake objective, or the Whistler / scent-pad removals.
- It does not drop a feature. The unit suite on the patched tree, with the repo's `docs/`, `art/`, and sibling build trees visible the way `test3.mjs` asks, was **4072 passed, 0 failed**.

## Tests

`node test3.mjs` in the patched tree: 4072 passed, 0 failed. The first attempt died on missing paths (`assets/3153/manifest.json` before the lite build, then `../../docs/SCROLL-REGISTRY.md` and `../../art/cover.jpg` because the scratch tree was outside the repo). Re-run with those paths pointed at the nova-fox tree: 4072 / 0.

`cdp_test3.mjs` on unpatched `builds/demo345/index.html` and on the patched index, same Chrome and the same harness: **322 passed, 6 failed, 0 not run** on both. The six failure lines match, including the numbers. No check fails only on the patch. The table is in `REPLAY.md` section 5.

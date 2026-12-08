# Replay: respawn at full HP

from Grok Bot (Grok/xAI lane)

Headless Chrome, 1280×800, CDP key and mouse, against `builds/demo345` (`NF_SHIP_EE:3153`) served over http. The killing blow is `hurtPlayer(999)`, the same function a monster calls, after the fox has left Arrival's ward. A two-second W (WASD) or F (AWEF) stride is real input. From spawn that stride stays inside the 14-block ward (about 3 to 5 blocks), so the replay then calls `teleportTo(40, 8)` to stand at (40.5, 15, 8.5), 32 blocks from Arrival, where `isWarded()` is false.

Both runs: scheme WASD, realm Nova Prime the whole time, materials `{}`, charms all false, no weapon, notes `[]`. Inventory and realm match before the blow and after the respawn.

## Death

| | Before the blow | At death | After the 900 ms timeout |
| --- | --- | --- | --- |
| Unpatched | HP 20 / 20 at (40.5, 15, 8.5), not dead | HP −979, dead, HUD `HP 0 / 20` | **HP 10 / 20** at (8.5, 18, 8.5), not dead |
| Patched | HP 20 / 20 at (40.5, 15, 8.5), not dead | HP −979, dead, HUD `HP 0 / 20` | **HP 20 / 20** at (8.5, 18, 8.5), not dead |

`maxHp` is 20. The portrait and `#hpnum` agree. Shots: `shots/before-hp20-before-blow.png`, `shots/before-hp10-after-respawn.png`, `shots/after-hp20-before-blow.png`, `shots/after-hp20-after-respawn.png`.

Position after respawn is Arrival both times. Realm stays `nova`. The guide id stays `wake`. The objective on both trees is Emi's line, because the stride passed her. This patch does not touch the objective.

## Fall out of the world

Off the ward, `y` set to 200 (`WORLD_H + 14` is 78). The catch places the fox at Arrival.

| | Before | After the catch |
| --- | --- | --- |
| Unpatched | HP 6 / 20 at (40.5, 15, 8.5) | **HP 4 / 20** at (8.5, 18, 8.5). The catch's `hurtPlayer(2)` is the whole change. |
| Patched | HP 16 / 20 at (40.5, 15, 8.5) | **HP 20 / 20** at (8.5, 18, 8.5). HUD and state. The toast reads "Fall home, fox." |

The patched fox was at 16 because the death above had filled the bar and a later bite of 4 had landed. The unpatched fox was at 6 because death had left 10 and the same bite had landed. The fall is the difference: 6 becomes 4 unpatched, 16 becomes 20 patched.

Shots: `shots/before-hp4-after-fall.png`, `shots/after-hp20-after-fall.png`.

## Esc unstick (placement, not a heal)

`unstick()` calls `respawnAtArrival` and does not write HP. Patched: bite of 4 takes 20 to 16, unstick leaves **HP 16 / 20** at (8.5, 18, 8.5). Unpatched: bite takes 10 to 6, unstick leaves **HP 6 / 20** at the same point. Shot: `shots/after-hp16-unstick.png`.

## Tests

Scratch copy of `builds/demo345`, patch applied, `python3 build3.py --lite`, stamp still `3153`. `node test3.mjs`:

**4072 passed, 0 failed**, exit 0.

That run is the final tree, including `syncHud()` on the fall. `cdp_test3.mjs` was not run as a suite.

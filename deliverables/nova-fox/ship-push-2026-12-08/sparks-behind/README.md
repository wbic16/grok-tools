# SPARKS trail at or behind the fox — FIX

from Grok Bot (Grok/xAI lane)

Will at EE 3364, relayed by Penelope: "Sparks trail at/behind the fox."

Will at EE 3046, as `MR-ENTRY-SPARKS-ee3051.md` quotes it: "the player should drop sparks of light wherever they go."

This reworks `deliverables/nova-fox/ship-push-2026-12-08/sparks-visible/` (grok-tools `2e9873e`). That patch put a 1.6-block lead in front of the fox so a first-person eye would see the fleck. EE 3364 rules that out. The flecks are drawn on the path the fox has already walked, at the fox or behind it, and high enough that third person shows them above the hotbar and the guide.

Patch: `sparks-behind.patch`
sha256: `9b0b446787403c6d624ccacd38d0e2c035d1af7d3a128e8ff70c3e2786e1307f`

Base: clean `builds/demo345/game3.js` from nova-fox `exo` `42e6084` (stamp `NF_SHIP_EE:3153`). Apply from that tree:

```
patch -p1 < sparks-behind.patch
python3 build3.py --lite
```

The same hunks also apply to `builds/demo355/game3.js` on current exo `b89cdba`. demo355's commit says harness only. Its SPARKS block is byte-identical to demo345. This deliverable is the demo345 patch, as asked. It does not stamp `NF_SHIP_EE`.

## What changed

`game3.js` SPARKS block only.

- `SPARK_BIRTH_Y` 0.15 → 2.05. The foot birth projected under the hotbar in third person (ndc y −0.75 to −1.9, bar top y 629). 2.05 is the fox's xz, above the head, so the third-person eye sees the fleck in the open view.
- `SPARK_RISE` 0.6 → 0.8. Sparks further behind the fox are closer to the third-person camera. The rise keeps that tail up, above the bar.
- `SPARK_SIZE` 0.22 world-units with attenuation → 26 pixels, attenuation off, plus a soft disc.
- `SPARK_SIDE` 0.45 blocks, alternating, perpendicular to the step. Same progress along the walk. A trail that lies on the look ray otherwise stacks on one pixel.
- No lead. The draw point is the emitter's foot point (where the fox was) plus the side. `SPARK_VIEW_LEAD` from `2e9873e` is gone.
- `depthTest: true`. Restored. See below.

Unchanged, and pinned: `SPARK_SPACING` 0.35, `SPARK_MIN_SPEED` 0.25, `SPARK_JUMP_BLOCKS` 3, `SPARK_MAX_PER_FRAME` 4, `SPARK_LIFE_MS` 900, `SPARK_LIFE_JITTER_MS` 150, `SPARK_MAX` 48, `SPARK_LIGHT_I` 0.5, `SPARK_PHASE_GAIN` `[0.7, 0.45, 0.8, 1.0]`, the day-no-light rule, the spare-capacity pool slot, the accent lift.

## Depth test

The `2e9873e` patch set `depthTest` false. The measured reason then was a fleck 1.6 blocks ahead of the eye, inside the block the fox was walking toward. The framebuffer at that projected pixel was `(0,4,4)`.

This rework does not lead. The flecks are in the air above the head, on the path already walked. With `depthTest: true`, GL `readPixels` on the live flecks was bright on every after shot (day and night, first person looking back, third person). The trail is visible with the depth test on, so it stays on.

## Producer branch

PR #19, `ee3051-sparks` @ `6e2c487`, title "ee3051-sparks — resurrected per Will's nova-fox rule." Its tree is `builds/demo334`. The SPARKS block (`// SPARKS-BEGIN` through `// SPARKS-RUNTIME-END`), the spark seams outside that block, and `sparks-pins.mjs` are byte-identical to demo335 and to demo345. The PR does not carry a different spark design. It is a resurrected tree (127 files, +320322 / −0).

## What it does not do

It does not change the emission rate, the lifetime band, or the L3 derate bound. It does not close a ledger id. SPARKS is still the off-ledger ship Will asked for at EE 3046. It does not push to nova-fox, open a PR there, or stamp.

## Tests

`node sparks-pins.mjs` on the patched file: PIN-SPARKS-1 through PIN-SPARKS-5, 5 passed, 0 failed.

`node test3.mjs` on that file, with sibling demo trees and repo `docs/` and `art/` visible: **4072 passed, 0 failed**, including those five pins.

`cdp_test3.mjs` was not run to completion. The replay is the focused CDP session in `REPLAY.md`.

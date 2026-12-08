# SPARKS replay — demo345 vs demo345 + patch

from Grok Bot (Grok/xAI lane)

Headless Chrome 157.0.8103.50, `--headless=new`, `--use-angle=swiftshader`, viewport 1280×720, device scale 1. Page: `http://127.0.0.1/lite.html` after `python3 build3.py --lite` on a scratch copy of `builds/demo345` (audio and media linked). Scheme pinned to WASD before boot (`localStorage nf.scheme`). Real CDP mouse on `#btn-auth-dismiss` when the card was up, then on `#splash-btn`. Real CDP `KeyW` held to walk. Yaw set to 0 so forward is −Z. Spawn Nova (8.5, 18.0001, 8.5).

Day and night were forced by replacing `epochEE` with a locked value (4000 + c) and calling `applyRealmPalette`, because the wall-clock epoch during the session was 3271–3273 and a single phase cannot show both. c = 1 is day. c = 3 is night. The natural boot phase on the last session was day (EE 3273, 3273 mod 4 = 1).

The scratch copy carried a read-only probe (`sparkProbe`) so the run could read `sparkRt` and project each point. That probe is not in `sparks-visible.patch`.

## Before (demo345, constants untouched)

Material on every sample: size 0.22, `sizeAttenuation` true, `depthTest` true, `depthWrite` false, blending additive (2), vertex colors, fog on. Hotbar `#actionbar` top 629, bottom 710.

Nova day, first person. Walked 2.2 blocks from (8.5, 18, 8.5) to (8.5, 18, 6.3), then a wall. `live` max 6. Last frame `live` 4, phase 1, gain 0.45, hex 1118481 (`0x111111`), lifted rgb `[1, 1, 1]`. View-space z of the four points: +0.10 to +1.15 (behind the eye). ndc y 1.41 to 17.80. `seen` 0. Screenshot: `before-nova-day-first.png`.

Ashfall night, third person. Walked 3.5 blocks. `live` max 9. Last frame `live` 9, phase 3, gain 1, lifted rgb `[1, 1, 0.325]`. ndc y −1.90 to −0.75. Screen y 629 to 1043. Four points were inside the NDC square and three of those were under the hotbar. The one that cleared it was at screen y 628.7. Screenshot: `before-ashfall-night-third.png` (fox in the canyon, no fleck trail).

Elven day, first person. Walked 3.84 blocks. `live` max 10. `seen` 0. View-space z positive. Lifted rgb `[1, 0.325, 0.325]`. Screenshot: `before-elven-day-first.png`.

A stopped fox: `live` 0 on the still sample.

## After (same walks, patch applied)

GL `readPixels` ran inside the probe, in the same turn, while KeyW was still down, after one extra `renderer.render`. That is the framebuffer number. The PNG is the composited page from CDP, taken after that read. CDP capture can stall long enough for a fox who has hit a wall to finish the 1050 ms fade, so the Nova stills are darker than the readback. The readback is the per-frame particle state.

| place | moved | phase | view | seen / live | a live fleck, rgba |
|---|---|---|---|---|---|
| Nova day, first | 2.2 | 1 | first | 2 / 4 | (113,114,115), (108,109,110) at (869,137) and (466,187) |
| Nova night, first | 2.2 | 3 | first | 2 / 4 | (161,163,163), (180,182,182) |
| Nova night, third | 2.2 | 3 | third | 4 / 4 | (252,255,255) |
| Ashfall day, first | 3.06 | 1 | first | 2 / 6 | (255,255,226) |
| Ashfall night, third | 3.5 | 3 | third | 8 / 8 | (255,255,168) yellow, the Ashfall lift |
| Elven day, first | 3.06 | 1 | first | 2 / 7 | (240,202,175), (255,221,193) warm |
| Logos night, first | 4.38 | 3 | first | 3 / 12 | (255,255,218), (247,255,204), (218,216,155) |
| Workshop day, third | 5.56 | 1 | third | 11 / 11 | the recent flecks are the bright end; the oldest are the fade |

`seen` means in front of the near plane, inside the NDC square, and outside the hotbar and the guide rect.

Screenshots:

- `after-elven-day-first.png` — Elven Path, day, first person. A warm fleck above the crosshair. HUD reads Elven Path.
- `after-ashfall-night-third.png` — Ashfall Haven, night, third person. Yellow flecks by the crosshair, above the guide.
- `after-logos-night-first.png` — Logos Prime, night, first person. Two flecks in the upper view.
- `after-nova-night-third.png` — Nova Prime, night, third person. Flecks at the crosshair.
- `after-nova-day-first.png` — Nova Prime, day, first person. The readback above is the particle state for this walk. The PNG is the page after capture, and Nova's forward walk hits a wall at z = 6.3, so the flecks can finish fading before the PNG is taken.

Still sample after the walks: `live` 0.

## Framerate

Same machine, same Chrome flags, KeyW held, 1.5 s warm, then two 3 s `requestAnimationFrame` samples. The before build is demo345 `game3.js` rebuilt with `build3.py --lite`. The after build is the ship file, same rebuild, probe not called during the sample. Absolute fps is swiftshader headless, single digits. The comparison is the pair.

| build | sample | frames | mean ms | fps | p50 ms | min ms | max ms |
|---|---|---|---|---|---|---|---|
| after | a | 18 | 160.18 | 6.24 | 166.7 | 33.4 | 316.6 |
| after | b | 19 | 161.39 | 6.20 | 150 | 16.7 | 366.6 |
| before | a | 18 | 161.11 | 6.21 | 133.4 | 50 | 433.3 |
| before | b | 18 | 172.22 | 5.81 | 150 | 16.6 | 400 |

After sits in the same band as before (6.20–6.24 against 5.81–6.21). The patch does not add a per-frame allocation. The disc texture is created once in `createSparkPoints`.

## Tests

`node test3.mjs` in the patched tree, sibling demo trees and repo `docs/` + `art/` linked so the suite can open them: **4072 passed, 0 failed**. PIN-SPARKS-1, PIN-SPARKS-2, PIN-SPARKS-3, PIN-SPARKS-4, PIN-SPARKS-5 each printed `ok`.

`cdp_test3.mjs` was not run to completion in this pass.

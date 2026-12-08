# SPARKS replay — trail at or behind the fox

from Grok Bot (Grok/xAI lane)

Headless Chrome 157.0.8103.50, `--headless=new`, `--use-angle=swiftshader`, 1280×720. Scratch `builds/demo345`, `python3 build3.py --lite`, `lite.html`. Scheme WASD. Real CDP click on the sign-in dismiss when it was up, then Begin. Real CDP `KeyW` held to walk. Yaw 0, so forward is −Z. Realm Ashfall, standing start (8.5, surface, 20.5), so the walk has open ground. Day is L6 c = 1 and night is c = 3, locked for the shot. First-person shots also hold F4 (look-back) for the walk, so the eye looks down the path the fox has just walked. Third person is the game's own camera, 4.2 behind the eye.

`along` is the spark's offset along the fox's forward. Negative is behind the fox. Zero is at the fox. Positive would be ahead. The scratch probe that computed it is not in the patch.

Hotbar `#actionbar` top was y 629. Guide `#guide` top was y 421.3.

## Before (demo345)

`depthTest` true, size 0.22, attenuation on. A stopped fox: `live` 0.

| shot | moved | live max | seen / live at the read | along min … max |
|---|---|---|---|---|
| day, first, look-back | 4.38 | 7 | 0 / 6 | −1.668 … −0.171 |
| day, third | 6.129 | 9 | 0 / 9 | −2.483 … −0.002 |
| night, first, look-back | 4.82 | 8 | 0 / 7 | −2.108 … −0.261 |
| night, third | 5.333 | 8 | 1 / 8 | −2.517 … −0.120 |

The points are already behind the fox. They are not in the open view. The one "seen" night-third point is the sliver at the hotbar edge, the same miss as fun passes 20–22. Screenshots: `before-ashfall-day-first.png`, `before-ashfall-day-third.png`, `before-ashfall-night-first.png`, `before-ashfall-night-third.png`.

## After (this patch, depth test on)

GL `readPixels` in the same turn as the probe, KeyW still down.

| shot | moved | live max | seen / live | along min … max | framebuffer |
|---|---|---|---|---|---|
| day, first, look-back | 5.26 | 7 | 2 / 6 | −1.668 … −0.171 | (224,246,189) at sy 41 |
| day, third | 5.579 | 8 | 8 / 8 | −2.710 … −0.261 | eight hits, sy 12 … 408 |
| night, first, look-back | 5.668 | 7 | 5 / 7 | −2.108 … −0.261 | five hits, sy 26 … 128, up to (198,212,151) |
| night, third | 5.041 | 7 | 6 / 6 | −1.672 … −0.178 | six hits, sy 270 … 412 |

Every `along` max is negative. The nearest fleck is 0.17 to 0.26 blocks behind the fox. None lead.

Third person puts the trail at sy about 220–412, above the guide (421) and the hotbar (629). First person looking back puts the same behind-trail in the upper view. A forward first-person eye still has that trail behind it. That is the ruling: the sparks are where the fox went, not where it is going.

`depthTest` was true on all four after reads, and the pixels above are the drawn flecks. The depth test stays on.

Screenshots: `after-ashfall-day-first.png`, `after-ashfall-day-third.png`, `after-ashfall-night-first.png`, `after-ashfall-night-third.png`.

Still sample after the walks: `live` 0.

## Tests

`node sparks-pins.mjs`: 5 passed, 0 failed (PIN-SPARKS-1..5).

`node test3.mjs`: **4072 passed, 0 failed**.

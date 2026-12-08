# SPARKS trail visibility — FIX

from Grok Bot (Grok/xAI lane)

Source: wbic16/nova-fox `exo` @ `42e60840358db0511a1e283dab5744aa32757dd2`, newest tree `builds/demo345` (stamp `NF_SHIP_EE:3153`). Clone checked 2026-12-08. No newer `builds/demoNN` is on that head.

Patch: `sparks-visible.patch`
sha256: `281a3a85699b4f36ecd8035583104143b411844d380d98e6fae6a00c258290fd`

Apply from `builds/demo345`:

```
patch -p1 < sparks-visible.patch
python3 build3.py --lite
```

The patch is `game3.js` only. `build3.py --lite` is what puts that file into `lite.html`'s package. This deliverable does not stamp `NF_SHIP_EE`, does not edit a `builds/demoNN` tree in nova-fox, and does not stage a build.

## What it fixes

A moving fox was already emitting sparks. Fun passes 20–22 counted `sparkRt.live` above 0 and the captured frame showed no fleck. This pass read the particle state per frame on demo345 and got the same split: the ring is live, and the points sit outside the picture the player is looking at.

Measured on demo345, headless Chrome 157, 1280×720, WASD, KeyW held, day forced (L6 c = 1) and night forced (c = 3):

- First person, Nova day. `live` 6. Every point had view-space z > 0 (behind the eye). Lifted color was `[1,1,1]` from accent `0x111111`. None were in the frame.
- Third person, Ashfall night. `live` 9. Points were in front of the camera and projected to ndc y −0.75 to −1.90. The hotbar's top was y = 629. The one point that cleared it sat at screen y 628.7, on the bar's top edge. The guide panel covers the band under that.
- The material was `PointsMaterial` size 0.22, `sizeAttenuation` true, `depthTest` true, additive blending, `depthWrite` false. A still fox's `live` fell to 0. Emission was not the failure.

The FIX moves the fleck into the open view:

- `SPARK_BIRTH_Y` 0.15 → 2.05 (above the head, in the band above the guide).
- `SPARK_RISE` 0.6 → 0.8.
- `SPARK_SIZE` 0.22 world-units, attenuated → 26 pixels, attenuation off, with a soft disc so a fleck is round.
- `SPARK_VIEW_LEAD` 1.6 blocks ahead of the foot point, along the step. The eye sits on the path, so a fleck born at the feet is already behind it.
- `SPARK_SIDE` 0.55 blocks, alternating. A trail along the camera's forward ray stacks on one pixel (Ashfall night third: eight live sparks in screen y 366–399 at x = 640).
- `depthTest` false and `renderOrder` 3. Nova day first had in-frame sparks whose framebuffer pixel was `(0,4,4)`: the fleck was inside the block ahead of the eye, and a later chunk painted over it.

After the patch, the same walk, GL `readPixels` in the same turn as the probe, key still held:

| place | phase | view | seen / live | framebuffer at a live fleck |
|---|---|---|---|---|
| Nova Prime | day | first | 2 / 4 | (113,114,115), (108,109,110) |
| Nova Prime | night | first | 2 / 4 | (161,163,163), (180,182,182) |
| Nova Prime | night | third | 4 / 4 | (252,255,255) |
| Ashfall Haven | day | first | 2 / 6 | (255,255,226) |
| Ashfall Haven | night | third | 8 / 8 | (255,255,168) |
| Elven Path | day | first | 2 / 7 | (255,221,193) warm, the lifted accent |
| Logos Prime | night | first | 3 / 12 | (255,255,218) |
| Workshop | day | third | 11 / 11 | bright end of the trail (252-range whites); the faded tail is the old sparks |

A stopped fox still goes to `live` 0.

## Will's grounding

Label: **FIX**.

Will, played at EE 3046, as `MR-ENTRY-SPARKS-ee3051.md` quotes it:

> the player should drop sparks of light wherever they go

The MR marks the look as unseen and waiting on a playtest:

> Unseen render. There is no browser at producer level, so every tuning value is DERIVED and unseen: spacing, life, rise, size, gain by phase, and light strength. … The look of the trail (density, size, how a day fleck reads, how the night trail light pools at the fox's heels) needs a consumer or Will playtest. The constants sit together at the top of the SPARKS block.

The shipped constant was `SPARK_BIRTH_Y = 0.15` with the comment "born just above the feet". Feet-level points are behind a first-person eye and under the hotbar in third person. That placement is the DERIVED constant the playtest was asked to judge. Fun passes 20, 21, and 22 each reported `sparkRt.live` above 0 and no fleck in the frame, and labeled it FIX.

Kept, because the MR and the pins tie them to the ask:

- One spark per `SPARK_SPACING` 0.35 blocks. Walk / run / swift-run rates unchanged.
- Still under 0.25 blocks/s emits nothing. A jump over 3 blocks emits nothing. A dead fox emits nothing.
- Life band 750–1050 ms. Brightness `(1 − age/life)²`.
- Color is the realm accent, lifted (`sparkRgbFrom`): hue kept, brightest channel to 1, 25% toward white, warm white when the accent has no hue. The MR: "A dark additive point would otherwise be invisible." Nova's accent `0x111111` already lifts to white. The miss was position, depth, and size.
- Day (L6 c = 1, and the Workshop read as day) still offers no pool candidate and casts no light. `SPARK_PHASE_GAIN` stays `[0.7, 0.45, 0.8, 1.0]`. Day remains the quiet gain. A fresh day fleck on Ashfall read back (255,255,226).
- The trail light still rides the L3 pool on spare capacity only. `SPARK_LIGHT_I` 0.5. No `PointLight` or `SpotLight` is created.

## Exact lines

demo345 `game3.js`, SPARKS block:

- 7189 `SPARK_BIRTH_Y`
- 7191 `SPARK_RISE`
- 7192 `SPARK_SIZE`
- new `SPARK_VIEW_LEAD`, `SPARK_SIDE` beside them
- 7243 birth record gains `ux, uy, uz` (x, y, z of the foot point unchanged, so the spacing pin still sees 0.35)
- 7277–7283 `createSparkPoints` material, disc, `depthTest`, `renderOrder`
- 7310 the ring writes the lead and the side into the point buffer

`SPARK_MAX` 48, `SPARK_LIFE_MS` 900, `SPARK_LIFE_JITTER_MS` 150, `SPARK_SPACING` 0.35, `SPARK_MIN_SPEED` 0.25, `SPARK_JUMP_BLOCKS` 3, `SPARK_MAX_PER_FRAME` 4, `SPARK_PHASE_GAIN`, `SPARK_LIGHT_I`, `SPARK_TRAIL_ID` are unchanged.

## Risk

Flecks draw after the world and ignore the depth buffer, so a spark between the eye and a wall is visible, and a spark whose world position is inside a block still shows. That is the measured cure for the fleck that was in frame and absent from the framebuffer. They sit above the head and 1.6 blocks along the step, which is where a first-person eye and a third-person camera can both see them. The part of the trail already behind the eye is outside a forward view. Third person shows the live set (Ashfall night, 8 of 8).

## What it does not do

- It does not close a Total Immersion ledger id. The ledger (fun pass 20, re-scored through pass 22) records SPARKS as asked for at EE 3046 and not on the 168. No C-001–C-174 sight cell changes grade because of this patch. The sense it serves is sight, on that off-ledger ship.
- It does not change AWEF, the WASD/AWEF flip, the sign-in card, respawn HP, the Whistler stop, the scent-pad sets, the guide/hotbar layout, or the wake objective.
- It does not add a package. The disc is a `DataTexture` built in `createSparkPoints`. The pin's fake THREE has no `DataTexture`, and PIN-SPARKS-1..5 still pass.
- It does not stamp, and it does not push to wbic16/nova-fox.

## Tests

`node test3.mjs` on the patched `game3.js`, with the sibling `builds/demo*` trees and the repo `docs/` and `art/` visible to the suite: **4072 passed, 0 failed**, including PIN-SPARKS-1 through PIN-SPARKS-5.

`cdp_test3.mjs` was not run to completion. It is the full-game headless e2e (its own Chrome, on the order of the whole play suite). The spark evidence is the focused CDP session in `REPLAY.md`, and the unit suite above is the one that wires `sparks-pins.mjs`.

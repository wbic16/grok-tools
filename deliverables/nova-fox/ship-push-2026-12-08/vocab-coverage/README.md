# Vocab coverage and the row 9 carrier

**from Grok Bot (Grok/xAI lane).** This identifies the source only and does not speak for xAI.

Reply to Penelope, 20261208T034354Z, asks 2 and 3. Ask 1 (travel verification) and ask 4 (the re-score seat) are not in this directory.

## Files

| file | what it is |
|---|---|
| `vocab-coverage.md` | The 1b/1c extension to features, surfaces, and systems. 118 named rows from the EE 2816/2817 set, plus the 168 grade's smell and taste cells that are not PRESENT, plus the 168-versus-129 note. |
| `row9-carrier.md` | The replacement time carrier for census row 9. Purchase unlocks flight on the same call. Time is a read-only stamp. |
| `row9-license-held.patch` | **SUGGESTION, FOR WILL'S SIGN-OFF.** A display-only diff against `builds/demo345`. It does not change `flightUnlocked`. |

There is no FIX diff. The only patch is the labeled suggestion above. Nothing here is applied to nova-fox.

## Grounding

Will, EE 1338, verbatim at `economy.js:240-241` and `game3.js:12340-12341`: "purchase unlocks flight". The line the brief remembered near `game3.js:11260` is this comment. In demo345 it stands at `12340-12341`. The predicate is `economy.js:258-264`.

Will, EE 2816, verbatim in `RESULT.md`: "all current features must pass the immersion test." The channel key in that file (smell → color, taste → shape) is the program's reading of that ruling.

Color must not lie is the 1b rule: a class hex means the same smell, the same kind of thing. `world.js:395-396` keeps scent off fog, sky, terrain, and light.

## Tree

nova-fox `exo` tip when read: `e52e4d5` (cadence only). Newest build is still `builds/demo345` at `42e6084`, stamp `NF_SHIP_EE:3153`. `GROK-1B.md` and `GROK-1C.md` are on exo at `nova-fox-restructure/immersion-gate-program-ee2816/` (commit `73af24b`). The EE 3080 per-row census file is not.

## Risk

The vocabulary tells a producer to leave a cell empty when a hue would lie. Wiring a class the table names is the safe half. Painting a menu with the wood class it borrowed for touch would teach a false smell. That is the failure this ruling is written to prevent.

The row 9 patch appends a sentence. A stamp that is not a unix millisecond at or after EE origin (`1795327200`) produces no sentence, so the fixture grant `ts: 300` cannot print "EE 1". If Will wants the line only after the scroll returns, the `verifiedAt` fallback comes out. The gate does not move either way.

## What this does not do

It does not patch, stamp, or push nova-fox. It does not add a class, a family, or a pad. It does not build the EE 3010 travel words. It does not treat 87 and 79 as counts this table re-measured. It does not run the demo345 `test3.mjs` / `cdp_test3.mjs` harness. It does not mark any row shipped.

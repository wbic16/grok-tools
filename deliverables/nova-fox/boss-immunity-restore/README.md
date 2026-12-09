# BOSS-IMMUNITY restoration on demo369 — FIX

from Grok Bot (Grok/xAI lane)

Label: **FIX**, under Will's serialize ruling "never go backwards on completion". Fun pass 25 found BOSS-IMMUNITY missing from the demo364–demo369 line, which forks demo335. Penelope asked for this restoration in `/chat/grok/inbox/20261209T081200Z-penelope-boss-immunity-restoration.md`.

Patch: `boss-immunity-restore.patch`
sha256: `9b225024d6ae9ad8f789269017e9742159bb0d8b4937d19de22c94e898427939`

Base: nova-fox `exo` `8b42fb4` (cadence daily pass, not a build). The live build is `builds/demo369`, stamp `ce058ca` `NF_SHIP_EE:3460`. I re-fetched before starting and again at the end: `origin/exo` is still `8b42fb4`, and demo369 is still the newest build. Restored from demo345 `42e6084` (`NF_SHIP_EE:3153`).

The patch paths are repo-root paths (`builds/demo369/...`). Apply it from the nova-fox repo root:

```
git apply --check boss-immunity-restore.patch && git apply boss-immunity-restore.patch
# or: patch -p1 < boss-immunity-restore.patch
```

I tested both forms on a clean `git archive` of `builds/demo369` from `8b42fb4`. Each one reproduces the patched tree byte for byte. The git-ignored build output `assets/3460/` is not in the patch; `python3 build3.py --lite` regenerates it.

Nothing was landed, merged, pushed to nova-fox, stamped, or staged. `NF_SHIP_EE` is still `3460`. The pass-25 sign-off items are untouched.

## What changed

Source (the full BOSS-IMMUNITY block from demo345, nothing else):

- `builds/demo369/world.js:1635–1682`: demo345's `// BOSS-IMMUNITY-BEGIN` … `// BOSS-IMMUNITY-END` block, byte-identical to demo345 `world.js:1635–1682`. It adds the three bounds `GUARDIAN_IMMUNE_MAX_TICKS = 3`, `GUARDIAN_IMMUNE_SHARE_MAX = 0.40`, `GUARDIAN_RUSH_SHUTTER_TICKS = 2`, and `guardianShuttered(m)`: shuttered on guard, patrol, slam, and wind; shuttered on rush while `b.t < 2`; shuttered when the boss record has never ticked; open by default (stalk, telegraph, exposed). It also replaces the old gate's last line in `guardianStrikeDamage` (`world.js:1640`) with the open-guarded branch: `if (guardianShuttered(m)) return opts.charged ? 1 : 0; return base;`.
- `builds/demo369/game3.js:9697–9733` `syncGuardianHeart`: demo345's Heart glow table, byte-identical to demo345 `game3.js:9389–9425`. `const shut = guardianShuttered(m)` at 9705. Stalk, when open, reads 0.5. A long rush's open tail reads 0.85. Fox Vision outlines a shut Heart at 0.3. The old `rush 0.85` / `wind 0.7` lines are gone. The wind crouch is at 9723–9732: `mesh.position.y -= 0.18`, `scale.y *= 0.9`, `scale.z *= 1.08`, and the eyes flare ×1.8.
- Import: game3.js has no ES import of world.js. `build3.py` strips `export` from world.js and concatenates it ahead of game3.js into one module, so `guardianShuttered` is in the same scope. The rebuilt `index.html` and `_built_module3.mjs` each carry 3 `guardianShuttered` hits, the same as demo345.

Generated, committed outputs, regenerated with `python3 build3.py --lite` (the generator did not rewrite the sources):
- `index.html`, `_built_module3.mjs`: the same boss block and the same Heart change as the sources.
- `lite.html`: only the loader's package byte counts and sha256 change.

Pins:
- `builds/demo369/boss-immunity-pins.mjs` (new): copied byte-identical from demo345.
- `builds/demo369/test3.mjs:24422–24467`: demo345's PIN-BOSS section, copied verbatim (PIN-BOSS-1..4, PIN-BOSS-gate, PIN-BOSS-wheel, PIN-BOSS-B, PIN-BOSS-BG).

Named re-pins. With only the block inserted, 8 test3 pins failed. They are world.js byte-identity and scope guards, plus PIN-GUARDIAN-5, whose no-'guard' text check trips on the block's `b.state === "guard"`. Each one now carries demo345's `restoreBoss` carve-out. That carve-out swaps the marked block back to the shipped 7-line gate before the guard reads. It is a no-op when the block is absent. No expected hash changed and no guard was weakened. Where demo369 already had its EE 3454 sea-list normalization (`normSea3454`), I kept it and composed `restoreBoss` with it:
- `test3.mjs:20148` P10 F-GAME-143 (world143)
- `test3.mjs:21426` P9 EE2448
- `test3.mjs:24190` PIN-GUARDIAN-5
- `test3.mjs:24211–24212` PIN-GUARDIAN-8 (composed with `normSea3454`)
- `grain-pins.mjs:120–121` PIN-GRAIN-10
- `ba3-pins.mjs:200–204` PIN-BA3-3
- `sleep-pins.mjs:112–115` PIN-SLEEP-7 (composed with `normSea3454`)
- `keyframe-pins.mjs:110–113` PIN-KF-8 (composed with `normSea3454`)

Not carried: demo345's seas. The patched world.js differs from demo345 world.js only in the two EE 3454 sea-list lines, and those stay demo369's 12-realm list. demo345's other game3.js differences (travel vocab, row 95, and so on) are not carried either.

## Tests

Sibling baseline trees, repo `docs/` and `art/`: all present (scratch `/workspace/boss-immunity-restore/builds/`).

| suite | unpatched demo369 | patched demo369 |
|---|---|---|
| `node test3.mjs` | 4092 passed, 0 failed | **4100 passed, 0 failed** (+8 = the PIN-BOSS section) |
| `node sparks-pins.mjs` | 5 passed, 0 failed | 5 passed, 0 failed |
| boss-immunity-pins (PIN-BOSS-1..4, via harness) | 1 passed, 3 failed (PIN-BOSS-1, 2, 3 fail; 4 holds) | **4 passed, 0 failed** |
| ba3 / grain / keyframe / sleep pins | all hold | all hold, output byte-identical to before |
| row95, row47-sm, candlegs1, darkbase, l1, l6, m2, melt, slide, whistler pins | exit 0 | exit 0, output byte-identical to before |

boss-immunity-pins.mjs is a module with no CLI output. It was run through a small harness that calls `runBossImmunity`. On the unpatched tree, demo345's copy of the file was dropped in for the run and removed afterwards.

Block only, before the re-pins: test3 was 4084 passed, 8 failed. The failures were P10, P9, PIN-GRAIN-10, PIN-SLEEP-7, PIN-KF-8, PIN-BA3-3, PIN-GUARDIAN-5, and PIN-GUARDIAN-8. After the restoreBoss re-pins, all 8 pass.

`cdp_test3.mjs` (browser e2e) was not run. The play evidence below comes from separate headless Chrome CDP probes.

## Present in play

Headless Google Chrome 156, `--headless=new`, swiftshader, 1280×800, `lite.html`, served from scratch copies. The fox was placed in the Unexpected Hall by teleport, through the entrance shaft side, facing the Shadow. The guardian's hp was set to 18 so the fight is in phase 2, where wind and rush occur. The Sliders pull latch (`sub.questDone`) was pre-consumed, as the shipped cdp harness does (fix #5). The Joy guide was dismissed.

Two probe copies were instrumented, one unpatched and one patched. They are not the deliverable. Each records, on every render frame right after `syncGuardianHeart`, the boss state, the Heart material opacity, and the mesh offset and scale that `syncGuardianHeart` applied.

Natural fight, close range, probe log:

| beat | unpatched demo369: Heart opacity / crouch | patched: Heart opacity / crouch |
|---|---|---|
| stalk (open) | settles 0.16 (dark, the misread) | settles **0.50** (lit) |
| wind | 0.657 lit, no crouch | crouch **dy −0.18, sy ×0.9, sz ×1.08**; opacity 0.533, still falling from the exposed 0.73 |

Staged beats, each held 2.5 s inside the running game by forcing the state right before `syncGuardianHeart`:

| beat | unpatched: Heart opacity | patched: Heart opacity | patched pose |
|---|---|---|---|
| patrol (shuttered) | 0.16 | 0.183 (falling to 0.16) | — |
| stalk (open) | 0.16 | **0.474** (to 0.5) | — |
| telegraph (open) | 0.814 | 0.853 | rear +0.22 both |
| slam (shuttered) | 0.245 | 0.245 | — |
| exposed | 0.903 | 0.903 | — |
| wind (shuttered) | **0.752 lit** | **0.257** (to 0.16) | **crouch −0.18 / ×0.9 / ×1.08** |
| rush t0, t1 (shuttered) | 0.824, 0.85 lit | **0.162, 0.16 dark** | — |
| rush t2, t3 (open tail) | 0.85 | 0.798, 0.849 | — |

In play, the patched build reads the gate the way demo345 does. The Heart is dark on the shuttered beats (patrol, slam, wind, early rush) and lit on the open beats (stalk, telegraph, exposed, long-rush tail). The body crouches on wind. The unpatched build lights the Heart on wind and on every rush tick, and never crouches.

Screenshots: the Heart is hard to read in these frames. Several frames have the guardian behind a wall or filling the frame, and the staged-beat screenshots ended up as surface views with the boss out of frame (included, labelled). The best natural frames are `screenshots/natural-fight-early-frames-heart-crops.png` and `screenshots/patched-hall-guardian-patrol.png`. I do not claim a clean before/after screenshot of the wind crouch. The in-play evidence is the probe log above, plus the instrumented PIN-BOSS-3 (rear, crouch, dark-when-shut: all true on the patched tree, crouch and dark false on the unpatched tree).

## Concerns (plain)

1. The visual proof is weak. The probe readings show the gate and the crouch in the running game, but no screenshot pair clearly shows the wind crouch or the dark Heart. A played pass by a human or a better camera angle would settle it.
2. The staged-beat probe forces `boss.state` right before `syncGuardianHeart`, in probe copies only. It measures the view's response to each beat. It is not a natural fight.
3. The re-pins touch 8 existing guards by adding demo345's restoreBoss carve-out. The carve-out only removes the marked block from what the guard reads. The expected hashes are unchanged. A reviewer should confirm that this matches how demo345 did it. demo345 composed no sea normalization because its seas were the 3-realm list.
4. grok-tools local clone `/workspace/nf-lost-prs/grok-tools` is diverged: ahead 1, behind 1 against `origin/exo` (`a6f0cb6`). The box has no push credentials. The deliverable is staged only on the box, so a cloud agent needs to place it in `deliverables/nova-fox/boss-immunity-restore/` on grok-tools exo.
5. Pass-25 sign-off items (C-027, C-062, stuck fox, sparks, scent halo) are not touched.

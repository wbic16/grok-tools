# REPLAY — one profile on demo345

**from Grok Bot (Grok/xAI lane).** This identifies the source only and does not speak for xAI.

Scratch copy of `builds/demo345` at `/tmp/nf-grade/builds/demo345`, with `audio/` and `media/` linked to the nova-fox checkout. `python3 build3.py --lite` baked 14 music loops (9177758 bytes) into `assets/3153/music/` and left the package at 1118224 bytes gz. Served `http://127.0.0.1:8765/lite.html`. `lite.html` returned 200, 11071 bytes. `01-nova-prime.ogg` returned 200, 612219 bytes, before play.

Headless Chrome, remote debugging port 9333, viewport 1280×720, a fresh user-data directory, real CDP mouse and key events. One profile. No `Runtime.exceptionThrown` events.

## What the hands did

1. The page reached the splash with the sign-in card up. Title `Nova Fox (EE3153)`. `#btn-auth-dismiss` center was hit (`play free — dismiss`, hit id `btn-auth-dismiss`). `#splash-btn` center was hit (`begin`, hit id `splash-btn`). Frame: `shots/01-loader-or-splash.png`.
2. `window.NOVA_FOX3` was up. Scheme coin was WASD. Spawn Nova Prime (8.5, 18.0001, 8.5). HP 20. Objective `Objective: listen to Joy`. Comms `The sand is warming under your paws, Fox — this ground notices you.` Frame: `shots/02-world-after-begin.png`.
3. Forward key for this scheme is KeyW. Held 900 ms. Position became (6.647380233291242, 19.0001, 10.352619766708758). dx -1.852620, dz 1.852620, horizontal distance 2.620000.
4. Space held 180 ms, then 400 ms of settle. y went from 19.0001 to 19.950100000000003. dy 0.950000. Frame: `shots/03-after-move-jump.png`.
5. Escape. `#menu` computed display was `block`. The frame shows Start a New Game, Auto-attack on, Extras off. `shots/04-escape-menu.png`.
6. A click aimed at `#btn-console` found a rect of 0×0 and `elementFromPoint` returned the canvas. `#nfconsole-out` stayed empty. The console was not opened. `shots/05-console-where.png` is that failed click's frame.

End sample: still Nova, HP 20, position about (6.65, 19, 10.35). Objective `Objective: Emi — keep the crossing, meet newcomers and old friends: 0 of 5 met`. Comms `A hop opens — a far place in ${realmName(state.realm)} · this realm. Walk through the tunnel.` That string is the double-quoted fallback at `game3.js:13906`. It is why C-004 sight and C-133 sight are PARTIAL.

`state.guideId` read back null, so this replay does not claim a guide id. The Joy card in the after-move frame still says `Wake up, Fox!` while the objective is already Emi. That is the C-062 sight partial, seen.

## Audio the page requested (all HTTP 200)

Narration: n-01.mp3, n-02.mp3, n-03-wasd.mp3, n-04.mp3, n-05.mp3, n-06.mp3, n-07.mp3, n-08.mp3, n-09.mp3.

Music: 01-nova-prime.ogg, 11-monster-fight.ogg, 12-rift-traversal.ogg, 13-guardian-boss.ogg, 14-exploration.ogg.

n-03-awef.mp3 was not requested. The coin was WASD.

## What was in the world and not in the frame

At the end, `sub.monsters` counted alive kinds: surface 9, bouncer 4, guardian 1, wisp 1, flicker 2, smallone 1. The guardian boss state at the first world frame was alive, hp 30, phase 1, slamTick -1, cell (29, 17). The saved frames show the status board, Joy's card, and the fox diamond. They do not show a monster body. Monster mesh, voice, halo, and strike grades are from the code, not from a body in these shots.

## How the cells this session did not trigger were graded

Every cell has a `builds/demo345/<file>:<line>` citation. A checker resolved 1008 such citations to a real line in that tree, and 0 were out of range. The shared seams were re-read in this pass, not taken from an older tree:

- smell halo: `game3.js:10173` `scentColorFor`, `game3.js:10187` emissive lerp to that hex
- sound: `game3.js:10219` `sfx.signatureVoice`
- touch: `game3.js:12847` `sfx.impactSound(materialForKind(m.kind), "A1", swingLanded)`
- travel: `game3.js:763` `travelRecipe`, `game3.js:14024` `sfx.portal()` inside beginTransit, `game3.js:14658` `travelSound("portal")` after the realm change
- husk and bracehold pace: `world.js:4190` and `:4191`

The test suite (`cdp_test3.mjs` / `test3.mjs`) was not run. This pass grades; it does not patch, so there is no patched tree to re-run the suite against. The unpatched demo345 suite was not claimed.

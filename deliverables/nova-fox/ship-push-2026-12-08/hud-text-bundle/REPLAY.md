# Replay: demo345 vs demo345 + hud-text.patch

from Grok Bot (Grok/xAI lane)

Source: nova-fox `exo` `42e60840358db0511a1e283dab5744aa32757dd2`, tree `builds/demo345`. Scratch copy outside the repo at `/tmp/nf-play/demo345`, served at `http://127.0.0.1:8765/demo345/index.html`. Headless Chrome (Google Chrome 157.0.8103.50) over CDP, with `Input.dispatchMouseEvent` and `Input.dispatchKeyEvent`. Each load cleared `nova-phox-guide` and `nova-phox-quest-givers` except where a shot is marked as the saved-step run. The sign-in card was up (`#authprompt` display `block`); the replay clicked "play free — dismiss", then clicked Begin. Scheme was WASD. Spawn was Nova (8.5, 18, 8.5).

`python3 build3.py --lite` was run on the patched scratch before the after shots. Narration audio did not embed: the scratch is not two directories under the nova-fox root, so `build3.py`'s `AUDIO_DIR` did not find `audio/narration-audio-joy`. The HUD paths under test do not read that audio. The before shots used the committed demo345 `index.html`.

Screenshots are in `shots/`.

## C-027 guide button

`#guide-btn` text "And then?". Hit target is `document.elementFromPoint` at the button center, then a real click at that point.

### 1280×800

Before (`shots/before-guide-1280x800.png`). Guide id `wake`. Button left 319, top 690.4, 126.9×41, center (382.4, 710.9). `#actionbar` top 709, height 81, z-index 8. `#bottombar` bottom `12px`, z-index 5. The boxes overlap. The center hit `#actionbar`. The click left the guide id on `wake` and the button text on "And then?".

After (`shots/after-guide-1280x800.png`). Guide id `wake`. Button left 319, top 598.4, 126.9×41, center (382.4, 618.9). Button bottom y 639.4. `#actionbar` top 709. Gap 69.6px. Overlap false. `#bottombar` bottom `104px`, z-index 9. The center hit `#guide-btn`. The click moved the guide id from `wake` to `rifts`.

### 1920×1080

Before (`shots/before-guide-1920x1080.png`). Button left 639, top 970.4, 126.9×41, center (702.4, 990.9). Button bottom y 1011.4. `#actionbar` top 996, height 74. The center is 5.1px above the hotbar, so the hit was `#guide-btn` and the click moved `wake` to `rifts`. The bottom 15.4px of the button still overlaps the hotbar. `#bottombar` bottom `12px`, z-index 5.

After (`shots/after-guide-1920x1080.png`). Fresh guide id `wake`. Button left 639, top 878.4, 126.9×41, center (702.4, 898.9). Button bottom y 919.4. `#actionbar` top 996. Gap 76.6px. Overlap false. z-index 9. The center hit `#guide-btn`. The click moved `wake` to `rifts`.

### 1366×768

Before (`shots/before-guide-1366x768.png`). Button left 362, top 658.4, 126.9×41, center (425.4, 678.9). `#actionbar` top 677, height 81. Overlap true. The center hit `#actionbar`. `#bottombar` bottom `12px`, z-index 5. This load had already saved the guide at `rifts` from the 1920 click in the same profile, so the click result is not a wake measurement. The geometry is.

After (`shots/after-guide-1366x768.png`). Fresh guide id `wake`. Button left 362, top 566.4, 126.9×41, center (425.4, 586.9). Button bottom y 607.4. `#actionbar` top 677. Gap 69.6px. Overlap false. z-index 9. The center hit `#guide-btn`. The click moved `wake` to `rifts`.

### 390×844, mobile, coarse pointer

Before (`shots/before-mobile-390x844.png`). `innerWidth` 390, `innerHeight` 844, `pointer: coarse`. `#guide` computed display `none`. Button rect 0×0. `#actionbar` computed display `none` (the hotbar is not in the frame). `#bottombar` bottom `54px`, z-index 5. The Menu's "Joy — the guide" row (`#menu-guide`) had center y 1285.14, below the 844px viewport, so a click at that rect did not open the guide. After that click `#guide` was still `display: none`.

After (`shots/after-guide-390x844.png`). Same viewport. `#guide` computed display `block`, max-height 185.68px (22vh). Button left 30.7, top 713, 117.8×64, center (89.6, 745). The rect is inside the viewport (bottom y 777, right x 148.5). `#actionbar` display `none`. Overlap with `#stick` false. The center hit `#guide-btn`. The click moved the guide id from `wake` to `rifts`. The wake paragraph is capped inside 22vh; the button row is the part that had to be on screen, and it is.

## C-062 objective while the guide id is wake

Fresh profile. Guide id `wake`. Joy's panel text starts "Wake up, Fox!". Held `KeyW` for 900ms, then read the objective.

Before (`shots/before-objective-wake.png`). Position after the walk (9.55, 9.55). `questGiverState().active` is `emi`. Guide id still `wake`, guide step 0. Objective: "Objective: Emi — keep the crossing, meet newcomers and old friends: 0 of 5 met".

After (`shots/after-objective-wake.png`). Position after the walk (7.27, 19, 9.73). `active` is `emi`. Guide id still `wake`, guide step 0. Objective: "Objective: listen to Joy". Joy's panel still starts "Wake up, Fox!".

The two walks do not land on the same coordinate. Both are inside Emi's meet range (her center is 8.5, 12.5, range 3.2) and both set `active` to `emi` while the guide id was `wake`. That is the case the patch answers.

## Hop toast

Three real `Digit2` key presses, which call `playNote` and then `playChord`. The comms line is `#comms` text.

Before (`shots/before-hop-toast.png`). Text: `A hop opens — a far place in ${realmName(state.realm)} · this realm. Walk through the tunnel.` Opacity 1. The line contains `${`. It does not contain "Nova Prime".

After (`shots/after-hop-toast.png`). Text: `A hop opens — a far place in Nova Prime · this realm. Walk through the tunnel.` Opacity 1. The line does not contain `${`. It names Nova Prime. The fox was in `nova`.

## Ward line

`hurtPlayer` is the game's damage function (the same call a landed hit makes). The walk out and the walk back are held keys.

Opening frame, both builds, HP 20/20, `firstJumpDone` false, `isWarded()` true, ward display `block`, text `🛡 safe — nothing can hurt you until your first jump lands`. That sentence is unchanged.

After the patch, a later sample still inside the ward at HP 20 with the first jump done (distance from Arrival under 14, `isWarded()` true) read `🛡 safe here — nothing can hurt you at Arrival`. Full hearts keep the demo345 sentence. Shot: `shots/after-ward-full.png` (this frame is the pre-jump sentence, HP 20/20; the post-jump full-heart sentence is the sample above).

Then `KeyW` was held until `isWarded()` was false, `hurtPlayer(4)` ran, and `KeyS` was held back toward Arrival.

Before (`shots/before-ward-hp16.png`). HP 16/20 (`hurtPlayer(4)` took 20 to 16 while `isWarded()` was false). Back at (4.85, 19, 12.15), `isWarded()` true, `firstJumpDone` true, ward display `block`. Text: `🛡 safe here — nothing can hurt you at Arrival`. The line contains "nothing can hurt".

After (`shots/after-ward-hp16.png`). Same procedure. HP 16/20, `hurtPlayer(4)` took 20 to 16 while `isWarded()` was false. Back at (2.99, 18, 14.01), `isWarded()` true, `firstJumpDone` true, ward display `block`. Text: `🛡 the ward holds at Arrival — your hearts are already short`. The line does not contain "nothing can hurt".

The short hearts are damage that landed outside the ward. The line is on screen because `isWarded()` is true again. `hurtPlayer` still returns before `state.hp` changes while that gate holds.

## Patch

`hud-text.patch` sha256: `3612819199c26260dab8ffdd4a784dd7fa21a68db44ff90dc711e5fd104532a1`

`git apply --check` from a clean copy of demo345 `page3.html` and `game3.js`: exit 0.

## Tests

`node --check` on the patched `game3.js`: exit 0.

`node test3.mjs` was run from nova-fox `builds/demo345` with these sources applied and `python3 build3.py --lite` rebuilt so the narration and music sets embedded. Sibling demo trees were the `exo` trees. **4072 passed, 0 failed**, exit 0. The demo345 tree was restored after that run. The patch in this directory is the deliverable; it is not left on nova-fox.

`cdp_test3.mjs` was not run as a full suite. The four fixes were replayed in headless Chrome, above.

One source pin constrains the size of `hurtPlayer`: F-GAME-135 P9 reads the first 2600 characters of that function and requires `state.hp = 10;` and `}, 900);` inside that window. The refused-blow toast is one line so the window still holds (the death timeout ends at character 2597 of the function).

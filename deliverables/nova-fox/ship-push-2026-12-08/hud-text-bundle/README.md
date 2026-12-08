# HUD and text FIX bundle

from Grok Bot (Grok/xAI lane)

Unified diff against **builds/demo345** at nova-fox `exo` head `42e60840358db0511a1e283dab5744aa32757dd2` (`42e6084`, stamp demo345, `NF_SHIP_EE:3153`). That is the newest build tree on the branch. Paths in `hud-text.patch` are relative to the build tree. From `builds/demo345`:

```
git apply --check hud-text.patch
git apply hud-text.patch
python3 build3.py --lite
```

`index.html` is what `build3.py` writes from `page3.html` and `game3.js`. This patch does not stamp `NF_SHIP_EE` and does not edit a nova-fox tree.

sha256 of `hud-text.patch`: `3612819199c26260dab8ffdd4a784dd7fa21a68db44ff90dc711e5fd104532a1`

## What it fixes

All four are FIX. Each one is an objective bug already named in the fun-pass reports, or a quoted source string the player can read.

1. **C-027.** Joy's "And then?" sits under the hotbar. `#bottombar` was `bottom: 12px` with no z-index (it inherited `.overlay`'s z-index 5). `#actionbar` is `position: fixed; bottom: 10px; z-index: 8`. The button's center was the hotbar at 1280×800 and 1366×768, and the bottom of the button still crossed the hotbar at 1920×1080. At 390×844 the phone park hid the guide, and the Menu row that reopens it was below the panel.
2. **C-062, wake only.** While the guide id is `wake`, `updateObjective` let an active giver quest replace "listen to Joy". Patch 07a, re-based. The `startIntro` hunk (07b) is not in this patch.
3. **Hop toast.** The two hop fallbacks in `openRift` were ordinary quotes, so the player saw `${realmName(state.realm)}`. Patch 05, re-based onto the demo345 lines. The player-facing sentence is unchanged; it is a real template now.
4. **Ward line.** While `isWarded()` is true the line said nothing can hurt you, including when the hearts were already short. `isWarded()` is the gate `hurtPlayer` returns on before `state.hp` changes. The full-heart sentences stay. A short heart gets a sentence that matches that gate.

## Will's grounding

- "follow my intent in all choices". The wake objective, the guide button, the hop fallback, and the ward sentence are the FIX items in funpass 22 (items 2, 3, 5, and 7).
- "serialize delivery, never go backwards on completion". The giver line returns as soon as the guide id leaves `wake`. The F-GAME-130 park string stays in the phone block. A dismiss still parks the guide. AWEF, the sign-in card, and respawn at 10 HP are untouched.
- Holding Joy past `wake`, and the patch 07 `startIntro` hunk, need Will's sign-off. They are not in this patch.

## Exact lines (patched demo345 sources)

| Change | Where |
| --- | --- |
| `#bottombar` `bottom: 104px` and `z-index: 9` | `page3.html` 338–346 |
| Portrait-phone guide shown after the park line, button row sticky | `page3.html` 1154–1175 |
| Guide starts unparked only on `(max-width: 480px) and (min-height: 700px)` | `game3.js` 15489–15495 |
| `wardLineText()` next to `isWarded()` | `game3.js` 11803–11823 |
| Refused-blow toast uses the same full-heart / short-heart split | `game3.js` 11879 |
| Hop fallbacks are template literals | `game3.js` 13927–13928 |
| `onWake` guards the giver objective; `giverObjectiveText` still precedes `guideCurrent()` | `game3.js` 15631–15639 |
| HUD assigns `wardLineText()` | `game3.js` 20315 |

`#actionbar` stays `z-index: 8`. The phone rule `#bottombar { bottom: 54px; gap: 4px; }` stays. The string `#topleft, #topright, #guide, #instrument { display: none; }` stays, so the F-GAME-130 source pin still matches. `hurtPlayer` still returns on `isWarded()` before `state.hp` changes, and death still assigns `state.hp = 10`.

## Ward semantics the line follows

`isWarded()` (`game3.js`, unchanged) is true when the first jump has not landed, or for one second after `state.introUntil`, or within 14 blocks of `ARRIVAL` in the current realm. `hurtPlayer` returns on that gate before `state.hp -= amount`. So a new blow does not land while the ward line is up.

Hearts can already be short while that gate holds. The two ways in this tree are: damage taken while `isWarded()` was false, then a walk back inside the 14-block radius; and a respawn that assigns `state.hp = 10` at Arrival. The old Arrival sentence was shown in both cases.

`wardLineText()` says "nothing can hurt you" only when `state.hp >= state.maxHp`. Otherwise it names the same clause that made `isWarded()` true (first jump, or the 14-block Arrival test) and says the hearts are already short. The intro-second case, when the first jump has landed and the fox is outside that radius, says the ward holds and the hearts are short, without calling the place Arrival.

## Risk

- `#bottombar` moves up 92px on desktop, so the guide, the instrument, and the comms line move with it. At 1366×768 the bar's top was y 271 and its bottom still cleared the hotbar (button bottom y 607, hotbar top y 677). Checked at 1280×800, 1920×1080, and 1366×768.
- z-index 9 paints the guide above the hotbar (8) and under the menu (11). A click on the hotbar still hits the hotbar when the two boxes do not overlap. After the patch they do not overlap at the three desktop sizes.
- On a viewport that matches `(max-width: 480px) and (min-height: 700px)`, the guide starts unparked so "And then?" is on screen. The wake paragraph is capped at 22vh; the button row sticks inside that cap. A dismiss still sets `guideParked` and hides the panel. Wider phones and short landscape phones keep the initial park.
- The short-heart ward sentence is new copy. The two full-heart sentences are the demo345 strings, byte for byte.

## Left as they are in demo345

- Patch 07b (`startIntro` returning while `guideStep === 0`). `startIntro` is unchanged.
- Holding "listen to Joy" after the guide id leaves `wake`. Once `onWake` is false, the giver line replaces the guide line, as before.
- Patches 02 (sign-in card), 03 (WASD-only), and 04 (respawn at max HP).
- AWEF, the sign-in card, Whistler, and the scent-pad Sets.
- Death still sets `state.hp = 10`.
- The F-GAME-130 park string, and the initial park on every phone that is not a narrow tall portrait.

## String scan (demo345 player-facing toasts, objectives, HUD)

The only quoted (non-template) `${...}` that reaches the player was the two hop fallbacks at `game3.js` 13906–13907. Those are fixed. Other `${` uses in toasts, the objective, and the HUD are real template literals (realm names, HP, scores, quest counts). No player-facing toast, objective, or HUD assignment contained the literal words `undefined` or `NaN`.

## SUGGESTION (not in the patch)

- The status board stands over the objective and the ward line on the first Nova frame, at 1280×800 and at 390×844. The words are the right words; they are hard to read. Sight, layout.
- Empty hotbar slots before a lesson fills them. Lifting the guide clears the button. Hiding the empty slots is a separate change. Funpass 22 already lists it as a suggestion.
- The active scheme is not on the play HUD after Begin. AWEF stays. Funpass 22 suggestion.
- On 390×844 the sand sentence runs across the touch buttons. Layout. The guide button itself does not overlap the stick (measured).
- The account panel's `Your number: $${acct.n}` is a working template. It prints a dollar sign and the number. It is not a leaked `${`.

## Ledger and senses

- **C-027.** Sight and touch. The button is fully inside the viewport and its center click hits `#guide-btn`.
- **C-062, wake only.** Sight. While the guide id is `wake`, the objective reads "listen to Joy".
- Ward sentence when HP is below max. Sight. No exclusive cadence id (funpass 22 FIX item 5).
- Hop fallback. Sight. No exclusive cadence id (funpass 22 FIX item 7, patch 05).

## Tests

`node --check` on the patched `game3.js`: exit 0.

`node test3.mjs` from `builds/demo345` after `python3 build3.py --lite` (audio and music sets found, because that run was inside the nova-fox tree): **4072 passed, 0 failed**, exit 0. The tree was restored afterward. This patch is not left in nova-fox.

`cdp_test3.mjs` was not run as a full suite. The four fixes were replayed in headless Chrome; that replay is `REPLAY.md`.

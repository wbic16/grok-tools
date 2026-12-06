# finish-11

Ready-to-apply patches **vs demo320 @ 80250d3** (`80250d3847078475a6085701f462d090986fcbcb`), tree `builds/demo320`.

For the producer to apply in the next build. These files do not edit a nova-fox tree and do not stamp `NF_SHIP_EE`. `index.html` is what `build3.py` writes from `page3.html` and `game3.js`; the next build picks the patched sources up.

Each patch applies alone to a clean checkout of that commit (`git apply --check`, exit 0). Applying all six together also applies cleanly. From the nova-fox checkout:

```
git apply --check <patch>
git apply <patch>
```

## Patches

### `01-guide-above-hotbar.patch`

`#bottombar` moves from `bottom: 12px` to `bottom: 104px` and gets `z-index: 9`. `#actionbar` stays `z-index: 8` and about 84px tall, so Joy's buttons sit clear of the hotbar and take the click. Phone and narrow-screen rules that already set `#bottombar`'s bottom are unchanged, and the phone layout still hides the action bar.

Acceptance replay: click "And then?"; the hit target is `#guide-btn` and `guideId` leaves `wake`.

### `02-no-sso-on-fresh-boot.patch`

`maybeShowAuthPrompt` no longer sets `#authprompt` to `display:block` on the load-time probe. The card stays `display:none`. The markup (SSO button, code field, dismiss) stays in the page. The F-GROK-8 source pin now requires that down state.

Acceptance replay: the first frame is Begin, and `#authprompt` is `display:none`.

### `03-wasd-only.patch`

A fresh boot's scheme flip returns `"WASD"` instead of `Math.random() < 0.5 ? "AWEF" : "WASD"`. The `#help` line no longer teaches A W E F beside W A S D. A stored preference or a v5 controls record still wins, and the keys button can still switch a machine that already chose a scheme.

Acceptance replay: four fresh profiles all boot WASD, and F does not walk.

### `04-respawn-maxhp.patch`

The death timeout assigns `state.hp = state.maxHp` instead of `state.hp = 10`. The F-GAME-135 P9 source pin expects `state.maxHp`.

Acceptance replay: die, and the HUD reads HP 20 / 20 at Arrival.

### `05-hop-toast-template.patch`

Both hop sentences in `openRift` (`builds/demo320/game3.js` around 12809–12810; the same quoted strings were near line 12552 in demo318) are template literals, so `realmName(state.realm)` is interpolated.

Acceptance replay: the comms line names "Nova Prime" or "Ashfall Haven", and does not contain `${`.

### `07-joy-only-until-wake-ends.patch`

While `guideStep` is still 0 and the guide is not done, an active giver quest does not replace "listen to Joy", and `startIntro` does not show a monster name. The kind is left unintroduced, so the card still fires on the next sighting after the wake lesson ends. The HUD order pin (quest done, then giver, then guide) still holds.

Acceptance replay: for the first two minutes, while the guide is still on wake, the screen shows Joy's line only — no Emi or Claude objective, and no monster name.

## Skipped

**6. Lite loader rewrite.** Dropped. On this commit, `builds/demo320/lite.html` is `NF_SHIP_EE:2992` and fetches `assets/2992/nova-fox.phext.gz`. `game3.js` is `NF_SHIP_EE:2992`, `page3.html`'s title is `Nova Fox (EE2992)`, and `index.html` carries `NF_SHIP_EE:2992`. The loader is not skewed from the stamp. (The rewrite was reported as already landed in `2ecdf03`. This depth-1 checkout of `80250d3` does not contain that commit object; the committed loader and the stamp already match, which is the check that matters.)

## Tests

Scratch copy of `builds/demo320` at `80250d3`. Each patch: `git apply --check` exit 0 on the clean tree. All six then applied together. `node --check` on the patched `game3.js` passed.

`assets/2992/` is gitignored and absent from a plain checkout, and `test3.mjs` throws on the missing manifest before it can print a total. The scratch ran the tree's own `python3 build3.py --lite` so that package existed. The stamp stayed 2992. Sibling trees `builds/demo306` and `builds/demo316` were present for the fail-on-baseline pins.

`node test3.mjs`: **3926 passed, 0 failed** (exit 0).

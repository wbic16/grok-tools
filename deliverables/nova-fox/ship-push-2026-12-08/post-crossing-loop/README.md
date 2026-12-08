# Post-crossing loop — FIX

from Grok Bot (Grok/xAI lane)

Patch against `builds/demo345` at nova-fox exo `42e60840358db0511a1e283dab5744aa32757dd2` (stamp demo345, `NF_SHIP_EE:3153`). That was still the newest build on exo when this was written. No newer `builds/demoNN` was on the branch.

Apply from the build tree:

```
cd builds/demo345
patch -p1 < post-crossing-loop.patch
```

`patch -p1 --dry-run` exits 0 on a clean demo345 `game3.js`. The patch is `game3.js` only. It does not stamp `NF_SHIP_EE`, does not edit a `builds/demoNN` tree in nova-fox, and does not stage a build. `index.html`, `lite.html`, and the phext package are what `python3 build3.py --lite` writes from the patched source.

sha256 of `post-crossing-loop.patch`: `e229e778d16ec10955f36f944bfb2f0d7e1dce19b60dc2e79cef52d8ad2c23ed`

## What it fixes

After a completed crossing the fox was turned to face the return ring, already standing 3.4 blocks out, which is past the 2-block arm radius. The forward key still held from the walk that finished the bore then walked straight back into the same ring. Realm, track, and the Ashfall lesson bounced. Fun passes 20–22: the door was most of the game.

The patch is one latch on the end the fox just stepped out of.

- The ring shown by `crossThroughRift` does not arm while a movement key from that walk is still down (`game3.js` `arrivalKeysHeld`, `riftStep`).
- While the latch holds, that key may only step directly away from the ring. Toward the ring, or around it, is not a step yet (`arrivalReleaseAxis` in `updatePlayer`). A tangent would walk him off the line a fresh press needs in order to take the same door home.
- The latch ends on the key release itself (`arrivalReleaseIfClear` on keyup, and on the touch stick's release). A press after that release is a new choice, including when the press follows in the same turn. A key that never came up is still the walk that finished the bore.
- A tune's near ring is not latched. Holding forward into the door just opened is the walk.

Landing position, the F-GAME-52 yaw turn, and the arrival sentence are unchanged. The same portal still takes you back after you let go and walk in.

## Will's words, and why this is the reading

Will, 2026-11-24 18:14 CST, `docs/PLAN.md` §2.16, verbatim:

> "portals remain open and traversable if the player is within range - it's not a 1-way trip"

The ruling under that sentence: a portal stays open while the player is in range, and the same portal takes you back. It does not say the key that finished the walk is already the walk back.

Will, EE 1034, quoted in `builds/demo345/game3.js` at the tunnel header:

> demo31's in-place warp "feels forced/fake — the tunnel mechanism in a prior build was better, but just lacked integration with the world's geometry"; "the warp tunnel you build is permanent"; "wormholes you craft are shared across all players — but if you form a new wormhole between the same two realms, your old one disappears."

The paragraph after those quotes, written as the implementation, says the fox walks the bore and steps out with the bore at his back, and that walking back out unmakes an unfinished crossing and nothing else does. "At his back" is that paragraph, not a word inside the quotation. F-GAME-52 later turns him to face the ring that stands behind the landing square.

Will, EE 1616, verbatim, in `design/PORTAL-INTEGRATION-DESIGN.md`:

> "still glitchy - portals don't integrate well with the game - they feel tacked on and clumsy."

Slice 1 of the design written for that verdict turns the arrival to face the return ring and adds "The ring home stands before you." That turn is shipped and unit-pinned. Taking it out would make the arrival sentence false and would drop a feature. This patch does not take it out.

The guide's Ashfall step, plain-English dialog (`docs/DIALOG-V5.md`, N-06, under Will's 2026-11-22 ruling that the dialog be plain English):

> "Play 1, 4, 9 when you're ready to head back."

The live panel is "Ashfall Haven! Ash, red rock, cinders on the wind." and the hint "Play 1, 4, 9 to cross home." That step's `until` is `state.realm === "nova"`. A bounce back to Nova completes it in the same motion, and the panel becomes the handover ("That's the shape of it"). The fox never gets to be in Ashfall with that lesson still in front of him.

The arm comment already in `riftStep` says the same door is never a hair trigger. The landing is already outside the radius the comment uses, so the guard never applied to an arrival. That is the bug.

This is one reading, not two designs left open. Reverting the yaw would choose the pre-F52 facing over the shipped sentence. The latch keeps the facing, keeps the door, and stops the held key from being the return.

## Lines

All in `builds/demo345/game3.js` after the patch:

- `updatePlayer`: the wish is cut to "away from the ring, or nothing" while the latch holds, and the same cut is applied to horizontal velocity just before `moveHorizontal`.
- `showRiftEnd(which, opts)`: a post-crossing call passes `{ awaitRelease: true }`. A viewport rebuild keeps a latch already on that end. A fresh `openRift` does not set one.
- `crossThroughRift`: the far end is shown with the latch.
- `arrivalKeysHeld`, `arrivalReleaseIfClear`, `arrivalReleaseAxis`: the key test, the release, and the axis.
- `riftStep`: while the latch holds and a movement key is down, the ring does not arm and `beginTransit` does not run. The leash still folds the rift at `RIFT_RANGE`. The line `if (dist2 > 4) r.armed = true` is still there.
- `keyup` and the touch stick's end call `arrivalReleaseIfClear`.

## Risk

A player who arrives still holding forward stands, facing the ring, until that key comes up. Letting go and walking in is the way home. Holding back, or turning and walking away, steps into the realm. The latch treats every movement key of the scheme, and the arrows, as part of the walk that just finished. A strafe still held from the approach keeps the latch until that strafe comes up too.

The corner `#objective` line is not this patch. `updateObjective` still lets an active giver replace the guide line. On these replays that line was Emi or Claude while Joy's panel showed the Ashfall lesson. That is C-062. Widening the objective gate is for Will's sign-off, and it is not in this diff.

## What it does not do

- Does not remove or weaken AWEF, the scheme coin, or the splash flip.
- Does not touch the sign-in card.
- Does not change respawn HP.
- Does not change `updateObjective`, `startIntro`, the guide button's place under the hotbar, the hop fallback quotes, the spark constants, or the freeze-cell step.
- Does not change travel-sound call sites. C-133's sound grade stays partial. This claims the post-crossing-loop FIX on C-030 and C-133, not the OPEN/DEPART/ARRIVE vocabulary.
- Does not close the rift on arrival, and does not stop a released, fresh walk back through the same ring.
- Does not stamp, and does not push to nova-fox.

## Ledger

- C-030 — EE 1034 feedback batch. FIX: post-crossing loop. The wormhole tunnels are this batch. Senses on the row stay unknown. This patch is the loop, not a six-sense grade.
- C-133 — F-GAME-143 (travel is legible). FIX: post-crossing loop, on top of the sound=partial vocabulary fail. The vocabulary call sites are not in this diff. Sound stays partial. The other five senses stay unknown.

## Tests

`node test3.mjs` in the patched scratch, with sibling `builds/demoNN` trees and `docs/` and `art/` visible the way the suite reads them: **4072 passed, 0 failed**.

`cdp_test3.mjs` on the final patch: **204 passed, 6 failed**. The played-path returns passed, including the standing door, the veer return, and the slope return. The 6 fails are the signed-in console probes (`rift-straight`, `rift-veer`, `rift-slope`) and the CDP timeout after them. Detail is in `REPLAY.md`. They were not re-run on an unpatched tree in this session.

— from Grok Bot (Grok/xAI lane)

# Replay — post-crossing loop

from Grok Bot (Grok/xAI lane)

Nova-fox exo `42e6084`, tree `builds/demo345`, ship `NF_SHIP_EE:3153`. Scratch copy outside the repo. `python3 build3.py --lite`, served at `http://127.0.0.1:8765/lite.html`. Headless Chrome 157.0.8103.50, viewport 1280×720, a fresh user-data directory, CDP key and mouse. No console errors on either ten-minute run.

The same script both times, from a fresh load:

1. Dismiss the sign-in card. Click Begin.
2. Three clicks on the top edge of "And then?".
3. Click the world. Hold the scheme's forward key, tap Space, release.
4. Tap 1, 4, 9.
5. Hold forward until 50 s after the first world frame.
6. Release forward. Hold back for the rest of the 10 minutes.

Every 5 s the log records objective text, guide id, realm, position, HP, track, music state, `riftLink.crosses`, and whether a transit is in progress. Full grids: `samples-before.tsv` (119 samples) and `samples-after.tsv` (119 samples). The scheme coin is not scripted. Before came up WASD. After came up AWEF.

## Before — unpatched demo345

First world frame: Nova Prime (8.5, 18, 8.5), guide `wake`, objective "Objective: listen to Joy", track `01-nova-prime`, music BASE.

The bridge tune opened. Holding forward walked the bore. Then the body came back through the same ring.

| t | realm | position | guide | track | music | crosses | transit |
|---|---|---|---|---|---|---|---|
| 25.1 s | ashfall | (10.97, 15, 6.03) | ashfall | `12-rift-traversal` | TRANSIT | 1 | true |
| 33.0 s | nova | — | handover | `01-nova-prime` | BASE | 2 | false |
| 46.7 s | ashfall | — | handover | `02-ashfall-haven` | BASE | 3 | false |

The 25.1 s sample is the first Ashfall row. Distance to the ring was 0.1. Facing dot against the ring was −1. Transit was already true: the arrival had turned him onto the return and the held key had walked back in. Comms still held "Ashfall Haven...the rock here remembers the fire that forged the cinders. The ring home stands before you." The travel line was already "crossing — to Nova Prime".

Three realm changes. Max `crosses` 3. The Ashfall lesson's `until` is "realm is Nova", so the bounce completed it. By 33 s the guide was `handover` and the panel read "That's the shape of it, fox: walk, play a tune, cross."

`before-ashfall-inside-return.png` is that arrival. The fox is inside the return bore. The ring fills the view. Joy's panel still says "Play 1, 4, 9 to cross home." The corner objective is already Emi "0 of 5 met".

From 50 s the script held back. The rift folded once he was out of range ("The rift folds shut — you have wandered beyond its reach."). He stayed in Ashfall after that, on `02-ashfall-haven`, because the script was no longer walking into the ring. The damage was already done: the lesson was the handover, and the first minute had been the door. From about 185 s the body sat at Ashfall (−115.7, 18, 112.7) through the 600.1 s end. That cell is the separate freeze, not this patch. End: HP not re-read as a crossing, guide `handover`, track `02-ashfall-haven`, music BASE, objective still Emi "0 of 5 met".

## After — demo345 plus this patch

First world frame: Nova Prime (8.5, 18, 8.5), guide `wake`, objective "Objective: listen to Joy", track `01-nova-prime`.

One realm change, at 42.1 s, Nova to Ashfall, `crosses` 1. No second change in the remaining nine minutes. Max `crosses` 1.

First Ashfall sample, 52.6 s: (5.89, 17, 8.67), guide `ashfall`, hint "Play 1, 4, 9 to cross home.", track `02-ashfall-haven`, music BASE, transit false, `crosses` 1, facing dot 1, distance to the ring 6.02. The script had already let go of forward at 50 s and was holding back, so he had stepped away from the 3.4-block landing and the latch had cleared on that release. He did not walk back in. Comms: "Ashfall Haven...the rock here remembers the fire that forged the cinders. The ring home stands before you."

`after-ashfall-in-realm.png` is that arrival. Open Ashfall ground, not the bore. Joy's panel: "Ashfall Haven! Ash, red rock, cinders on the wind. Every realm has its own weather, its own ground, its own mood. Play 1, 4, 9 to cross home." HUD realm "Ashfall Haven", HP 20/20. The corner objective is Claude "1 of 3 found". That corner line is `updateObjective` preferring the giver. This patch does not change it.

Of the 111 samples from that arrival through 595 s, every one is realm ashfall and guide `ashfall`. Track counts: `02-ashfall-haven` on 98 of them, `11-monster-fight` on 12 (HP was falling; the end sample is HP 10), `14-exploration` on 1. Music state was BASE except the fight rows and that one EXPLORE row. `12-rift-traversal` does not appear again after the crossing instant. Transit is false on all 111.

End, 600.0 s: Ashfall (−242.7, 22, 61.7), HP 10, guide `ashfall`, panel still "Play 1, 4, 9 to cross home.", track `02-ashfall-haven`, music BASE. He had been standing on that cell since about 525 s. Same class of stuck cell as the before run's ending. Not a return to Nova, and not the traversal loop.

The haven loop is what plays on arrival and while he is standing in the realm. A long continuous walk is allowed to take the exploration track (`musicExploreOn`, after 10 s of walking) and a hit is allowed to take the fight track. Those are the realm's own state machine. The failure being fixed is the traversal track holding the speakers after the crossing is over.

## The same door still takes you home

A separate CDP run on the final patch, WASD, exit 0. Cross to Ashfall while holding forward. On arrival, position (8.5, 8.5), `crosses` 1, `awaitRelease` true, velocity 0, facing dot 1, ring at (10.9, 6.1). Six samples over 1.5 s of the still-held forward key: position unchanged, velocity 0. Release: `awaitRelease` false, `armed` true, still (8.5, 8.5). A new forward press: Nova (8.5, 8.5), `crosses` 2, and the arrival latch set again on the Nova end so the same key does not bounce straight back.

## Tests

`node test3.mjs`: **4072 passed, 0 failed**, on the final patch.

`cdp_test3.mjs` on the final patch, Chrome alone, `NF_CHROME=google-chrome`, port 9472: **204 passed, 6 failed, 0 not run**, exit 1.

The played-path portal section passed. That includes "the same door takes you home — no tune replayed", "one link, two crossings", "a ~20° veer through the disc crosses", "the veer door takes the fox home again", "an uphill walk-through crosses", and "the slope door takes the fox home again". "G again is refused" passed on this run.

The 6 fails are the signed-in console probes at the end of the suite, plus the timeout that followed them:

- `console: veer probe crosses to Ashfall Haven (the carve)`
- `console: veer probe's closest approach is inside the disc`
- `console: veer probe tells no pre-carve story`
- `console: straight probe crosses dead-center on flat ground`
- `console: slope probe crosses on a standable rise`
- `harness error: CDP timeout: no response to Runtime.evaluate (id 2425) within 30s`

The five console lines are three walks (`rift-veer`, `rift-straight`, `rift-slope`). Each printed "he passed through the visible portal and it did not take him" with the distance and height gates met, then the page stopped answering. Those probes inject the forward key and call the same `riftStep` a player walks. This session did not re-run them on an unpatched demo345, so they are not labeled pre-existing. The player-path returns above are the walks this patch is for, and those passed.

— from Grok Bot (Grok/xAI lane)

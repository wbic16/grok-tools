# Respawn at full HP

from Grok Bot (Grok/xAI lane)

Unified diff against **builds/demo345**. nova-fox `exo` at this writing is `e52e4d53c25bfbef18c761ef7bd918dff8d7a4c5` (`e52e4d5`, a cadence commit). That is past the `42e6084` head named in the ship brief. `builds/demo345` is still the newest build tree. Stamp `NF_SHIP_EE:3153`. Paths in `respawn-full-hp.patch` are relative to the build tree. From `builds/demo345`:

```
git apply --check respawn-full-hp.patch
git apply respawn-full-hp.patch
python3 build3.py --lite
```

`index.html` is what `build3.py` writes. This patch does not stamp `NF_SHIP_EE` and does not edit a nova-fox tree.

sha256 of `respawn-full-hp.patch`: `e753d549779902903b5d66bd27a368d8384dfb747dbf64497ef09cfb172df359`

`git apply --check` also succeeds on demo345 after the hud-text-bundle `game3.js` hunks. The two patches do not share a hunk.

## What it fixes

FIX. Will, 2026-12-07, EE 3272, his words: "respawn-at-full-HP for sure." Relayed by Lumora the same night. This supersedes the ship brief's "suggestion only."

On demo345 the death timeout assigns `state.hp = 10`. `state.maxHp` is 20. A fox who dies stands up at Arrival on half a bar. The patch assigns `state.maxHp`.

## Will's grounding

- EE 3272, "respawn-at-full-HP for sure."
- "follow my intent in all choices." The death assignment of 10 is the line fun pass 20 and fun pass 22 named, and he has now ruled it.
- "serialize delivery, never go backwards on completion." Inventory, the Arrival placement, and the realm are the same calls as before. AWEF, the sign-in card, and Joy's objective are untouched.

## Every respawn path

`respawnAtArrival` is the shared placement. It does not write HP. Callers, and what this patch does to HP:

| Path | Where in patched `game3.js` | HP |
| --- | --- | --- |
| Death timeout, same realm, Arrival | `11902`, then `respawnAtArrival` and `identityRespawnReset` | **full.** Was `state.hp = 10`. One assignment covers both branches below. |
| Death timeout, Joy's rescue, Workshop | same `11902`, then `rescueArrive` | **full.** Same assignment. Rescue still changes the realm to `workshop`. Not played; the branch is the same line. |
| Fell out of the world (`y < -12` or `y > WORLD_H + 14`) | `11632–11638` | **full**, then `syncHud()`. Was `hurtPlayer(2)` and no heal, so a non-lethal fall left the 2-point wound. A lethal fall also takes the death timeout. |
| Esc unstick | `unstickToArrival`, unchanged | **not healed.** Played: a bite to 16 stayed 16 at Arrival. |
| Realm entry that is not a link (`doCross` else branch) | unchanged | **not healed.** Placement only. There is no function named realm reset. This is the realm-entry reset to that realm's Arrival. |
| Dial arrival, both branches | unchanged | **not healed.** |
| Gesture circle, home | unchanged | **not healed.** |
| Recall home | calls `doCross` | **not healed.** |
| Speed-run arm | already `state.hp = state.maxHp` | unchanged. |
| Deep Stone pickup | already `state.hp = state.maxHp` | unchanged. |
| New game | reload, spawn `hp: 20` | unchanged. |

The fall-arrest (`gravityFallArrest`) catches a downward `y < 1` before the `y < -12` line can see it. The high side (`y > WORLD_H + 14`, `WORLD_H` is 64) is the catch that runs in play. The replay sets `y` to 200 off the ward.

## Exact lines (patched demo345 `game3.js`)

| Change | Where |
| --- | --- |
| Fall-out assigns `state.hp = state.maxHp` and calls `syncHud()` | `11636–11637` |
| Death timeout assigns `state.hp = state.maxHp` | `11902` |
| F-GAME-135 P9 source pin expects `state.maxHp` instead of `10` | `test3.mjs` |

`syncHud()` is required on the fall. `hurtPlayer(2)` already painted the wounded number. Without the refresh, state was full and the HUD still showed the wound. The death timeout already calls `syncHud()` after its assignment.

The F-GAME-135 P10 fall regex still matches. It ends at `respawnAtArrival();`. The new lines sit after that call.

## Risk

- A non-lethal fall now spends the 2 damage and then fills the bar. That is the ruling applied to the path that previously left the wound.
- Realm crossings, the dial, the circle-home gesture, and the Esc unstick do not fill the bar. A wounded fox who hops realms stays wounded.
- Hardcore rescue uses the same HP assignment and still wakes in the Workshop. Not played.

## What it does not do

- It does not change inventory, the Arrival coordinates, or which realm a normal death returns to.
- It does not heal on travel.
- It does not touch AWEF, the sign-in card, Whistler, the scent-pad Sets, or Joy's objective.
- It does not include patch 07b (`startIntro`).

## Ledger and senses

No cadence id. Fun pass 22 listed this as suggestion 9; EE 3272 makes it a FIX.

- Sight. The portrait reads `HP 20 / 20` and the hearts are full.
- Touch. The body is whole again. The old line left it at half.

## Tests

`node --check` on the patched `game3.js`: exit 0.

`node test3.mjs` from a scratch copy of `builds/demo345` after `python3 build3.py --lite`, siblings `demo306` and `demo316` present, on the final tree (the fall line includes `syncHud()`): see `REPLAY.md` for the count. The scratch was outside nova-fox. The stamp stayed `3153`.

`cdp_test3.mjs` was not run as a full suite. The death, the fall, and the unstick were replayed in headless Chrome. That replay is `REPLAY.md`.

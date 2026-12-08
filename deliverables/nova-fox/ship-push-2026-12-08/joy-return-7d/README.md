# Joy's objective retires at wake, unless the fox was away more than 7 days

from Grok Bot (Grok/xAI lane)

Unified diff against **builds/demo345**. nova-fox `exo` at this writing is `e52e4d53c25bfbef18c761ef7bd918dff8d7a4c5` (`e52e4d5`). That is past the `42e6084` head named in the ship brief. `builds/demo345` is still the newest build tree. Stamp `NF_SHIP_EE:3153`. Paths are relative to the build tree.

Two patch files. Apply exactly one.

`joy-return-7d.patch` applies to a clean `builds/demo345`. It carries the wake default and the 7-day exception together, because clean demo345 does not yet have 07a.

`joy-return-7d-after-07a.patch` applies to demo345 after hud-text-bundle's `game3.js` (commit `ce31ed1`, the 07a `onWake` guard). Use this if 07a is already in the tree. Do not apply both Joy patches.

```
git apply --check joy-return-7d.patch
git apply joy-return-7d.patch
python3 build3.py --lite
```

sha256 of `joy-return-7d.patch`: `e3b8864698875284b225407f15ef0cb681c895d8a27007ba5022d5b77a156506`

sha256 of `joy-return-7d-after-07a.patch`: `15891ab73380083de1cd9d5ba0a679af8b140e9d7a18eea7054f7959efcf9aac`

`index.html` is what `build3.py` writes. This patch does not stamp `NF_SHIP_EE` and does not edit a nova-fox tree.

## What it fixes

FIX. Will, 2026-12-07, EE 3273, his words: "Joy's objective retires unless the player has been afk for more than 1 week." Relayed by Lumora the same night. This supersedes the ship brief's hold on 07b.

Default: while the guide id is `wake`, the objective is "listen to Joy". When that id leaves `wake`, a giver line may replace it. That is 07a (C-062). 07a ships unchanged in behavior.

Exception: if the save says the fox has been away **more than** 7 days, "listen to Joy" holds past `wake` until Joy is heard. Exactly 7 days does not hold. A missing stamp (a fresh player) does not hold.

## Will's grounding

- EE 3273, "Joy's objective retires unless the player has been afk for more than 1 week."
- Lumora: the objective retires at wake as the default. A player returning after more than a week gets Joy's objective held past wake. 07a stays the FIX.
- "follow my intent." The old finish-11 07b `startIntro` hunk, which held the monster card for every player, does not ship. This patch does not touch `startIntro`.

## How absence is stored

Key `nova-phox-last-played`, through the existing `LS` wrapper (JSON). The value is `Date.now()` at boot, again every 60 seconds, and on `pagehide`.

On the next boot, absence is `now - stamp`. No stamp means absence 0. `state.joyHoldPastWake` is set when absence is **greater than** `7 * 24 * 60 * 60 * 1000` milliseconds. The boot then writes now, so the absence is of the gap before this visit.

A new game clears the key (`NEW_GAME_KEYS`), so the next boot is a fresh player. A save copy carries `lastPlayed` and `loadLocalSave` writes it back before the reload.

## How Joy is heard

`hearJoy` runs on a click of `#guide-btn` or `#guide-lines`, and only when the hold is on and the guide id is no longer `wake`. It sets `state.joyHeard`, plays her wake recording `N-01`, and lets `updateObjective` retire the line.

The click that leaves `wake` does not count. `hearJoy` sees the id still `wake` and returns. The next click, on the following step, is the hearing. A fresh player and a player away under 7 days never enter `hearJoy`. Their button does what it did.

`startIntro` is not changed. The monster card is not held.

## Test hook

No wait is required.

- `?nfJoyAbsenceDays=8` uses 8 days for this boot only. The save is still stamped now, so the next load without the query is a normal return.
- `?nfJoyAbsenceDays=7` is exactly 7 days and does **not** hold.
- `?nfJoyAbsenceMs=<milliseconds>` is the same hook in milliseconds.
- The save path, with no query: `localStorage.setItem("nova-phox-last-played", JSON.stringify(Date.now() - 8 * 24 * 60 * 60 * 1000))` before the game script runs. `LS.get` JSON-parses that number.

Set the stamp on a page that is not the game. The game's `pagehide` handler writes now, and would erase a past stamp set on the game page itself.

## Exact lines (patched demo345 `game3.js`, clean-tree patch)

| Change | Where |
| --- | --- |
| `JOY_WEEK_MS`, `bootJoyReturn`, `hearJoy` | `15598–15644` |
| `onWake` and `holdJoy` in `updateObjective` | `15651–15657` |
| `bootJoyReturn(Date.now())` before `restoreGuide` | `20711` |
| `lastPlayed` on the save copy and on load | `17462`, `17498` |
| Key cleared by a new game | `17736` |
| `#guide-lines` keeps its verbatim skip listener; a third listener calls `hearJoy` | `19876–19878` |
| `#guide-btn` calls `hearJoy` before it advances | `19887` |

`questDone` still wins, then the giver, then `guideCurrent()`. The F-GAME-84 pin reads the first 700 characters of `updateObjective`. `guideCurrent()` sits at character 606. The giver call still precedes it.

`joy-return-7d-after-07a.patch` drops 07a's three comment lines inside `updateObjective` so that same 700-character window still contains `guideCurrent()`. The `onWake` condition is the same text. The hold lines are the addition.

## Risk

- A returning fox whose giver quest is active sees "listen to Joy" after `wake` until they click Joy's panel once. The panel itself has already moved on. The objective is the line that holds.
- The 60-second stamp and the `pagehide` stamp mean a tab left open is not "away." Closing it is.
- A save written before this patch has no `lastPlayed`. The first boot records now and does not invent a past absence.

## What it does not do

- It does not ship the `startIntro` hunk (07b). Monster cards still appear on first sight.
- It does not hold the objective for a fresh player, a player away 7 days or less, or a player with no stamp.
- It does not change HP, inventory, realms, AWEF, or the sign-in card.
- It does not replace 07a. On a tree that already has 07a, use the after-07a patch. The wake default is the same rule either way.

## Ledger and senses

- **C-062, wake default.** Sight. While the guide id is `wake`, the objective is "listen to Joy". Same FIX as hud-text-bundle 07a. Included here so a clean demo345 has the default the ruling assumes.
- **EE 3273 exception.** Sight and time. After more than 7 days away, that line holds past `wake` until Joy is heard. Not a new census closure. The row does not ship by this patch alone.

## Tests

`node --check` on the patched `game3.js`: exit 0.

`node test3.mjs` from a scratch copy of `builds/demo345` after `python3 build3.py --lite`: see `REPLAY.md`. The scratch was outside nova-fox. The stamp stayed `3153`.

`cdp_test3.mjs` was not run as a suite. The five boots were replayed in headless Chrome. That replay is `REPLAY.md`.

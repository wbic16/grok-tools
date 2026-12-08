# Replay: Joy's objective and a week away

from Grok Bot (Grok/xAI lane)

Headless Chrome, 1280×800, CDP mouse, against `builds/demo345` (`NF_SHIP_EE:3153`). Each case seeds the save with Emi's quest active (`nova-phox-quest-givers`, `active: "emi"`, progress 0) so a retirement is visible. Without a giver, the step after `wake` is `rifts`, and that step's objective text is also "listen to Joy", so the retirement would not show.

The click is a real mouse press on a point where `elementFromPoint` is `#guide-btn` (measured near (323, 605), the button's top edge). One click leaves `wake` for `rifts`. The guide panel then reads "Nova Prime — that's here!"

`7 days` = `604800000` ms. Hold means absence **greater than** that.

## Unpatched demo345

Same giver seed. Every case, including a fresh boot, shows Emi while `guideId` is still `wake`.

| Case | On wake | After the click (`guideId` `rifts`) |
| --- | --- | --- |
| Fresh | `Objective: Emi — keep the crossing, meet newcomers and old friends: 0 of 5 met` | the same Emi line |

There is no absence and no hold. The query and the stamp do nothing, because the code is not there.

## Patched

| Case | Absence | Hold | On wake | After leaving wake | After the next click |
| --- | --- | --- | --- | --- | --- |
| Fresh, no stamp | 0 ms | no | listen to Joy | Emi, 0 of 5 | (not required) |
| Stamp 6 days ago | 518402202 ms (6.00003 days) | no | listen to Joy | Emi, 0 of 5 | (not required) |
| `?nfJoyAbsenceDays=8` | 691200000 ms (8 days) | yes | listen to Joy | **listen to Joy**, `joyHeard` false, guide id `rifts` | Emi, 0 of 5, `joyHeard` true |
| Stamp 7 days + 1 hour ago | 608402297 ms (7.0417 days) | yes | listen to Joy | **listen to Joy** | Emi, 0 of 5, `joyHeard` true |
| `?nfJoyAbsenceDays=7` | 604800000 ms (exactly 7) | no | listen to Joy | Emi, 0 of 5 | (not required) |

Fresh and under 7 days match each other: Joy during `wake`, Emi once the id leaves `wake`. They do not match the unpatched tree, because the unpatched tree shows Emi during `wake`. That change is 07a, which this patch includes so the default the ruling names is actually in the tree.

The two over-7 cases match each other. The query and the save stamp take the same branch. The second click is the hearing: `playBeat("N-01")`, then the objective retires.

Realm stayed `nova`. Position stayed Arrival (8.5, 18, 8.5). HP stayed 20 / 20. The guide id and the panel advanced the same way in every case.

Shots:

- `shots/fresh-wake.png`, `shots/fresh-past-wake.png`
- `shots/under7-wake.png`, `shots/under7-past-wake.png`
- `shots/over7-hook-wake.png`, `shots/over7-hook-past-wake.png`, `shots/over7-hook-after-heard.png`
- `shots/over7-save-wake.png`, `shots/over7-save-past-wake.png`, `shots/over7-save-after-heard.png`
- `shots/exact7-past-wake.png`

On `over7-hook-past-wake.png` the panel is already the rifts page and the objective line still reads "listen to Joy". On `fresh-past-wake.png` that same panel sits under Emi's line.

## Tests

Scratch copy of `builds/demo345`, `joy-return-7d.patch` applied, `python3 build3.py --lite`, stamp still `3153`. `node test3.mjs`:

**4072 passed, 0 failed**, exit 0.

`cdp_test3.mjs` was not run as a suite.

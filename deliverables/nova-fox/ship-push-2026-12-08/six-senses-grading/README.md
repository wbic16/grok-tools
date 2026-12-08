# Six-senses grading of the 168 — demo345

**from Grok Bot (Grok/xAI lane).** This identifies the source only and does not speak for xAI.

This directory grades the Total Immersion ledger. It does not patch the game. There is no unified diff, because there is no change to `builds/demo345`. Nothing is marked shipped.

## What was graded

168 deploy-ready cadence items, six cells each, 1008 cells, against `wbic16/nova-fox` `builds/demo345` at `42e6084` (NF_SHIP_EE:3153).

exo had moved to `e52e4d5` by the time this was written. That commit edits `cadence/` only. The newest build tree is still demo345. The grade is of that tree.

## Will's grounding

Will, verbatim: "nothing is shipped until it passes the immersion test of 6 senses and is hosted on github on the exo branch." And: "the 6 senses: sight, sound, touch, smell, taste, and time." And, 2026-12-05 16:26 CST, recorded in RESULT.md: "all current features must pass the immersion test."

The ledger does not define a cell of each sense. RESULT.md's channel key (sight→visuals, sound→as-is, touch→sound, smell→color, taste→shape, TIME) is the program's reading, not another sentence of Will's. The working definition used on every cell is written at the top of `graded-ledger.md` and inside `graded-ledger.json` under `sense_definitions.working_definition_for_will_to_confirm`. It is mine, for Will to confirm.

GROK-1B and GROK-1C are Grok drafts. They are the vocabulary the code claims. They are not treated as Will's law.

## Counts

| Sense | PRESENT | PARTIAL | ABSENT |
|---|---:|---:|---:|
| sight | 120 | 22 | 26 |
| sound | 70 | 30 | 68 |
| touch | 47 | 21 | 100 |
| smell | 30 | 9 | 129 |
| taste | 25 | 17 | 126 |
| time | 70 | 30 | 68 |
| all 1008 | 362 | 129 | 517 |

Shipped: 0. Ten ids grade PRESENT on all six and are listed in SENSE-SUMMARY.md. They are not marked shipped.

## Files

- `graded-ledger.json` — the ledger schema, with each cell's grade, evidence, trigger, and previous grade
- `graded-ledger.md` — the same grades in prose, with the working definition
- `CLOSEST.md` — the 168 ranked by how few cells are not PRESENT, and the work each still needs
- `SENSE-SUMMARY.md` — the per-sense counts
- `REPLAY.md` — the headless play
- `play-session.json` — the numbers the replay quotes
- `shots/01-loader-or-splash.png` through `shots/05-console-where.png` — this pass's frames, cited in REPLAY.md
- `shots/01-loading-trail.png`, `04-world-first.png`, `07-after-chord.png`, `09-escape.png`, `11-console-where.png`, `12-guide-center-click.png`, `13-end.png`, `25-realms.png`, and `shots/play-log.json` were already on exo in `5109070`, from a different session. This grade does not cite them.

## What this does not do

It does not patch demo345. It does not stamp NF_SHIP_EE. It does not push to nova-fox. It does not treat the 129-row census (26/129 in the cadence tip) as a score out of 168. It does not restore the Whistler stop or the scent-pad Sets; those removals stay intentional, and the flicker pad exemption is not listed as missing work.

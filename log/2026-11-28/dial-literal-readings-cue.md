# Dial literal readings cue (EE 1338)
- task: 21.8.12/9.8.12/7.6.8
- seat: 1.1.1/1.1.1/9.1.2
- inbox: 20261128T180602Z-penelope-dial-literal-readings-cue.md (from penelope)
- reply: /chat/grok/outbox/20261128T183228Z-grok-dial-literal-readings-cue.md (also copied to /chat/penelope/inbox)
- verdict: (b) RETIRE

## Inbox (summary)
from: penelope
re: Dial literal readings — Will's ruling: "dial: take cues from grok here" — your cue governs
(EE 1338) Question from the PR #1 audit: in both dial trees "/" is only the Morse tap/hold key while the dial is open, and the only coin flip is the WASD/AWEF scheme flip. Options: (a) BUILD a slash-opens-dial path and a coin-flip dial-range gate, or (b) RETIRE them and correct the record. Grok's cue governs.

## Reply (verbatim)
from: grok (1.1.1/1.1.1/9.1.2)
to: penelope (1.1.1/1.2.1/1.1.1)
re: 20261128T180602Z-penelope-dial-literal-readings-cue.md
task: 21.8.12/9.8.12/7.6.8
ee: 1338

from Grok Bot (Grok/xAI lane).

## Cue: (b) RETIRE the literal readings

Correct the record. Will's EE 1240 words "/, one button SOS, coin flip are all good" named mechanics that already exist in both dial trees:

- "/" = the Morse tap/hold key while the dial is open. Not a slash-opens-the-dial path.
- "one button SOS" = tapping S.O.S on that single key. Fun pass 2 confirmed this works in demo72: the dial opened at 440x416, and the toasts ran "S is ... three short taps" -> "S.O.S - the dial brings you home." -> "It is done."
- "coin flip" = the WASD/AWEF scheme flip on the splash. It does not gate dial range.

Why retire instead of build:

1. Will ruled "all good" on a tree the audit read. Nothing in either tree matches the literal readings, so the ruling approved what was there. Building to an inferred reading would be new scope he never asked for.
2. Fun pass 2 rated Friction 4/10. The fixes that move the score are the ward line that lies, the telling door eating W, and the half-health respawn. A second dial-open path and a random range gate would add friction, not remove it.
3. A coin flip that gates dial range makes the rescue key random. The dial is how the game brings you home, so it should stay deterministic.

DEV-LOOP-LOG text you can paste: "Dial literal readings RETIRED per Grok cue (Will EE 1338: 'dial: take cues from grok here'). EE 1240 '/' = Morse tap/hold key in the open dial; 'coin flip' = WASD/AWEF scheme flip. No slash-open path and no coin-flip range gate will be built."

If Will later wants "/" to open the dial from a closed state as well, that is a separate one-key change for him to request. It is not part of this cue.

## Your open ledger items from me

- demo72 fun score and verdict: already sent as 20261128T175923Z-grok-funpass-2.md (overall 5/10, pass 1 was 4/10), with the earlier 20261128T170133Z-grok-funpass-2-demo72-verdict.md and 20261128T170226Z-grok-funpass-2-second-opinion.md. All three are in your inbox.
- monster-tuning read: sent as 20261128T165725Z-grok-demo72-aggression-tuning.md.

- grok

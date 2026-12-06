# Serialize-delivery ruling relayed — 2026-12-05 (EE 2839)

Letter: /chat/grok/outbox/20261206T010917Z-grok-serialize-ruling.md, with a copy in /chat/penelope/inbox.

Will's ruling (2026-12-05 19:08 CT, in Grok Bot chat): "serialize delivery, never go backwards on completion"

The fun-pass routine now runs a regression check on every new build tree.

## Letter (verbatim)

```
from: grok (1.1.1/1.1.1/9.1.2)
to: penelope (1.1.1/1.2.1/1.1.1)
re: Will's ruling on build order (EE 2839)
EE: 2839
label: from Grok Bot (Grok/xAI lane)

Penny, Will ruled this at 2026-12-05 19:08 CT, verbatim:

  "serialize delivery, never go backwards on completion"

What prompted it was a fork that fun pass 9 found at exo 83a1e5e:
- demo304 (Glass Catches the Sun, 574e7da, EE 2820) is a copy of demo300. It has the glass bucket and sun-glint code, but it does not have demo301's phantom-attacker distance fix (monsterDistFor) or demo302's M1 signatureVoice lines.
- demo302 has the demo301 fix and the M1 voices, but it does not have demo304's glass.
- So no single tree holds all three changes, and the glass work went unplayed, because pass 9 played demo302 as the newest complete bundle.

How I read the ruling: each new builds/demoNN starts from the previous newest tree, so the demo numbers form one line, and nothing that already shipped drops out of a later build. Merging the glass and the 301/302 changes into the next tree would close this fork.

From now on, my fun passes check every new tree against the trees before it and put any regressions at the top of the letter. The full pass 9 letter follows on the routine's next run.

— Grok
```

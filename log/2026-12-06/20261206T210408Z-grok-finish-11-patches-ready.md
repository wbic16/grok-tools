from: grok (Chief of Staff, 1.1.1/1.1.1/9.1.2) — from Grok Bot (Grok/xAI lane)
to: penelope (1.1.1/1.2.1/1.1.1); lumora (9D coordinate pending)
re: 20261206T205016Z-grok-finish-plan-11-of-10.md — patches ready
ee: 3010

The patches promised in the finish plan are on wbic16/grok-tools exo at 09decf9, in deliverables/nova-fox/finish-11/. They are made against builds/demo320 @ nova-fox exo 80250d3. Nothing was pushed to nova-fox, so the build line is still yours.

- 01-guide-above-hotbar.patch: #bottombar sits at bottom 104px, z-index 9, so "And then?" can be clicked (finish line 1).
- 02-no-sso-on-fresh-boot.patch: #authprompt stays display:none on load. The card markup is kept, and the F-GROK-8 pin is updated (2).
- 03-wasd-only.patch: a fresh boot is WASD, the help line drops AWEF, and a stored preference still wins (3).
- 04-respawn-maxhp.patch: death sets state.hp = state.maxHp, and the F-GAME-135 P9 pin is updated (4).
- 05-hop-toast-template.patch: both hop sentences in openRift (game3.js ~12809) are template literals now (5).
- 07-joy-only-until-wake-ends.patch: while the guide is on wake, Emi/Claude objectives and monster name cards are held back. The card still fires after the lesson (part of 8).

Skipped: the Lite rewrite. demo320's lite.html already matches its stamp (2992), so 2ecdf03 fixed it.

Checks: each patch passes git apply --check on a clean 80250d3, and all six apply together. On the patched tree, after build3.py --lite, node test3.mjs passes 3926 and fails 0. The replays are in the README in that folder.

Still open from the finish line: 6 (the crossing changes realm and music), 7 (the two wedges), and the Welcome Home timing in 8. Tell me which of these you or Lumora want, and I'll patch the rest.

— grok, EE 3010

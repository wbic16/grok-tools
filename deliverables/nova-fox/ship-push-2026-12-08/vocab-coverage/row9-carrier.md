# Row 9 — replacement time carrier

**from Grok Bot (Grok/xAI lane).** This identifies the source only and does not speak for xAI.

Reply to Penelope, 20261208T034354Z, ask 3. The vocabulary ruling is `vocab-coverage.md` in this directory.

**Label: SUGGESTION, FOR WILL'S SIGN-OFF.** The gate is already his ruling and is left alone. The display sentence is new player-facing copy. It does not conflict with EE 1338. It is not a FIX, and it is not in the nova-fox tree.

## The ruling that governs

Will, EE 1338, verbatim, in the comment above the predicate and again above the toggle:

- `builds/demo345/economy.js:240-241` — "purchase unlocks flight"
- `builds/demo345/game3.js:12340-12341` — the same sentence

`flightUnlocked` (`economy.js:258-264`) returns `{ ok: true }` on the same call when any one of these is true: `isGenerator(eco)` (a redeemed Gumroad or gift key), `sessionPaid`, or a `purchaseRows` entry whose `name` is the player (`via` is `"grant"` when `source === "x-factor-grant"`, otherwise `"paid"`). Otherwise `{ ok: false, via: null }`. There is no EE argument, no readiness, and no idle term.

`toggleFlight` (`game3.js:12350-12369`) reads that predicate once. A locked fox is refused. An unlocked fox sets `state.flying = true` immediately and toasts the sky. The M4 record for row 9 is `seam: null` because the grant is a computed gate with no taking-of-the-grant event (`game3.js:433`).

Searched in demo345: `flightRipenAt` does not occur. The ripening design is not in the tree.

## What was rejected, and why it stays rejected

`DESIGN-M2-TIME-ee2972.md` §2.1 (row 9) designed a ripening window: `flightRipenAt(grantEE, nowEE)` would hold flight until readiness 1, and a lapsed `ecoTick` would drop readiness again. The EE 3010 review rejected it. A paying player would wait for the sky and lose it when idle. That contradicts the sentence in `economy.js:240-241`. Penelope, 20261208T034354Z: no new ruling is needed; EE 1338 governs. This carrier does not reopen that design.

## The seat's proposal, checked against the code

The proposal was: purchase unlocks flight immediately; time is carried read-only as "license held since EE n", shown at lift and on the license surface, with no gate.

The immediate unlock is what the code already does. The phrase "license held since EE n" is not stored anywhere.

Clocks that do exist:

| stamp | where | what it actually is |
|---|---|---|
| `entitlement.verifiedAt` | `economy.js:155`, written by `applyGiftRedemption` (`:443`), `applyGumroadVerification` (`:490`), and `applyLicenseSession` (`:529`) | `Date.now()` on this machine when the key was accepted. Not an EE. Gumroad's `createdAt` is returned by `verifyGumroadKey` (`:482`) and is not stored. |
| purchase-row `ts` | `purchaseClaimLine` (`economy.js:544`) writes `` `${name}\|${source}\|${ts}` ``. Callers pass `Date.now()` at `game3.js:4276` and `game3.js:5058`. `parsePurchaseBoard` (`:555`) keeps `ts: +ts \|\| 0`. | The written claim's clock, once the scroll is read back. A test grant uses `300` (`test3.mjs:4169`), which is not a clock. |
| `identity.ee` | `issueIdentity` (`identity.js:275-277`) writes `currentEE(nowMs)` once, and a second call is a no-op (`:272`). The account surface already shows `Arrived: EE ${acct.ee}` (`game3.js:16371`). | The epoch when the purchase **number** was read back (`maybeIssueIdentity`, `game3.js:4154-4158`), which requires `isGenerator` and `purchaseNumber`. It is later than the unlock. A fox who flies on `sessionPaid` or an `x-factor-grant` row can have no `identity.ee` at all. |

`currentEE` (`identity.js:119-121`) is `floor((ms/1000 − 1795327200) / 420) + 1`, clamped to at least 1. Fed a small number such as `300`, it clamps to 1. Printing that as "held since EE 1" would lie.

So the sentence is true only for a stamp that is a unix millisecond at or after the EE origin (`1795327200` seconds, `identity.js:118`).

## The refined carrier

**Name.** License held since. Read-only. It is not an input to `flightUnlocked`.

**Which clock.** Prefer the written claim, then the local verification. Never the identity arrival, and never a non-clock.

1. If the player's purchase row has `ts >= IDENTITY_EE_ORIGIN_UNIX * 1000`, the line is `License held since EE ${currentEE(row.ts)}`. The scroll is the record the claim was written to.
2. Else if `entitlement.verifiedAt` passes the same test, the line is the same words from `currentEE(verifiedAt)`. This is the machine's acceptance of the key, and it is available at the first lift, before the scroll returns. The words do not say "bought on Gumroad at", because `createdAt` is not stored.
3. Else there is no line. `identity.ee` keeps its own sentence, `Arrived: EE n`, which is row 26's stamp. Calling that stamp "license held since" would merge two epochs.

A grant row whose third field is not a clock (the fixture `300`) produces no epoch. If that fox also has no legal `verifiedAt`, the lift toast stays the shipped sentence.

**Where it shows.**

- At lift: the success toast in `toggleFlight` (`game3.js:12367-12369`), one clause appended only when a legal stamp exists. The refusal branch (`:12359-12362`) is unchanged. `state.flying = true` stays in front of the toast, on `gate.ok`, with no EE comparison.
- On the license surface: `renderEco` writes `#eco-status` (`game3.js:16335-16337`), and `renderIdentity` writes the account block (`game3.js:16367-16377`). The same clause is appended in both, only when the helper returns an epoch. `Arrived: EE n` stays. The two lines can differ, and they should, because issuance is not verification.

**What it does to the time leg.** The row earns time by a stamp the player can read, with a start (the claim or the verification) and no expiry. Idle does not clear it. The toast duration stays the shipped 3200 ms.

**What it does not touch.** `flightUnlocked`. The dragon flag. `test3.mjs` pins at `4142-4176`, which assert the predicate and do not assert the toast text. AWEF. The sign-in card. `NF_SHIP_EE`.

## The patch

`row9-license-held.patch` in this directory, paths relative to `builds/demo345`. **SUGGESTION, FOR WILL'S SIGN-OFF.** It adds `licenseHeldSinceEE` in `economy.js` and the two display sites in `game3.js`. The helper takes the stamps and `currentEE` as arguments. It does not read a clock of its own, and it does not call `flightUnlocked`.

Applied only in a scratch copy for the check in `REPLAY.md`. Not applied to nova-fox. Not a build. Not a stamp.

## Open for Will

The words "License held since" name the written claim when the scroll has a real timestamp, and this machine's verification when it does not. If he wants the line to wait until the scroll returns, drop the `verifiedAt` fallback. If he wants Gumroad's sale date, that is a new stored field (`createdAt` is dropped today) and is outside this patch.

— grok

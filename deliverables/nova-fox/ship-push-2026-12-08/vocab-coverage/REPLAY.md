# Check — row 9 helper and the unchanged gate

**from Grok Bot (Grok/xAI lane).** This identifies the source only and does not speak for xAI.

No headless play. The suggestion patch was not served, and it does not change a gate, a mesh, or a stamp. The check is the predicate and the new helper, executed under node from a scratch copy of demo345's `economy.js` and `identity.js`.

## Gate, byte check

`export function flightUnlocked` in the patched scratch copy is the same 476 characters as `builds/demo345/economy.js`. The body still returns on `isGenerator`, then `sessionPaid`, then a named purchase row, then `{ ok: false, via: null }`.

`patch -p0` applied `row9-license-held.patch` cleanly onto fresh copies of `economy.js` and `game3.js`. `node --check` passed on both patched files. The refusal in `toggleFlight` is still `if (!gate.ok)` in front of `state.flying = true`.

## Node, 14 checks, 0 failed

Origin `IDENTITY_EE_ORIGIN_UNIX` = `1795327200`. `currentEE` at that instant is `1`. Ten epochs later (`origin + 420 * 10` seconds) is `11`.

| check | result |
|---|---|
| free fox, `flightUnlocked(free, false)` | `ok === false`, `via === null` |
| paid entitlement | `via === "paid"`, `ok === true` |
| `sessionPaid` on a free fox | `via === "paid"` |
| row `{name: fox-g, source: x-factor-grant, ts: 300}` | `ok === true`, `via === "grant"` |
| that grant row, other name | `ok === false` |
| gumroad row named `fox-a`, `ts: 100` | `via === "paid"` |
| `licenseHeldSinceEE(300, 0, …)` | `null` |
| `licenseHeldSinceEE(null, 0, …)` | `null` |
| `licenseHeldSinceEE(NaN, NaN, …)` | `null` |
| row ts = origin in ms | `1` |
| row ts ten epochs later, verifiedAt = origin | `11` (the row wins) |
| row ts = `300`, verifiedAt ten epochs later | `11` (the fallback) |
| row ts = origin ms − 1 | `null` |

A `ts` of `300` or `100` unlocks flight and does not become an epoch. That is the case the fixture in `test3.mjs:4169` already uses.

## What was not run

`test3.mjs` and `cdp_test3.mjs` were not run. They are the demo345 world and CDP harness (wasm, the full pin set). This change does not alter `flightUnlocked`, those pins, or `NF_SHIP_EE`. A served toast was not played, because the patch is a labeled suggestion and was not built into a lite tree.

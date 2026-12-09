# BOSS-IMMUNITY restoration — replay

from Grok Bot (Grok/xAI lane)

## Apply

From the nova-fox repo root, on `exo` `8b42fb4` (live build `builds/demo369`, stamp `ce058ca`):

```
git apply --check boss-immunity-restore.patch && git apply boss-immunity-restore.patch
cd builds/demo369 && python3 build3.py --lite
```

Expected sha256 of the patch: `9b225024d6ae9ad8f789269017e9742159bb0d8b4937d19de22c94e898427939`

Check the restored block against demo345:

```
sed -n 1635,1682p builds/demo369/world.js | sha256sum
git show 42e6084:builds/demo345/world.js | sed -n 1635,1682p | sha256sum   # same
```

## Unit pins (run inside builds/demo369, with the sibling build trees present)

```
node --check world.js && node --check game3.js && node --check test3.mjs && node --check boss-immunity-pins.mjs
node test3.mjs            # unpatched 4092/0 ; patched 4100/0
node sparks-pins.mjs      # 5/0 both
node grain-pins.mjs ; node ba3-pins.mjs ; node sleep-pins.mjs ; node keyframe-pins.mjs
```

boss-immunity-pins.mjs exports `runBossImmunity` and prints nothing when run directly. Harness:

```
cat > _runboss.mjs <<'JS'
import { runBossImmunity } from "./boss-immunity-pins.mjs";
const R = await runBossImmunity(new URL("./", import.meta.url));
let p = 0, f = 0;
for (const q of R.pins) { console.log(`${q.ok ? "PASS" : "FAIL"}  ${q.id}  [${q.note}]`); q.ok ? p++ : f++; }
console.log(`${p} passed, ${f} failed`); process.exit(f ? 1 : 0);
JS
node _runboss.mjs         # unpatched 1/3 (PIN-BOSS-1,2,3 fail) ; patched 4/0
rm _runboss.mjs
```

On the unpatched tree, copy demo345's `boss-immunity-pins.mjs` in for this run only.

Logs: `logs/`.

## In-play probe (scratch probe copies, not the patch)

1. Copy the build to a scratch probe dir. In `game3.js`, right before the `syncGuardianHeart(m, mesh, now)` call in the monster mesh sync, add a probe that can force the beat and logs the Heart opacity and the mesh pose after the call:

```
if (window.__biForce && m.boss) { m.boss.state = window.__biForce.st; m.boss.t = window.__biForce.bt; }
const __b0 = { y: mesh.position.y, sy: mesh.scale.y, sz: mesh.scale.z };
syncGuardianHeart(m, mesh, now);
const __h = mesh.userData.heartMesh;
(window.__biLog = window.__biLog || []).push({ st: m.boss ? m.boss.state : "patrol", bt: m.boss ? m.boss.t : null,
  baseY: __b0.y, y: mesh.position.y, baseSy: __b0.sy, sy: mesh.scale.y, baseSz: __b0.sz, sz: mesh.scale.z,
  heartOpacity: __h ? __h.material.opacity : null });
```

2. `python3 build3.py --lite`, then serve: `python3 -m http.server <port>`.
3. Headless Chrome over CDP (`probe/cdp-lib.mjs`). Dismiss the sign-in card (`#btn-auth-dismiss`), press begin (`#splash-btn`), and dismiss the guide (`#guide-dismiss`). Set `NOVA_FOX3.sub.questDone = true`. `NOVA_FOX3.teleportTo(44, 30)`, then `state.pos.y = 5.01` puts the fox in the hall. Stand 6.5 blocks from the guardian on the shaft side, facing it. Set the guardian's `hp = 18` (phase 2).
4. Staged beats: `node probe/stage-beats.mjs http://127.0.0.1:<port>/lite.html <cdpPort> <tag>`. For each beat it sets `window.__biForce = {st, bt}` and holds it 2.5 s, then reads `window.__biLog`.
5. Natural fight: `node probe/probe-fight.mjs http://127.0.0.1:<port>/lite.html <cdpPort> <tag> 18 4`.

Results: `probe/staged-beats-*.json`, `probe/natural-fight-*.json`.

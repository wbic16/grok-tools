// Scratch probe: stages the guardian's boss.state for ~700 ms per beat inside the running game
// (probe copies only), reads every render frame's Heart opacity and mesh pose from the probe log.
import { launch, sleep } from "./cdp-lib.mjs";
import { writeFileSync, mkdirSync } from "node:fs";
const [,, url, port, tag] = process.argv;
const out = `sb-${tag}`; mkdirSync(out, { recursive: true });
const c = await launch(+port);
await c.send("Page.navigate", { url });
for (let i = 0; i < 60; i++) { await sleep(1000); if (await c.evalJs("!!(window.NOVA_FOX3 && NOVA_FOX3.state)").catch(() => false)) break; }
await sleep(2000);
await c.evalJs(`(() => { const b = document.getElementById('btn-auth-dismiss'); if (b) b.click(); })()`);
await sleep(800);
await c.evalJs(`(() => { const b = document.getElementById('splash-btn'); if (b) b.click(); if (window.__splashDismiss) window.__splashDismiss(); })()`);
await sleep(1500);
await c.evalJs(`NOVA_FOX3.sub.questDone = true`);
await c.evalJs(`(() => { const d = document.getElementById('guide-dismiss'); if (d) d.click(); })()`);
await c.evalJs(`(() => { const S = NOVA_FOX3; S.teleportTo(44, 30); S.state.pos.y = 5.01; })()`);
await sleep(4000);
// place fox 6.5 blocks from guardian on the shaft side, facing it
await c.evalJs(`(() => { const S = NOVA_FOX3; const g = S.sub.monsters.find(m => m.kind === 'guardian');
  g.hp = 18;
  const gxw = g.px * 2 + 1.5, gzw = g.py * 2 + 1.5;
  const dx = 44.5 - gxw, dz = 30.5 - gzw, L = Math.hypot(dx, dz) || 1;
  S.state.pos.set(gxw + dx / L * 6.5, 5.01, gzw + dz / L * 6.5); S.state.vel.set(0, 0, 0);
  S.state.yaw = Math.atan2(-(gxw - S.state.pos.x), -(gzw - S.state.pos.z)); S.state.pitch = -0.05; })()`);
await sleep(1500);
const beats = [["patrol", 0], ["stalk", 0], ["telegraph", 0], ["slam", 0], ["exposed", 0], ["wind", 0], ["rush", 0], ["rush", 1], ["rush", 2], ["rush", 3]];
const results = [];
for (const [st, bt] of beats) {
  await c.evalJs(`window.__biLog = []`);
  // hold the beat: rewrite boss.state/t every animation frame for 900 ms
  await c.evalJs(`window.__biForce = { st: "${st}", bt: ${bt} }; new Promise((res) => { const g = NOVA_FOX3.sub.monsters.find(m => m.kind === "guardian");
    const end = performance.now() + 2500;
    const step = () => { if (!g.boss) g.boss = { state: "${st}", t: ${bt} }; g.boss.state = "${st}"; g.boss.t = ${bt};
      if (performance.now() < end) requestAnimationFrame(step); else res(true); };
    step(); })`);
  const log = await c.evalJs(`(window.__biLog || []).map(x => ({ st: x.st, bt: x.bt, op: x.heartOpacity, dy: x.y - x.baseY, sy: x.sy / x.baseSy, sz: x.sz / x.baseSz }))`);
  const f = `${out}/${st}-t${bt}.png`;
  await c.shot(f);
  const tail = log.slice(-8);
  const last = log[log.length - 1];
  results.push({ beat: `${st} t${bt}`, frames: log.length, tail, last, file: f });
  console.log(tag, `${st} t${bt}`, "frames", log.length, "last", last ? JSON.stringify({ op: +last.op.toFixed(3), dy: +last.dy.toFixed(3), sy: +last.sy.toFixed(3), sz: +last.sz.toFixed(3) }) : null);
}
writeFileSync(`${out}/beats.json`, JSON.stringify(results, null, 1));
c.close();

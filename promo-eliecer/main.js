import { buildPath, headAt, posAt } from './geom.js';
import { segs, ROW0, ROW, IX } from './drawing.js';
import { prepare, drawLine } from './ink.js';
import { makePaper, drawPaper, vignette } from './paper.js';
import { DUR, VO, SUBS, AREAS, CAM, T, WORDS } from './timeline.js';
import { clamp, lerp, ss } from '/core/lib.js';
const q = new URLSearchParams(location.search), W = 1080, H = 1920, ctx = document.getElementById('c').getContext('2d');
await Promise.all(['700 60px Caveat', '500 60px Caveat', '90px Sacramento'].map(f => document.fonts.load(f, 'áéñ¿8')));
const P = prepare(buildPath(segs(T))), paper = makePaper();

function camAt(t) {
  let i = 0; while (i < CAM.length - 2 && t > CAM[i + 1].t) i++;
  const a = CAM[i], b = CAM[i + 1], u = ss((t - a.t) / (b.t - a.t));
  let fx = 0, fy = 0, s = 0; for (let j = -11; j <= 8; j++) { const g = Math.exp(-((j + 1.5) ** 2) / 40), p = posAt(P, headAt(P, t + j * .05)); fx += p[0] * g; fy += p[1] * g; s += g; }
  const f = lerp(a.f, b.f, u);
  return { cx: lerp(lerp(a.x, b.x, u), fx / s, f), cy: lerp(lerp(a.y, b.y, u), fy / s, f), k: Math.exp(lerp(Math.log(a.z), Math.log(b.z), u)), r: lerp(a.r || 0, b.r || 0, u) * Math.PI / 180 };
}
const toScreen = cam => { const c = Math.cos(-cam.r), s = Math.sin(-cam.r); return (x, y) => { const px = (x - cam.cx) * cam.k, py = (y - cam.cy) * cam.k; return [W / 2 + c * px - s * py, H / 2 + s * px + c * py]; }; };

// textos escritos sobre el papel (se mueven con la cámara)
const INKTXT = [
  { id: 'name', text: 'Eliecer Calderón', x: 0, y: 500, font: '150px Sacramento', bold: 3.2, t: 3.0, d: 1.1 },
  { id: 'deg', text: 'Licenciado en Derecho', x: 0, y: 582, font: '700 58px Caveat', t: 3.3, d: .6, a: .85 },
  ...AREAS.map((a, i) => ({ id: 'area' + i, text: a.name, x: 1700 + IX + 140, y: ROW0 + i * ROW + 34, font: '700 112px Caveat', align: 'left', t: a.t - .05, d: .32 })),
  { id: 'wa', text: 'Escríbale hoy por WhatsApp', x: 0, y: 726, font: '700 70px Caveat', t: 23.9, d: .8 },
  { id: 'num', text: '8823 5433', x: 0, y: 885, font: '700 178px Caveat', t: 25.75, d: 3.6 },
];
function box(o, M) { ctx.save(); ctx.font = o.font; const w = ctx.measureText(o.text).width, size = +o.font.match(/(\d+)px/)[1]; ctx.restore(); const x0 = o.align === 'left' ? o.x : o.x - w / 2; return { w, size, x0 }; }
function writeText(o, t, cam) {
  if (t < o.t) return; const { w, size, x0 } = box(o); const u = clamp((t - o.t) / o.d);
  ctx.save(); const c = Math.cos(-cam.r) * cam.k, s = Math.sin(-cam.r) * cam.k, p = toScreen(cam)(x0, o.y); ctx.setTransform(c, s, -s, c, p[0], p[1]);
  ctx.beginPath(); ctx.rect(-40, -size * 1.2, (w + 80) * u, size * 2); ctx.clip();
  ctx.font = o.font; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(244,239,228,.92)'; ctx.lineWidth = 20; ctx.filter = 'blur(4px)'; ctx.strokeText(o.text, 0, 0); ctx.filter = 'none';
  ctx.fillStyle = ctx.strokeStyle = `rgba(29,26,23,${o.a || .93})`; if (o.bold) { ctx.lineWidth = o.bold; ctx.strokeText(o.text, 0, 0); } ctx.fillText(o.text, 0, 0); ctx.restore();
}
const SY = 1385, SL = 84;
function subtitle(v, t) {
  if (t < v.t0 || t > v.t1 + .3) return; ctx.save(); ctx.font = '700 84px Caveat'; ctx.textAlign = 'center'; ctx.globalAlpha = 1 - clamp((t - v.t1) / .3);
  const n = v.text.join('').length; let done = 0;
  v.text.forEach((l, i) => { const w = ctx.measureText(l).width, d = .1 + n * .013, u = clamp(((t - v.t0) / d * n - done) / l.length); done += l.length; if (u <= 0) return;
    ctx.save(); ctx.beginPath(); ctx.rect(505 - w / 2 - 30, SY + i * SL - 95, (w + 60) * u, 140); ctx.clip();
    ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(244,239,228,.95)'; ctx.lineWidth = 24; ctx.filter = 'blur(4px)'; ctx.strokeText(l, 505, SY + i * SL); ctx.filter = 'none'; ctx.fillStyle = 'rgba(29,26,23,.93)'; ctx.fillText(l, 505, SY + i * SL); ctx.restore(); });
  ctx.restore();
}
function penShadow(tip, k) { ctx.save(); ctx.filter = 'blur(9px)'; ctx.fillStyle = 'rgba(60,45,30,.20)'; ctx.beginPath(); ctx.moveTo(tip[0], tip[1]); ctx.lineTo(tip[0] + 190 * k, tip[1] + 330 * k); ctx.lineTo(tip[0] + 260 * k, tip[1] + 290 * k); ctx.fill(); ctx.restore(); }
window.render = t => {
  let cam = camAt(t); if (q.get('cam')) { const c = q.get('cam').split(',').map(Number); cam = { cx: c[0], cy: c[1], k: c[2], r: 0 }; }
  const all = q.has('all'), M = toScreen(cam), head = all ? P.N - 1 : headAt(P, t);
  drawPaper(ctx, paper, cam, W, H); drawLine(ctx, P, head, M, cam.k, W, H);
  for (const o of INKTXT) writeText(o, all ? 99 : t, cam);
  vignette(ctx, W, H, .1);
  if (!all && head < P.N - 1) penShadow(M(...posAt(P, head)), cam.k);
  if (!all) for (const v of SUBS) subtitle(v, t);
};
window.TEXTS = t => {
  const out = [], cam = camAt(t), M = toScreen(cam);
  for (const o of INKTXT) if (t >= o.t) { const b = box(o), a = M(b.x0, o.y - b.size * .7), z = M(b.x0 + b.w, o.y + b.size * .2); if (z[0] > 0 && a[0] < W && z[1] > 0 && a[1] < H) out.push({ id: o.id, text: o.text, x0: a[0], y0: a[1], x1: z[0], y1: z[1] }); }
  return out;
};
const track = []; for (let t = 0; t <= DUR; t += .005) { const h = headAt(P, t), i = Math.floor(h), p = toScreen(camAt(t))(...posAt(P, h)); track.push([+t.toFixed(3), t < P.T[P.N - 1] ? Math.round(P.V[i]) : 0, +(p[0] / W).toFixed(3)]); }
window.EV = [{ t: 0, type: 'track', data: track }, ...VO.map(([id, t]) => ({ t, type: 'vo', id })), ...AREAS.map((a, i) => ({ t: a.t, type: 'area', i })), { t: P.T[P.accent[0]], type: 'check' }, { t: P.T[P.accent[1]], type: 'checkend' }, { t: T.cta[1], type: 'ctaend' }];
window.DUR = DUR; window.READY = true;

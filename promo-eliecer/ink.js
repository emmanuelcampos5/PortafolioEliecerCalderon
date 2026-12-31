// Línea de tinta: polígono con presión según la velocidad, sangrado suave y un único tramo de acento (el visto azul)
import { vnoise, clamp, lerp } from '/core/lib.js';
const PAPER = [244, 239, 228], INK = [29, 26, 23], BLUE = [31, 95, 176];
export function prepare(P) {
  const { N, S, V, SEG, segs } = P; P.WID = new Float64Array(N); P.COL = new Uint8Array(N);
  const ci = segs.findIndex(s => s.id === 'check'), r = P.range[ci]; let a = -1, b = -1;
  for (let i = r[0]; i <= r[1]; i++) { const lx = P.X[i] + 1700, ly = P.Y[i] - 2600; if (a < 0 && Math.hypot(lx + 60, ly - 180) < 5) a = i; if (a > 0 && b < 0 && Math.hypot(lx - 390, ly + 120) < 5) b = i; }
  P.accent = [a, b];
  for (let i = 0; i < N; i++) {
    const id = segs[SEG[i]].id, base = id === 'face' ? 9.5 : 9;
    const u = a > 0 ? Math.min(clamp((i - a) / 8), clamp((b + 40 - i) / 40)) : 0;
    P.WID[i] = base * (.72 + .55 * Math.exp(-V[i] / 1500)) * (1 + .14 * (vnoise(S[i] / 14 + 7) - .5)) * (1 + .9 * u);
    P.COL[i] = Math.round(u * 20);
  }
  return P;
}
const col = q => { const u = q / 20; return `rgb(${[0, 1, 2].map(j => Math.round(lerp(PAPER[j], lerp(INK[j], BLUE[j], u), .95))).join(',')})`; };
let halo;
export function drawLine(ctx, P, head, M, k, W, H) {
  const n = Math.min(P.N - 1, Math.floor(head)); if (n < 2) return;
  const sx = new Float32Array(n + 1), sy = new Float32Array(n + 1), kw = Math.max(k, .9);
  for (let i = 0; i <= n; i++) { const p = M(P.X[i], P.Y[i]); sx[i] = p[0]; sy[i] = p[1]; }
  const vis = i => sx[i] > -80 && sx[i] < W + 80 && sy[i] > -80 && sy[i] < H + 80;
  const runs = []; let cur = null;
  for (let i = 0; i <= n; i++) { if (!vis(i)) { cur = null; continue; } if (cur && P.COL[cur.a] !== P.COL[i]) { cur.b = i; cur = null; } if (!cur) { cur = { a: i, b: i }; runs.push(cur); } cur.b = i; }
  const w = i => P.WID[i] * kw * .5 * (.7 + .3 * clamp((n - i) / 8));
  function pass(g, sc) {
    for (const r of runs) {
      g.fillStyle = g.strokeStyle = col(P.COL[r.a]); g.lineCap = g.lineJoin = 'round';
      // tramos cortos con ancho variable, unidos con remate redondo
      for (let i = r.a; i < r.b; i += 3) { const e = Math.min(r.b, i + 3); g.lineWidth = w(i) * 2 * sc; g.beginPath(); g.moveTo(sx[i], sy[i]); for (let j = i + 1; j <= e; j++) g.lineTo(sx[j], sy[j]); g.stroke(); }
    }
  }
  halo ??= Object.assign(document.createElement('canvas'), { width: W, height: H });
  const h = halo.getContext('2d'); h.clearRect(0, 0, W, H); pass(h, 1.35);
  ctx.save(); ctx.globalAlpha = .22; ctx.filter = 'blur(2.5px)'; ctx.drawImage(halo, 0, 0); ctx.restore();
  pass(ctx, 1);
}

// Cartel suizo en movimiento. 120 pulsos/min: todo llega en múltiplos de 0,25 s.
import { clamp, lerp } from '/core/lib.js';
const W = 1080, H = 1920, L = 72, CW = 936, ctx = document.getElementById('c').getContext('2d');
const PAGE = '#F1F0EC', INK = '#111111', BLUE = '#1F46D6', GRID = '#DFDDD6', GREY = '#6A6963';
const words = await (await fetch('voice/words_es.json')).json();
const photo = await new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = 'foto.jpg'; });
await Promise.all([500, 600, 800].map(w => document.fonts.load(`${w} 60px Archivo`, 'áéíóñ78')));
// curva exacta cubic-bezier(.7,0,.2,1)
const bz = x => { x = clamp(x); let a = 0, b = 1; for (let i = 0; i < 24; i++) { const m = (a + b) / 2, u = 1 - m; (3 * u * u * m * .7 + 3 * u * m * m * .2 + m * m * m < x) ? a = m : b = m; } const m = (a + b) / 2, u = 1 - m; return 3 * u * m * m + m * m * m; };
const snap = (t, land, d = .5) => bz((t - land + d) / d);

export const VO = { v1: .25, v2: 4.0, v3: 7.6, v4: 17.0, v5: 19.6, v6: 23.1, v7: 25.6, v8: 28.25, v9: 30.5 };
const DUR = 37;
const w = (id, i) => VO[id] + words[id][i][1];

// cámara: páginas de 1080×1920; el salto termina justo en el tiempo
const PAN = [[0, 0, 0], [7.5, 1, 0], [11.5, 1, 1], [17, 2, 1], [19.5, 3, 1], [23, 4, 1], [25.5, 4, 2]];
function cam(t) { let x = 0, y = 0; for (let i = 1; i < PAN.length; i++) { const u = snap(t, PAN[i][0]); x += (PAN[i][1] - PAN[i - 1][1]) * u; y += (PAN[i][2] - PAN[i - 1][2]) * u; } return [x * W, y * H]; }

// el módulo azul: [llega, x, y, ancho, alto]
const ROW0 = 262, ROWH = 168;
const areas = ['Penal', 'Civil', 'Comercial', 'Administrativo', 'Familia', 'Laboral', 'Constitucional'];
const PANEL = [L, 236, CW, 960];
const font = (s, wt = 800) => { ctx.font = `${wt} ${s}px Archivo`; ctx.letterSpacing = s >= 90 ? `${-s * .025}px` : '0px'; };
font(168); const dotX = L + ctx.measureText('claras').width + 14;
const MOD = [
  [0, 0, 0, W, H], [.75, 636, 1090, 372, 372], [2.5, dotX, 890, 40, 40], [4.0, ...PANEL], [4.5, L, 236, 132, 132],
  [7.5, 744, 866, 264, 264], [10.0, L, 1452, CW, 24],
  ...areas.map((_, i) => [11.5 + i * .5, L, ROW0 + i * ROWH, CW, ROWH]), [15.25, L, ROW0 + 6 * ROWH + ROWH - 24, CW, 24],
  [17, 744, 250, 264, 264], [19.5, 744, 538, 264, 264], [23, 744, 826, 264, 264],
  [25.5, L, 236, CW, 590], [27.0, L, 850, CW, 590], [28, 0, 0, W, H],
];
function mod(t) { let r = MOD[0].slice(1); for (let i = 1; i < MOD.length; i++) { const row = MOD[i], d = i >= 8 && i <= 13 ? .25 : .5, u = snap(t, row[0], d); if (u <= 0) break; r = r.map((v, k) => lerp(v, row[k + 1], u)); } return r; }

// textos: página, posición, palabras con su tiempo de entrada; t1 = salida hacia arriba
const say = (id, a, b, txt) => { const T = txt.split(' '); return T.map((x, i) => [x, w(id, a + i) - .06]); };
const all = (txt, t) => txt.split(' ').map((x, i) => [x, t + i * .06]);
const TX = [
  { id: 'a1', p: [0, 0], x: L, y: 420, s: 168, k: [['Un', -.5], ['asunto', -.5]], t1: 3.5 },
  { id: 'a2', p: [0, 0], x: L, y: 590, s: 168, k: [['legal', w('v1', 2)], ['exige', w('v1', 3)]], t1: 3.5 },
  { id: 'a3', p: [0, 0], x: L, y: 760, s: 168, k: [['respuestas', w('v1', 4)]], t1: 3.5 },
  { id: 'a4', p: [0, 0], x: L, y: 930, s: 168, k: [['claras', w('v1', 5)]], t1: 3.5 },
  { id: 'n1', p: [0, 0], x: L, y: 1352, s: 176, k: [['Eliecer', w('v2', 0) - .02]] },
  { id: 'n2', p: [0, 0], x: L, y: 1508, s: 176, k: [['Calderón', w('v2', 1)]] },
  { id: 'n3', p: [0, 0], x: L, y: 1580, s: 48, wt: 600, k: all('Abogado en Costa Rica', 4.75) },
  { id: 'g7', p: [1, 0], x: L - 44, y: 1130, s: 1260, k: [['7', 7.5]], d: .5 },
  { id: 'g8', p: [1, 0], x: L, y: 1262, s: 104, k: say('v3', 1, 0, 'áreas del derecho.') },
  { id: 'g9', p: [1, 0], x: L, y: 1408, s: 104, k: all('Un solo abogado.', 9.75) },
  ...areas.map((a, i) => ({ id: 'r' + i, p: [1, 1], x: L + 28, y: ROW0 + i * ROWH + 122, s: 116, k: [[a, 11.25 + i * .5]] })),
  ...[['1', 17, 'v4'], ['2', 19.5, 'v5'], ['3', 23, 'v6']].map(([n, t], i) => ({ id: 'p' + n, p: [2 + i, 1], x: L - 24, y: 930, s: 960, k: [[n, t]], d: .5 })),
  { id: 's1', p: [2, 1], x: L, y: 1190, s: 142, k: [['Escucha', 17]] }, { id: 's1b', p: [2, 1], x: L, y: 1336, s: 142, k: [['los', 17.25], ['hechos.', 17.25]] },
  { id: 's2', p: [3, 1], x: L, y: 1190, s: 142, k: [['Explica', 19.75], ['sus', 19.75]] }, { id: 's2b', p: [3, 1], x: L, y: 1336, s: 142, k: [['opciones', 20]] }, { id: 's2c', p: [3, 1], x: L, y: 1482, s: 142, k: [['y', 20.25], ['el', 20.25], ['costo.', 20.25]] },
  { id: 's3', p: [4, 1], x: L, y: 1190, s: 142, k: [['Usted', 23]] }, { id: 's3b', p: [4, 1], x: L, y: 1336, s: 142, k: [['decide.', 23.25]] },
  { id: 'c0', p: [4, 2], x: L + 32, y: 314, s: 48, wt: 600, k: [['Reunión', 25.6]], t1: 28 },
  { id: 'c1', p: [4, 2], x: L + 32, y: 780, s: 160, k: [['Presencial', 25.75]], t1: 28 },
  { id: 'c2', p: [4, 2], x: L + 32, y: 1394, s: 160, k: [['Virtual', 26]], t1: 28 },
  { id: 'e1', p: [4, 2], x: L, y: 838, s: 112, k: all('Eliecer Calderón', 28.1) },
  { id: 'e2', p: [4, 2], x: L, y: 900, s: 46, wt: 600, k: all('Abogado en Costa Rica', 28.25) },
  { id: 'e3', p: [4, 2], x: L, y: 1040, s: 71, k: say('v8', 0, 0, 'Escríbale por WhatsApp') },
  { id: 'e4', p: [4, 2], x: L - 10, y: 1304, s: 316, k: [['88', w('v9', 0)], ['23', w('v9', 2)]], join: true },
  { id: 'e5', p: [4, 2], x: L - 10, y: 1552, s: 316, k: [['54', w('v9', 3)], ['33', w('v9', 4)]], join: true },
];
const HEAD = [[0, 0, 'Lic. Eliecer Calderón'], [1, 0, 'Experiencia en'], [1, 1, 'Áreas de práctica'], [2, 1, 'Cómo trabaja'], [3, 1, 'Cómo trabaja'], [4, 1, 'Cómo trabaja'], [4, 2, 'Cómo reunirse']];
HEAD[1][2] = 'Servicios legales';

function drawTexts(t, C, color) {
  ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  for (const o of TX) {
    const ox = o.p[0] * W - C[0], oy = o.p[1] * H - C[1]; if (Math.abs(ox) >= W || Math.abs(oy) >= H) continue;
    const out = o.t1 ? snap(t, o.t1, .25) : 0; if (out >= 1) continue;
    font(o.s, o.wt); const sp = o.join ? 0 : ctx.measureText(' ').width; let x = o.x + ox;
    ctx.save(); ctx.beginPath(); ctx.rect(ox - 60, oy + o.y - o.s * .98, W + 120, o.s * 1.24); ctx.clip(); ctx.fillStyle = color;
    for (const [s, ts] of o.k) { const u = snap(t, ts + (o.d ? 0 : .25), o.d || .25); if (u > 0) ctx.fillText(s, x, oy + o.y + o.s * 1.2 * (1 - u) - o.s * 1.3 * out); x += ctx.measureText(s).width + sp; }
    ctx.restore();
  }
  const hv = t < 28 ? 1 : 0;
  if (hv) for (const [px, py, s] of HEAD) { const ox = px * W - C[0], oy = py * H - C[1]; if (Math.abs(ox) >= W || Math.abs(oy) >= H) continue; font(34, 600); ctx.fillStyle = color === INK ? GREY : color; ctx.fillText(s, L + ox, 200 + oy); ctx.fillStyle = color; ctx.fillRect(L + ox, 146 + oy, CW, 3); }
}
function drawPhoto(t, x, y, ww, hh, sy, sh, z) { // recorte sin deformar
  const sw = sh * ww / hh, cx = 610, k = 1 / z, a = sw * k, b = sh * k; ctx.drawImage(photo, clamp(cx - a / 2, 0, 1290 - a), sy + (sh - b) * .3, a, b, x, y, ww, hh);
}
window.render = t => {
  const C = cam(t), m = mod(t); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = PAGE; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = GRID; for (let p = -1; p <= 1; p++) for (let i = 0; i < 6; i++) for (const e of [0, 136]) ctx.fillRect(Math.round(L + i * 160 + e + p * W - (C[0] % W)), 0, 1, H);
  // fotografía bajo el módulo azul
  if (t >= 4.0 && C[0] < W) { ctx.save(); ctx.translate(-C[0], -C[1]); drawPhoto(t, ...PANEL, 90, 1130, 1 + .06 * clamp((t - 4) / 3.5)); ctx.restore(); }
  // línea central del cuadro partido
  { const ox = 4 * W - C[0], oy = 2 * H - C[1]; if (Math.abs(ox) < W && Math.abs(oy) < H) { ctx.fillStyle = INK; ctx.fillRect(L + ox, 836 + oy, CW, 3); } }
  { const ox = W - C[0], oy = H - C[1]; if (Math.abs(ox) < W && Math.abs(oy) < H) { ctx.fillStyle = INK; for (let i = 0; i < 7; i++) { const u = snap(t, 11.5 + i * .5, .25); ctx.fillRect(L + ox, ROW0 + (i + 1) * ROWH - 2 + oy, CW * u, 2); } } }
  drawTexts(t, C, INK);
  ctx.fillStyle = BLUE; ctx.fillRect(m[0], m[1], m[2], m[3]);
  ctx.save(); ctx.beginPath(); ctx.rect(m[0], m[1], m[2], m[3]); ctx.clip(); if (!(t > 3.4 && t < 7.2)) drawTexts(t, C, '#FFFFFF'); ctx.restore();
  // cierre: la fotografía entra por barrido sobre el azul
  if (t > 28) { const u = snap(t, 28.75), y = 150, h = 570; ctx.save(); ctx.beginPath(); ctx.rect(L, y, CW * u, h); ctx.clip(); drawPhoto(t, L, y, CW, h, 100, 700, 1 + .05 * clamp((t - 28) / 9)); ctx.restore(); const v = snap(t, 30.0); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(L, 944, CW * v, 3); }
};
window.TEXTS = t => { const C = cam(t), o = []; for (const x of TX) { const ox = x.p[0] * W - C[0], oy = x.p[1] * H - C[1]; if (t < x.k[0][1] || (x.t1 && t > x.t1 - .25) || Math.abs(ox) >= W || Math.abs(oy) >= H) continue; const s = x.k.map(k => k[0]).join(x.join ? '' : ' '); font(x.s, x.wt); o.push({ id: x.id, text: s, x0: x.x + ox, y0: x.y + oy - x.s * .7, x1: x.x + ox + ctx.measureText(s).width, y1: x.y + oy }); } return o; };
window.EV = [...Object.entries(VO).map(([id, t]) => ({ t, type: 'vo', id })), ...PAN.slice(1).map(p => ({ t: p[0], type: 'pan' })), ...MOD.slice(1).map(x => ({ t: x[0], type: 'mod', big: x[3] * x[4] > 4e5 })), ...areas.map((a, i) => ({ t: 11.5 + i * .5, type: 'row', i })), ...[0, 2, 3, 4].map(i => ({ t: w('v9', i), type: 'num' }))];
window.DUR = DUR; window.READY = true;

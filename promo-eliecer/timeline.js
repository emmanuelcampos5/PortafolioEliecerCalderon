// 120 pulsos por minuto: rejilla de 0,5 s
export const DUR = 32;
export const VO = [['l1', .25], ['l2', 3.0], ['l3', 6.75], ['l4', 14.25], ['l5', 17.0], ['l6', 20.5], ['l7', 23.75], ['l8', 25.75]];
const w = await (await fetch('voice/words_es.json')).json();
export const WORDS = w;
const l3 = w.l3.map(x => 6.75 + x[1]);     // inicio de cada área dicha
const at = [0, 1, 2, 3, 4, 5, 7].map(i => l3[i]);
export const AREAS = ['Penal', 'Familia', 'Laboral', 'Civil', 'Comercial', 'Administrativo', 'Constitucional'].map((name, i) => ({ name, t: at[i] }));
export const T = {
  q: [-1.1, 1.5], face: [2.0, 6.0],
  area: at.map((t, i) => [i ? t - .12 : 6.0, i < 6 ? at[i + 1] - .12 : 12.6]),
  tangle: [13.4, 15.0], bubble: [15.0, 16.5], meet: [16.5, 19.2], laptop: 17.75, tag: [19.4, 21.7], check: [21.7, 22.9], cta: [23.0, 25.25],
};
export const SUBS = [
  { t0: .1, t1: 2.75, text: ['¿Necesita un abogado', 'en Costa Rica?'] },
  { t0: 14.2, t1: 16.75, text: ['Le habla claro,', 'sin enredos.'] },
  { t0: 17.0, t1: 20.1, text: ['Se reúne con usted en persona', 'o por videollamada.'] },
  { t0: 20.5, t1: 23.1, text: ['Y le dice cuánto cuesta', 'antes de contratarlo.'] },
];
// x,y = centro del cuadro; z = zoom; f = cuánto sigue a la punta
export const CAM = [
  { t: 0, x: -1690, y: -110, z: 1.5, r: -3, f: .25 }, { t: 1.1, x: -1665, y: 110, z: 1.0, r: 0, f: 0 }, { t: 1.7, x: -1660, y: 110, z: 1.03, f: 0 },
  { t: 2.6, x: 20, y: 130, z: 1.12, f: .12 }, { t: 5.9, x: 35, y: 120, z: 1.0, f: 0 },
  { t: 6.7, x: 1735, y: 40, z: 1.12, r: 1.2, f: .1 }, { t: 11, x: 1735, y: 120, z: .98, f: 0 }, { t: 13.75, x: 1735, y: 130, z: .98, f: 0 },
  { t: 14.3, x: 1735, y: 2630, z: 1.12, r: -2, f: .1 }, { t: 16.5, x: 1735, y: 2710, z: 1.0, r: 0, f: 0 },
  { t: 17.3, x: 20, y: 2600, z: 1.15, f: .15 }, { t: 19.5, x: 35, y: 2710, z: 1.0, f: 0 },
  { t: 20.4, x: -1680, y: 2660, z: 1.02, f: .1 }, { t: 23.2, x: -1665, y: 2690, z: 1.12, f: 0 },
  { t: 24.4, x: 30, y: 330, z: .8, f: 0 }, { t: 32, x: 30, y: 325, z: .83, f: 0 },
];

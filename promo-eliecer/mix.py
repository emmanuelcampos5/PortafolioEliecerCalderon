"""Mezcla: guitarra sola original + trazo de la pluma (sintetizado desde su velocidad) + efectos + voz -> out/mix.wav"""
import sys, os, json, numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.environ['LIB']; sys.path.insert(0, LIB)
from core.audio.sfx import SR, add, bp, lp, hp, compress, limit
from core.audio.pluck import pluck, strum
E = json.load(open(HERE + '/events.json')); ev = E['ev']; DUR = E['dur']; N = int((DUR + .3) * SR)
rng = np.random.default_rng(11); get = lambda k: [e for e in ev if e['type'] == k]
def smooth(x, ms): n = max(1, int(SR * ms / 1000)); return np.convolve(x, np.ones(n) / n, 'same')
T = np.arange(N) / SR

# ---------- música: una sola guitarra de nailon, 120 bpm, re mayor ----------
G = np.zeros((N, 2), np.float32)
def note(t, p, d=.9, v=.75, pan=-.05): add(G, pluck('nylon_guitar', p, d, v), t + rng.uniform(-.004, .004), 1.0, pan)
def chord(t, ps, d=2, v=.8, sp=.022): add(G, strum('nylon_guitar', ps, d, v, sp), t, 1.5, 0)
# gancho: pregunta que sube y queda abierta en la dominante
for i, p in enumerate(['D4', 'F#4', 'A4', 'B4', 'A4', 'C#5']): note(.0 + i * .25, p, .5, .8)
chord(1.5, ['A2', 'E3', 'A3', 'C#4', 'E4'], .7, .7)
CH = {'D': ['D3', 'A3', 'D4', 'F#4'], 'A': ['A2', 'E3', 'A3', 'C#4'], 'Bm': ['B2', 'F#3', 'B3', 'D4'], 'G': ['G2', 'D3', 'B3', 'D4']}
def groove(t0, chords, mel):
    """un compás de 2 s por acorde: bajo a pulso con el pulgar, melodía en corcheas"""
    for k, c in enumerate(chords):
        b = CH[c]; s = t0 + 2 * k
        for j in range(4): note(s + .5 * j, b[0] if j % 2 == 0 else b[1], .45, .72 if j % 2 == 0 else .55)
        for j in range(4): note(s + .25 + .5 * j, b[2], .3, .42)
    for t, p, v in mel: note(t0 + t, p, .7, v, .08)
chord(3.0, ['D3', 'A3', 'D4', 'F#4', 'A4'], 1.6, .5)          # entra el nombre
groove(3.5, ['D'], [(.5, 'F#4', .75), (1, 'A4', .85), (1.5, 'D5', .9), (1.75, 'C#5', .7), (2, 'B4', .8), (2.5, 'A4', .8)])
# áreas: cada una cae sobre un acento, y la melodía sube
A = get('area'); mel = ['D4', 'E4', 'F#4', 'G4', 'A4', 'B4', 'D5']; bass = ['D3', 'A2', 'B2', 'G2', 'D3', 'G2', 'A2']
for i, a in enumerate(A):
    t = a['t']; nx = A[i + 1]['t'] if i < 6 else t + 1.5; st = (nx - t) / (4 if nx - t > .9 else 3)
    note(t, bass[i], .8, .85); note(t, mel[i], .8, .95, .1)
    up = [m for m in (['A3', 'D4', 'F#4'] if i % 2 == 0 else ['A3', 'C#4', 'E4'])]
    for j in range(1, 4 if nx - t > .9 else 3): note(t + j * st, up[j - 1], .3, .5)
groove(13.5, ['G', 'D', 'A', 'Bm', 'G'], [(0, 'B4', .8), (.75, 'D5', .8), (1.5, 'B4', .7), (2, 'A4', .85), (2.75, 'F#4', .7), (3.5, 'A4', .75), (4, 'C#5', .85), (4.75, 'B4', .7), (5.5, 'A4', .75), (6, 'B4', .85), (6.75, 'D5', .8), (7.5, 'C#5', .75), (8, 'B4', .8), (9, 'A4', .8)])
chord(23.5, ['A2', 'E3', 'A3', 'C#4', 'E4'], 1.5, .85)
# silencio, y el número con cuatro acentos
for t, ps in [(25.75, ['D3', 'A3', 'D4']), (26.45, ['B2', 'F#3', 'D4']), (27.3, ['G2', 'D3', 'B3']), (28.4, ['A2', 'E3', 'C#4'])]: chord(t, ps, .9, .5)
chord(29.5, ['D3', 'A3', 'D4', 'F#4', 'A4', 'D5'], 2.6, 1.0, .035)
# sala pequeña
ir = rng.standard_normal((int(.9 * SR), 2)) * np.exp(-np.arange(int(.9 * SR)) / (.17 * SR))[:, None]
from scipy.signal import fftconvolve
wet = np.stack([fftconvolve(G[:, c], lp(ir[:, c], 5000))[:N] for c in (0, 1)], 1); G = G + wet / (np.abs(wet).max() + 1e-9) * np.abs(G).max() * .16
def mute(a, b):   # silencio de verdad, colas incluidas
    g = np.ones(N); g[(T > a) & (T < b)] = 0; return smooth(g, 60)
G *= (mute(2.45, 2.95) * mute(25.1, 25.7) * np.clip((DUR - .05 - T) / .5, 0, 1))[:, None]

# ---------- pluma sobre papel ----------
tr = np.array(get('track')[0]['data'], float); V = np.interp(T, tr[:, 0], tr[:, 1]) / 2.6; PX = np.clip(np.interp(T, tr[:, 0], tr[:, 2]), 0, 1)
amp = smooth(np.clip(V / 520, 0, 1.4) ** .5, 30); white = rng.standard_normal(N); br = np.clip(V / 700, 0, 1)
gr = np.zeros(N); hit = np.nonzero(rng.random(N) < (np.clip(V / 520, 0, 2) * 90 + (V > 5) * 25) / SR)[0]; gr[hit] = rng.standard_normal(len(hit))
scr = lp(amp * ((.55 + .45 * br) * bp(white, 2200, 7500) + (1 - br) * .8 * bp(white, 700, 2400)) + amp * 1.6 * bp(gr, 2500, 9000), 9000) * .085
S = np.stack([scr * np.cos(PX * np.pi / 2), scr * np.sin(PX * np.pi / 2)], 1) * 1.2
def tap(t, g, f=2300):
    d = np.arange(int(.2 * SR)) / SR; x = np.sin(2 * np.pi * f * d) * np.exp(-d / .004) * .5 + np.sin(2 * np.pi * 150 * d) * np.exp(-d / .03) * .6 + bp(rng.standard_normal(len(d)), 1500, 6000) * np.exp(-d / .006) * .5
    add(S, x.astype(np.float32), t, g)
for a in get('area'): tap(a['t'], .10)
c0, c1 = get('check')[0]['t'], get('checkend')[0]['t']
add(S, pluck('kalimba', 'A5', 1.2, .8), c0, .7, -.1); add(S, pluck('kalimba', 'D6', 1.6, .9), c1, .9, .15)   # único segundo color: el visto
tap(get('ctaend')[0]['t'], .16); tap(29.5, .14)
room = lp(rng.standard_normal(N), 400) * .0012; S += room[:, None]

# ---------- voz ----------
vo = np.zeros((N, 2), np.float32); duck = np.zeros(N)
for e in get('vo'):
    y, sr = sf.read(f"{HERE}/voice/{e['id']}.wav"); y = hp(soxr.resample(y, sr, SR), 85); y = compress(y / np.abs(y).max(), thr=.25, ratio=3.2)
    y = y / np.sqrt(np.mean(y[np.abs(y) > .02] ** 2)) * .16; add(vo, y.astype(np.float32), e['t']); a = int(e['t'] * SR); duck[max(0, a - int(.12 * SR)):a + len(y) + int(.15 * SR)] = 1
duck = smooth(duck, 200)
G = G / np.sqrt(np.mean(G[np.abs(G).max(1) > .01] ** 2)) * .085
m = G * (1 - .55 * duck)[:, None]; s = S * (1 - .35 * duck)[:, None]
mix = vo + m + s; mix = np.stack([limit(mix[:, c], .92) for c in (0, 1)], 1)
os.makedirs(HERE + '/out', exist_ok=True); sf.write(HERE + '/out/mix.wav', mix[:int(DUR * SR)].astype(np.float32), SR)
db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
for i in range(0, int(DUR), 2): q = slice(i * SR, (i + 2) * SR); print(f'{i:2d}s  musica {db(m[q]):6.1f}  voz {db(vo[q]):6.1f}  pluma {db(s[q]):6.1f}')
F = np.abs(np.fft.rfft(mix.mean(1))) ** 2; f = np.fft.rfftfreq(N, 1 / SR); print('graves 20-120 Hz vs resto: %.1f dB' % (10 * np.log10(F[(f > 20) & (f < 120)].sum() / F[f >= 120].sum())))

"""Mezcla: pulso mínimo original (marimba, bajo y caja sintetizados) + golpes de imprenta + voz -> out/mix.wav"""
import sys, os, json, numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.environ['LIB'])
from core.audio.sfx import SR, add, bp, lp, hp, compress, limit
E = json.load(open(HERE + '/events.json')); ev = E['ev']; DUR = E['dur']; N = int((DUR + .3) * SR); T = np.arange(N) / SR
rng = np.random.default_rng(4); get = lambda k: [e for e in ev if e['type'] == k]
def smooth(x, ms): n = max(1, int(SR * ms / 1000)); return np.convolve(x, np.ones(n) / n, 'same')
tt = lambda d: np.arange(int(d * SR)) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
M = np.zeros((N, 2), np.float32); S = np.zeros((N, 2), np.float32)
def mar(t, m, v=.5, pan=0, d=1.1):   # barra de madera: fundamental + parcial 4x + ataque
    x = tt(d); f = hz(m); y = np.sin(2*np.pi*f*x)*np.exp(-x/.28) + .32*np.sin(2*np.pi*3.98*f*x)*np.exp(-x/.07) + .1*np.sin(2*np.pi*9.8*f*x)*np.exp(-x/.02)
    y += bp(rng.standard_normal(len(x)), 900, 4000) * np.exp(-x/.005) * .12; add(M, (y*v*.3).astype(np.float32), t, 1, pan)
def bass(t, m, d=.42, v=.6):
    x = tt(d); f = hz(m); y = (np.sin(2*np.pi*f*x) + .5*np.sin(4*np.pi*f*x) + .25*np.sin(6*np.pi*f*x)) * np.minimum(1, x/.006) * np.exp(-x/.25) * np.minimum(1, (d-x)/.03); add(M, (y*v*.3).astype(np.float32), t)
def kick(t, v=.6): x = tt(.22); add(M, (np.sin(2*np.pi*(52*x + 5.5*(1-np.exp(-x/.018)))) * np.exp(-x/.075) * v * .55).astype(np.float32), t)
def hat(t, v=.2): x = tt(.05); add(M, (hp(rng.standard_normal(len(x)), 7000) * np.exp(-x/.012) * v * .25).astype(np.float32), t, 1, .25)
def rim(t, v=.4): x = tt(.09); add(M, ((np.sin(2*np.pi*1700*x)*np.exp(-x/.01) + bp(rng.standard_normal(len(x)), 1200, 5000)*np.exp(-x/.018)*.6) * v * .3).astype(np.float32), t, 1, -.2)
# acordes por compás de 2 s (do mayor): bajo + arpegio
CH = {'C': (36, [60, 64, 67, 72]), 'G': (43, [59, 62, 67, 71]), 'Am': (45, [60, 64, 69, 72]), 'F': (41, [60, 65, 69, 72])}
PAT = [0, 2, 1, 3, 2, 1, 3, 2]
def bar(t0, c, n=4, drums=2, low=True, v=.5):
    b, a = CH[c]
    for j in range(2 * n): mar(t0 + j*.25, a[PAT[j % 8]], v * (1 if j % 4 == 0 else .72), .22 * (-1) ** j)
    for j in range(n):
        if low: bass(t0 + j*.5, b if j % 4 != 3 else b + 7)
        if drums: kick(t0 + j*.5, .55 if j % 2 == 0 else .4); hat(t0 + j*.5 + .25)
        if drums > 1 and j % 2: rim(t0 + j*.5)
bar(0, 'Am', 4, 0, False, .55); bar(2, 'F', 2, 0, True, .55)                       # solo madera; silencio 3,0-3,5
for t, c, n in [(4, 'C', 4), (6, 'G', 3), (7.5, 'Am', 4), (9.5, 'F', 4)]: bar(t, c, n)
# siete áreas: la escala sube, una nota por fila
for i, m in enumerate([60, 62, 64, 65, 67, 69, 72]):
    t = 11.5 + i*.5; mar(t, m, .95); mar(t, m + 12, .4, .2); mar(t + .25, 67, .3, -.3); bass(t, [36, 43, 45, 41, 36, 41, 43][i]); kick(t, .6); hat(t + .25, .25)
    if i % 2: rim(t)
bar(15, 'C', 4)
for t, c, n in [(17, 'Am', 4), (19, 'F', 1), (19.5, 'C', 4), (21.5, 'G', 3), (23, 'Am', 4), (25, 'F', 1), (25.5, 'F', 4), (27.5, 'G', 1), (28, 'C', 3)]: bar(t, c, n)
mar(29.5, 67, .5)
n = [e['t'] for e in get('num')]                                                    # el número: cuatro golpes, banda casi vacía
for t, a in zip(n, ([48, 60, 67], [45, 60, 69], [41, 65, 72], [43, 62, 74])):
    for m in a: mar(t, m, .55)
for m in (36, 48, 60, 64, 67, 72): mar(35, m, .6, 0, 2)
bass(35, 36, 1.2)
def mute(a, b): g = np.ones(N); g[(T > a) & (T < b)] = 0; return smooth(g, 30)
M *= (mute(3.0, 3.48) * mute(29.8, 30.45) * np.clip((DUR - .1 - T) / .6, 0, 1))[:, None]
# ---------- golpes de imprenta, secos ----------
def clack(t, v=.5, low=120):
    x = tt(.16); y = np.sin(2*np.pi*low*x)*np.exp(-x/.025) + bp(rng.standard_normal(len(x)), 1400, 5200)*np.exp(-x/.007)*.8 + np.sin(2*np.pi*2100*x)*np.exp(-x/.005)*.35; add(S, (y*v*.3).astype(np.float32), t)
def paper(t, d=.42, v=.5):
    x = tt(d); y = bp(rng.standard_normal(len(x)), 900, 6500) * np.sin(np.pi * np.clip(x/d, 0, 1)) ** 2 * (.4 + .6*x/d); add(S, (y*v*.16).astype(np.float32), t - d)
for e in get('mod'): clack(e['t'], .75 if e['big'] else .45, 85 if e['big'] else 150)
for e in get('pan'): paper(e['t']); clack(e['t'], .55, 95)
paper(4.5, .4, .6); paper(28.75, .4, .6)
for t in n: clack(t, .5, 110)
# ---------- voz ----------
vo = np.zeros((N, 2), np.float32); duck = np.zeros(N)
for e in get('vo'):
    y, sr = sf.read(f"{HERE}/voice/{e['id']}.wav"); y = hp(soxr.resample(y, sr, SR), 85); y = compress(y / np.abs(y).max(), thr=.25, ratio=3.2)
    y = y / np.sqrt(np.mean(y[np.abs(y) > .02] ** 2)) * .16; add(vo, y.astype(np.float32), e['t']); a = int(e['t'] * SR); duck[max(0, a - int(.12*SR)):a + len(y) + int(.15*SR)] = 1
duck = smooth(duck, 200)
M = M / np.sqrt(np.mean(M[np.abs(M).max(1) > .005] ** 2)) * .085
m = M * (1 - .6 * duck)[:, None]; s = S * (1 - .35 * duck)[:, None]
mix = vo + m + s; mix = np.stack([limit(mix[:, c], .92) for c in (0, 1)], 1)
os.makedirs(HERE + '/out', exist_ok=True); sf.write(HERE + '/out/mix.wav', mix[:int(DUR * SR)].astype(np.float32), SR)
db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
for i in range(0, int(DUR), 3): q = slice(i * SR, (i + 3) * SR); print(f'{i:2d}s  musica {db(m[q]):6.1f}  voz {db(vo[q]):6.1f}  golpes {db(s[q]):6.1f}')
F = np.abs(np.fft.rfft(mix.mean(1))) ** 2; f = np.fft.rfftfreq(N, 1 / SR); print('graves 20-120 Hz vs resto: %.1f dB' % (10 * np.log10(F[(f > 20) & (f < 120)].sum() / F[f >= 120].sum())))

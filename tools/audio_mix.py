"""Original synthesized background music + sound effects, then mix with the doctor's voice."""
import numpy as np, json, wave, subprocess, sys
S = "/tmp/claude-0/s/870219760820/scratchpad"
SR = 48000
cfg = json.load(open(f"{S}/sfx17.json")); END = cfg["end"]
n = int(END * SR) + SR
rng = np.random.default_rng(1)
t_all = np.arange(n) / SR

def env_exp(L, tau): return np.exp(-np.arange(L) / SR / tau)
def onepole_lp(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); s = 0.0
    # vectorised via lfilter-like recursion using scipy-free cumulative approach
    from itertools import accumulate
    return np.array(list(accumulate(x, lambda p, v: a * p + (1 - a) * v)), dtype=np.float32)
def midi(m): return 440 * 2 ** ((m - 69) / 12)

# ---------------- music: 96 BPM, Am - F - C - G, soft pads + pluck arp + light drums ----------------
bpm = 96; beat = 60 / bpm; bar = 4 * beat
chords = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]  # Am F C G
mus = np.zeros(n, np.float32)
nb = int(END / bar) + 2
for b in range(nb):
    ch = chords[b % 4]; st = int(b * bar * SR); L = int(bar * SR)
    if st >= n: break
    L = min(L, n - st); tt = np.arange(L) / SR
    pad = np.zeros(L)
    for m in ch + [ch[0] - 12]:
        for det in (-0.08, 0.08):
            f = midi(m + det)
            pad += np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(4 * np.pi * f * tt) + 0.12 * np.sin(6 * np.pi * f * tt)
    att = np.minimum(1, tt / 0.4) * np.minimum(1, (bar - tt) / 0.4 + 0.2)
    mus[st:st + L] += 0.035 * pad * att
    # bass
    fb = midi(ch[0] - 24)
    mus[st:st + L] += 0.10 * np.sin(2 * np.pi * fb * tt) * np.minimum(1, tt / 0.05) * np.exp(-tt / 1.6)
    # pluck arpeggio (8ths)
    arp = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12, ch[0] + 24, ch[2] + 12, ch[1] + 12, ch[2] + 12]
    for k, m in enumerate(arp):
        s2 = st + int(k * beat / 2 * SR); L2 = int(0.5 * SR)
        if s2 + L2 > n: continue
        t2 = np.arange(L2) / SR; f = midi(m)
        mus[s2:s2 + L2] += 0.05 * (np.sin(2 * np.pi * f * t2) + 0.25 * np.sin(4 * np.pi * f * t2)) * np.exp(-t2 / 0.18)
    # drums: kick 1 & 3, hat on off-beats, clap 2 & 4 (soft)
    for k in range(4):
        s2 = st + int(k * beat * SR)
        if k in (0, 2) and s2 + 12000 < n:
            t2 = np.arange(12000) / SR; f = 50 + 70 * np.exp(-t2 / 0.03)
            mus[s2:s2 + 12000] += 0.28 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t2 / 0.12)
        if k in (1, 3) and s2 + 6000 < n:
            nz = rng.standard_normal(6000); nz = nz - onepole_lp(nz, 1500)
            mus[s2:s2 + 6000] += 0.05 * nz * env_exp(6000, 0.05)
        s3 = s2 + int(beat / 2 * SR)
        if s3 + 2500 < n:
            nz = rng.standard_normal(2500); nz = nz - onepole_lp(nz, 6000)
            mus[s3:s3 + 2500] += 0.03 * nz * env_exp(2500, 0.015)
mus[:int(0.6 * SR)] *= np.linspace(0, 1, int(0.6 * SR))
fo = int(1.2 * SR); e = int(END * SR); mus[e - fo:e] *= np.linspace(1, 0, fo); mus[e:] = 0
mus /= np.abs(mus).max() + 1e-9

# ---------------- SFX ----------------
def sweep(f0, f1, dur, tau):
    L = int(dur * SR); tt = np.arange(L) / SR; f = f0 * (f1 / f0) ** (tt / dur)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / tau)
def noise_sweep(dur, f0, f1, shape="hill"):
    L = int(dur * SR); nz = rng.standard_normal(L).astype(np.float32); out = np.zeros(L, np.float32)
    blk = 1024
    for i in range(0, L, blk):
        fc = f0 * (f1 / f0) ** (i / L)
        seg = nz[max(0, i - 2048):i + blk]
        sp = np.fft.rfft(seg); fr = np.fft.rfftfreq(len(seg), 1 / SR)
        sp *= np.exp(-((np.log(fr + 1) - np.log(fc)) ** 2) / 0.5)
        out[i:i + blk] = np.fft.irfft(sp, len(seg))[-min(blk, L - i):]
    x = np.arange(L) / L
    env = np.sin(np.pi * x) ** 1.5 if shape == "hill" else x ** 2
    return out * env / (np.abs(out).max() + 1e-9)
LIB = {}
def lib(f, g=1.0):
    if f not in LIB:
        w = wave.open(f"{S}/sfxlib/{f}.wav"); ch = w.getnchannels(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        if ch == 2: x = x.reshape(-1, 2).mean(1)
        LIB[f] = x / (np.abs(x).max() + 1e-9)
    return LIB[f] * g
EL = {}
def el(f, g=1.0):
    if f not in EL:
        w = wave.open(f"{S}/elsfx/{f}.wav"); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        EL[f] = x / (np.abs(x).max() + 1e-9)
    return EL[f] * g
def make(name):
    G = {"intro": 0.95, "swish": 0.45, "pop": 0.55, "shimmer": 0.35, "trans": 0.8, "tick": 0.35, "plop": 0.6, "germs": 0.55,
         "danger": 0.85, "right": 0.55, "wrong": 0.5, "type": 0.45, "riser": 0.45}
    R = {"rriser": ("r_riser", 0.55), "rshim": ("r_burst1", 0.5), "rshim3": ("r_burst3", 0.5), "rshim4": ("r_burst4", 0.5),
         "rbeep": ("r_beep", 0.35), "rboom": ("r_boomend", 0.9)}
    if name in R: return el(*R[name])
    if name in G: return el(name, G[name])
    if name == "whooshlib": return lib("whoosh", 0.55)
    if name == "punch": return np.concatenate([lib("whoosh", 0.25)[int(0.12 * SR):], np.zeros(10)]) + 0 if False else lib("boom", 0.22)[:int(0.35 * SR)] * np.linspace(1, 0, int(0.35 * SR))
    return make_synth(name)
def make_synth(name):
    if name == "pop":   return 0.6 * sweep(900, 260, 0.09, 0.03)
    if name == "pop2":  return 0.8 * sweep(600, 160, 0.14, 0.05)
    if name == "tick":  return 0.25 * sweep(2400, 1800, 0.03, 0.008)
    if name == "whoosh": return 0.55 * noise_sweep(0.45, 400, 4000)
    if name == "whoosh_s": return 0.35 * noise_sweep(0.35, 600, 3000)
    if name == "whoosh_up": return 0.5 * noise_sweep(0.5, 300, 6000)
    if name == "boom":
        L = int(0.9 * SR); tt = np.arange(L) / SR; f = 38 + 60 * np.exp(-tt / 0.06)
        nz = rng.standard_normal(L) * np.exp(-tt / 0.02) * 0.3
        return 0.9 * (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.35) + nz)
    if name == "plink":
        out = np.zeros(int(0.9 * SR))
        for k, f in enumerate((1320, 1560, 1180, 1480)):
            s = sweep(f, f * 0.98, 0.25, 0.06) * 0.35; o = int(k * 0.11 * SR); out[o:o + len(s)] += s
        return out
    if name == "bloop":
        out = np.zeros(int(1.0 * SR))
        for k in range(5):
            s = sweep(250 + 60 * k, 700 + 90 * k, 0.09, 0.05) * 0.4; o = int(k * 0.13 * SR); out[o:o + len(s)] += s
        return out
    if name == "rumble":
        L = int(1.3 * SR); nz = rng.standard_normal(L); lo = onepole_lp(nz, 120); tt = np.arange(L) / SR
        return 2.2 * lo * np.sin(np.pi * tt / 1.3) + 0.25 * np.sin(2 * np.pi * 55 * tt) * np.sin(np.pi * tt / 1.3)
    if name == "buzz":
        out = np.zeros(int(0.45 * SR)); L = int(0.16 * SR); tt = np.arange(L) / SR
        sq = np.sign(np.sin(2 * np.pi * 150 * tt)) * np.minimum(1, (0.16 - tt) / 0.02)
        sq = onepole_lp(sq.astype(np.float32), 1800) * 0.35
        out[:L] += sq; out[int(0.2 * SR):int(0.2 * SR) + L] += sq
        return out
    if name == "ding":
        L = int(1.6 * SR); tt = np.arange(L) / SR
        return 0.35 * sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / d) for f, a, d in ((1318.5, 1, 0.9), (1975.5, .5, .6), (2637, .3, .4))) \
             + 0.3 * sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / d) for f, a, d in ((1760, 1, 0.9),)) * (tt > 0.12)
    raise KeyError(name)
sfx = np.zeros(n, np.float32)
for name, at in cfg["sfx"]:
    s = make(name).astype(np.float32); o = int(at * SR)
    if 0 <= o < n: sfx[o:o + len(s)] += s[:n - o]
sfx[int(END * SR):] = 0

def wr(p, x):
    x = np.clip(x, -1, 1); w = wave.open(p, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x * 32767).astype(np.int16).tobytes()); w.close()
wr(f"{S}/m17/sfx.wav", sfx * 0.9)
print("audio ok")

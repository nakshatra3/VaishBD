"""'A Day Just for You' — an original instrumental composed and synthesised from scratch
for Vaishnavi's birthday site. Soft piano, fingerpicked guitar (Karplus-Strong),
warm strings and an ambient pad, in G major at 72 BPM.
Usage: python3 compose.py out.wav"""
import sys
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

SR = 44100
BPM = 72
BEAT = 60 / BPM
BAR = 4 * BEAT
rng = np.random.default_rng(7)

def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)

# ---------------------------------------------------------------- harmony
CH = {
    'G': (43, [55, 59, 62]), 'D/F#': (42, [57, 62, 66]), 'D': (38, [57, 62, 66]),
    'Em': (40, [55, 59, 64]), 'C': (36, [55, 60, 64]), 'Am7': (45, [55, 60, 64]),
    'G/B': (47, [55, 59, 62]), 'C/G': (43, [55, 60, 64]), 'Dsus': (38, [57, 62, 67]),
}
# each bar: list of (chord, beats)
INTRO = [[('G', 4)], [('D/F#', 4)], [('Em', 4)], [('C', 4)]]
A = [[('G', 4)], [('D/F#', 4)], [('Em', 4)], [('C', 4)],
     [('G', 4)], [('D', 4)], [('C', 4)], [('D', 4)],
     [('Em', 4)], [('C', 4)], [('G', 4)], [('D/F#', 4)],
     [('C', 4)], [('D', 4)], [('Am7', 2), ('D', 2)], [('G', 4)]]
B = [[('Em', 4)], [('C', 4)], [('G', 4)], [('D', 4)],
     [('Em', 4)], [('C', 4)], [('Am7', 4)], [('Dsus', 2), ('D', 2)]]
OUTRO = [[('G', 4)], [('C/G', 4)], [('G', 4)], [('G', 4)]]

# melody: (midi or None, beats) per bar
MEL_A = [
    [(71, 1.5), (69, .5), (67, 1), (74, 1)], [(74, 1.5), (76, .5), (74, 1), (69, 1)],
    [(71, 1.5), (72, .5), (71, 1), (67, 1)], [(64, 1), (67, 1), (69, 2)],
    [(71, 1.5), (69, .5), (67, 1), (74, 1)], [(78, 1.5), (76, .5), (74, 2)],
    [(76, 1), (74, .5), (72, .5), (71, 1), (69, 1)], [(69, 3), (None, 1)],
    [(79, 1.5), (78, .5), (76, 1), (71, 1)], [(76, 1.5), (74, .5), (72, 1), (67, 1)],
    [(74, 1.5), (72, .5), (71, 1), (67, 1)], [(69, 1), (71, .5), (69, .5), (66, 2)],
    [(76, 1), (74, 1), (72, 1), (76, 1)], [(74, 1.5), (72, .5), (71, 1), (69, 1)],
    [(72, 1.5), (71, .5), (69, 1), (66, 1)], [(67, 4)],
]
MEL_B = [
    [(76, 2), (78, 1), (79, 1)], [(79, 2), (76, 2)], [(74, 2), (71, 1), (74, 1)], [(69, 2), (74, 2)],
    [(76, 2), (78, 1), (79, 1)], [(81, 2), (79, 1), (76, 1)], [(79, 1.5), (78, .5), (76, 1), (72, 1)], [(74, 4)],
]

SECTIONS = [('intro', INTRO), ('A', A), ('B', B), ('A2', A), ('outro', OUTRO)]
total_bars = sum(len(s) for _, s in SECTIONS)
LEN = int((total_bars * BAR + 7) * SR)
bus = {k: np.zeros((2, LEN)) for k in ('piano', 'guitar', 'strings', 'amb')}

def place(name, sig, t0, pan=0.0, gain=1.0):
    i = int(t0 * SR)
    n = min(len(sig), LEN - i)
    if n <= 0:
        return
    l = np.cos((pan + 1) * np.pi / 4)
    r = np.sin((pan + 1) * np.pi / 4)
    bus[name][0, i:i + n] += sig[:n] * l * gain
    bus[name][1, i:i + n] += sig[:n] * r * gain

# ---------------------------------------------------------------- instruments
def piano(m, dur, vel):
    f = mtof(m)
    L = min(6.0, dur + 1.6)
    t = np.arange(int(L * SR)) / SR
    out = np.zeros_like(t)
    tau = 3.2 * (220 / f) ** 0.4
    Bk = 0.00035
    n = 1
    while n * f < 7000 and n <= 14:
        fn = n * f * np.sqrt(1 + Bk * n * n)
        amp = 1 / n ** (1.75 - 0.7 * vel)
        tn = tau / (1 + 0.45 * (n - 1))
        env = np.exp(-t / tn)
        for det in (-0.7, 0.7):
            out += 0.5 * amp * env * np.sin(2 * np.pi * fn * 2 ** (det / 1200) * t + rng.uniform(0, 6.28))
        n += 1
    att = np.minimum(1, t / 0.004)
    rel_start = dur + 0.25
    rel = np.clip(1 - (t - rel_start) / 1.2, 0, 1) ** 2
    hammer = rng.normal(0, 1, len(t)) * np.exp(-t / 0.006) * 0.03
    return (out * att * rel + hammer) * vel * 0.32

def guitar(m, dur, vel):
    f = mtof(m)
    L = min(4.0, dur + 2.0)
    N = int(round(SR / f))
    total = int(L * SR * (N / (SR / f))) + N
    y = np.zeros(total)
    burst = rng.uniform(-1, 1, N)
    burst = np.convolve(burst, [0.5, 0.5], 'same')  # softer pluck
    y[:N] = burst
    decay = 0.9965
    for k in range(1, total // N):
        prev = y[(k - 1) * N:k * N]
        prev_shift = y[(k - 1) * N - 1:k * N - 1] if k > 1 else np.concatenate(([0], prev[:-1]))
        y[k * N:(k + 1) * N] = decay * 0.5 * (prev + prev_shift)
    # retune exactly by resampling
    true_len = int(L * SR)
    src = np.linspace(0, true_len * (N * f / SR), true_len, endpoint=False)
    y = np.interp(src, np.arange(len(y)), y)
    t = np.arange(true_len) / SR
    rel = np.clip(1 - (t - (dur + 0.8)) / 1.0, 0, 1)
    return y * rel * vel * 0.33

def string_voice(m, dur, vel, bright=1.0, attack=0.7):
    f = mtof(m)
    L = dur + 1.0
    t = np.arange(int(L * SR)) / SR
    vib = 0.0025 * np.sin(2 * np.pi * 5.2 * t + rng.uniform(0, 6)) * np.minimum(1, t / 1.2)
    out = np.zeros_like(t)
    for det in (-6, 0, 6):
        ph = 2 * np.pi * f * 2 ** (det / 1200) * t + rng.uniform(0, 6)
        phase_mod = 2 * np.pi * f * np.cumsum(vib) / SR
        n = 1
        while n * f < 5000 * bright and n <= 18:
            out += np.sin(n * (ph + phase_mod)) / n ** 1.15
            n += 1
    env = np.minimum(1, t / attack) * np.clip(1 - (t - dur) / 1.0, 0, 1)
    swell = 1 + 0.12 * np.sin(np.pi * np.clip(t / max(dur, 0.1), 0, 1))
    return out * env * swell * vel * 0.045

def bell(m, vel):
    f = mtof(m)
    t = np.arange(int(4.5 * SR)) / SR
    s = (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / 0.6)
         + 0.2 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t / 0.3))
    return s * np.exp(-t / 1.6) * np.minimum(1, t / 0.003) * vel * 0.12

# ---------------------------------------------------------------- arrangement
t = 0.0
for sec, bars in SECTIONS:
    for bi, bar in enumerate(bars):
        bt = t
        for chord, beats in bar:
            bass, tones = CH[chord]
            dur = beats * BEAT
            voicing = [bass + 12, tones[0], tones[1], tones[2], tones[1] + 12 if tones[1] + 12 < 79 else tones[0] + 12]
            eighths = int(beats * 2)
            # piano arpeggio (intro, A2, outro) / guitar fingerpicking (A, B, A2)
            if sec in ('intro', 'A2', 'outro'):
                patt = [0, 1, 2, 3, 4, 3, 2, 1]
                for e in range(eighths):
                    if sec == 'outro' and bi == len(bars) - 1 and e > 0:
                        break
                    m = voicing[patt[e % 8]] + (12 if sec == 'A2' else 0)
                    v = 0.32 if e % 4 == 0 else 0.22
                    place('piano', piano(m, BEAT * (2.2 if e == 0 else 0.9), v), bt + e * BEAT / 2 + rng.normal(0, .006), pan=-0.15 + 0.06 * (e % 3))
                place('piano', piano(bass, dur, 0.35), bt, pan=-0.25)
            if sec in ('A', 'B', 'A2'):
                gpatt = [0, 3, 1, 4, 2, 3, 1, 4]
                gv = [bass + 12, tones[0], tones[1], tones[2], tones[2] + 5 if tones[2] + 5 <= 71 else tones[1]]
                for e in range(eighths):
                    m = gv[gpatt[e % 8]]
                    v = (0.5 if e % 4 == 0 else 0.36) * (0.8 if sec == 'A2' else 1)
                    place('guitar', guitar(m, BEAT * 0.9, v), bt + e * BEAT / 2 + 0.012 + rng.normal(0, .008), pan=0.35)
            if sec in ('A', 'B'):
                # soft left-hand piano chord on beat 1 (and 3)
                place('piano', piano(bass, dur, 0.32), bt, pan=-0.25)
                for k, tone in enumerate(tones):
                    place('piano', piano(tone, BEAT * 1.5, 0.16), bt + k * 0.018, pan=-0.2)
            # strings
            if sec != 'intro':
                sv = {'A': 0.55, 'B': 1.0, 'A2': 0.9, 'outro': 0.6}[sec]
                place('strings', string_voice(bass, dur + 0.15, sv * 1.2, bright=0.6), bt, pan=-0.3)
                for k, tone in enumerate(tones):
                    place('strings', string_voice(tone + (12 if sec in ('B', 'A2') and k == 2 else 0), dur + 0.15, sv * 0.75),
                          bt, pan=-0.5 + 0.5 * k)
            # ambient bell on downbeats every two bars in quiet sections
            if sec in ('intro', 'outro') and bi % 2 == 0 and chord == bar[0][0]:
                place('amb', bell(tones[2] + 24, 0.8), bt + 0.05, pan=0.3)
            bt += dur
        # melodies
        mt = t
        if sec in ('A', 'A2'):
            for m, beats in MEL_A[bi]:
                if m is not None:
                    shift = 12 if sec == 'A2' else 0
                    place('piano', piano(m + shift, beats * BEAT, 0.62 if sec == 'A' else 0.55), mt, pan=0.05)
                    if sec == 'A2':  # strings double the melody an octave lower, softly
                        place('strings', string_voice(m, beats * BEAT + 0.1, 0.55, bright=1.2, attack=0.18), mt, pan=0.15)
                mt += beats * BEAT
        if sec == 'B':
            for m, beats in MEL_B[bi]:
                place('strings', string_voice(m, beats * BEAT + 0.12, 1.25, bright=1.3, attack=0.22), mt, pan=0.1)
                place('piano', piano(m, beats * BEAT, 0.3), mt, pan=0.05)
                mt += beats * BEAT
        t += BAR

# final ringing chord
place('piano', piano(79, 5, 0.4), t, pan=0.1)
place('piano', piano(71, 5, 0.3), t + 0.03)
place('piano', piano(43, 5, 0.4), t, pan=-0.2)
place('amb', bell(83, 0.9), t + 0.1, pan=0.2)

# ambient pad: filtered noise breathing with the bars
n = rng.normal(0, 1, (2, LEN))
sos = butter(2, [300, 1400], 'bandpass', fs=SR, output='sos')
pad = sosfilt(sos, n, axis=1)
tt = np.arange(LEN) / SR
pad *= (0.012 + 0.006 * np.sin(2 * np.pi * tt / (2 * BAR)))
bus['amb'] += pad

# ---------------------------------------------------------------- mix
def lowpass(x, fc):
    return sosfilt(butter(2, fc, 'low', fs=SR, output='sos'), x, axis=1)

bus['strings'] = lowpass(bus['strings'], 3800)
bus['guitar'] = lowpass(bus['guitar'], 5200)
bus['piano'] = lowpass(bus['piano'], 9000)

def reverb_ir(seconds=3.2, decay=0.85):
    L = int(seconds * SR)
    tt = np.arange(L) / SR
    ir = rng.normal(0, 1, (2, L)) * np.exp(-tt / decay)
    ir = lowpass(ir, 5000)
    ir[:, :int(0.012 * SR)] = 0
    return ir / np.sqrt((ir ** 2).sum(axis=1, keepdims=True))

IR = reverb_ir()
wet_send = {'piano': 0.32, 'guitar': 0.28, 'strings': 0.45, 'amb': 0.7}
dry = sum(bus.values())
send = sum(bus[k] * v for k, v in wet_send.items())
wet = np.stack([fftconvolve(send[c], IR[c])[:LEN] for c in range(2)])
mix = dry + wet * 0.55

# gentle glue + fades
print('pre-glue peak', np.max(np.abs(mix)))
mix = mix / np.percentile(np.abs(mix), 99.9) * 0.6
mix = np.tanh(mix * 1.2) / 1.2
fade_in = np.minimum(1, tt / 1.5)
end = total_bars * BAR + 6.5
fade_out = np.clip((end - tt) / 7.0, 0, 1)
mix *= fade_in * fade_out
mix = mix[:, :int(end * SR)]
mix /= np.max(np.abs(mix)) / 0.89
rms = 20 * np.log10(np.sqrt(np.mean(mix ** 2)))
print(f'length {mix.shape[1]/SR:.1f}s  rms {rms:.1f} dBFS')
wavfile.write(sys.argv[1], SR, (mix.T * 32767).astype(np.int16))

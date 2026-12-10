"""Per-frame voice loudness (0-9) for the analyst host's lip-sync (DIRECTOR-NOTES 69).
Usage: python tools/mouth_env.py NNN  ->  src/data/epNNN-mouth.json  (reads public/audio/epNNN.wav, the joined voice track)."""
import json, subprocess, sys
import numpy as np

ep = sys.argv[1]
wav = f'public/audio/ep{ep}.wav'
sr, fps = 16000, 30
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-ac', '1', '-ar', str(sr), '-f', 's16le', '-'], capture_output=True, check=True).stdout
x = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
# speech band only (300-3000 Hz) so breaths and low rumble do not open the mouth
X = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / sr); X[(fr < 300) | (fr > 3000)] = 0; x = np.fft.irfft(X, len(x))
hop = sr // fps
n = len(x) // hop
rms = np.sqrt(np.mean(x[: n * hop].reshape(n, hop) ** 2, axis=1) + 1e-12)
db = 20 * np.log10(rms)
lo, hi = np.percentile(db[db > -70], 25), np.percentile(db, 98)
lv = np.clip((db - lo) / max(1e-6, hi - lo), 0, 1)
lv[db < -50] = 0
out = [int(round(v * 9)) for v in lv]
# two voices (DIRECTOR-NOTES 72): the host is the narrator, so his mouth stays shut while the Listener speaks
import os
tp = f'src/data/ep{ep}-timing.json'
if os.path.exists(tp):
    for r in json.load(open(tp, encoding='utf-8')):
        if r.get('voice') == 'q':
            for f in range(int(r['start'] * fps), min(n, int(r['speechEnd'] * fps) + 1)): out[f] = 0
qout = [0] * n
if os.path.exists(tp):
    base = [int(round(v * 9)) for v in lv]
    for r in json.load(open(tp, encoding='utf-8')):
        if r.get('voice') == 'q':
            for f in range(int(r['start'] * fps), min(n, int(r['speechEnd'] * fps) + 1)): qout[f] = base[f]
    if any(qout): json.dump(qout, open(f'src/data/ep{ep}-mouthq.json', 'w'), separators=(',', ':'))
json.dump(out, open(f'src/data/ep{ep}-mouth.json', 'w'), separators=(',', ':'))
print(f'ep{ep}: {n} frames ({n / fps:.1f} s), open {sum(1 for v in out if v > 1) / n:.0%}')

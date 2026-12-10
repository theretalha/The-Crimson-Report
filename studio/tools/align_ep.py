#!/usr/bin/env python3
"""Generic aligner for NEW episodes (align.py is EP003-specific: it splits at a hard-coded line). One WAV per [CHAPTER] of the narration
(AI Studio is run one chapter at a time, see the narration header).

  python3 tools/align_ep.py 004 [--wav-dir audio-in/ep004]

Reads ../episodes/004-*/narration-tts.txt and audio-in/ep004/*.wav (sorted by name, one per chapter), writes
  src/data/ep004-timing.json   (start / speechEnd / next per narration line, <tags> stripped)
  public/audio/ep004.wav       (all chapters joined with a 0.6 s gap; gitignored)
  src/data/ep004-soundbites.json  (one entry per [SOUNDBITE id] line: start, dur, speaker ... ; [] when the script has none)

Soundbites (tools/soundbites.py): a `[SOUNDBITE id]` line opens a gap of PAD + clip + PAD seconds after the narration line before it.
The chapter WAV is cut in the pause after that line, the trimmed clip audio (public/assets/epNNN/soundbites/id.wav, matched to the
narrator's loudness) goes into the gap, and every later line shifts. A script without soundbites takes the exact old path.
"""
import os as _os, sys as _sys
if _os.name == 'nt' and not _sys.flags.utf8_mode and __name__ == '__main__':   # Windows: default encoding is cp1252, our files are UTF-8
    _sys.exit(__import__('subprocess').call([_sys.executable, '-X', 'utf8', *_sys.argv]))
import argparse, collections, importlib.util, json, pathlib, subprocess, sys

HERE = pathlib.Path(__file__).resolve().parent; STUDIO = HERE.parent
sys.path.insert(0, str(HERE))
import align as A   # reuses the pause-based aligner (its __main__ is not run)
import soundbites as SB
spec = importlib.util.spec_from_file_location('director', HERE / 'director.py'); D = importlib.util.module_from_spec(spec); spec.loader.exec_module(D)

def tag_voices(res, lines):
    """Two-voice scripts (DIRECTOR-NOTES 72): mark the Listener's lines in the timing file ('voice': 'q'); one-voice scripts are untouched."""
    if any(ln.get('voice') == 'q' for ln in lines):
        for r, ln in zip(res, lines): r['voice'] = ln.get('voice', 'n')
    return res

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('ep'); ap.add_argument('--wav-dir')
    a = ap.parse_args()
    eps = sorted((STUDIO.parent / 'episodes').glob(f'{a.ep}-*'))
    if not eps: sys.exit(f'no episodes/{a.ep}-* folder')
    narr = eps[0] / 'narration-tts.txt'
    lines = D.load_lines(str(narr))
    chapters = collections.OrderedDict()
    for ln in lines: chapters.setdefault(ln['chapter'], []).append(ln['text'])
    wavdir = pathlib.Path(a.wav_dir or STUDIO / 'audio-in' / f'ep{a.ep}')
    wavs = sorted(wavdir.glob('*.wav'))
    if len(wavs) != len(chapters): sys.exit(f'{len(chapters)} chapters in the script but {len(wavs)} WAV files in {wavdir} (one per chapter, sorted by name: ch00.wav, ch01.wav ...)')
    marks = SB.markers(narr.read_text(encoding='utf-8'))
    sb_json = STUDIO / 'src' / 'data' / f'ep{a.ep}-soundbites.json'
    if marks: return with_soundbites(a, eps[0], chapters, wavs, marks, sb_json)
    sb_json.write_text('[]\n', encoding='utf-8')
    res, offset, GAP = [], 0.0, 0.6
    for (name, txt), wav in zip(chapters.items(), wavs):
        part, dur = A.align(txt, str(wav))
        for r in part:
            for k in ('start', 'speechEnd', 'next'): r[k] = round(r[k] + offset, 3)
        res += part; offset += dur + GAP
        print(f'  {name}: {len(txt)} lines, {dur:.1f} s  ({wav.name})')
    res[-1]['next'] = round(offset - GAP, 3)
    tag_voices(res, lines)
    out = STUDIO / 'src' / 'data' / f'ep{a.ep}-timing.json'
    out.write_text(json.dumps(res, indent=1, ensure_ascii=False), encoding='utf-8')
    audio = STUDIO / 'public' / 'audio' / f'ep{a.ep}.wav'; audio.parent.mkdir(parents=True, exist_ok=True)
    cmd = ['ffmpeg', '-v', 'error', '-y']
    for w in wavs: cmd += ['-i', str(w)]
    n = len(wavs)
    fc = ''.join(f'[{i}:a]aresample=48000,apad=pad_dur=0.6[a{i}];' if i < n - 1 else f'[{i}:a]aresample=48000[a{i}];' for i in range(n))
    fc += ''.join(f'[a{i}]' for i in range(n)) + f'concat=n={n}:v=0:a=1[out]'
    subprocess.run(cmd + ['-filter_complex', fc, '-map', '[out]', str(audio)], check=True)
    print(f'{len(res)} lines aligned, {offset - GAP:.1f} s -> {out.relative_to(STUDIO)} and {audio.relative_to(STUDIO)}')

SR = 48000

def pcm(path, af=None):
    cmd = ['ffmpeg', '-v', 'error', '-i', str(path), *(['-af', af] if af else []), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']
    import numpy as np
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, dtype=np.float32).copy()

def lufs(path):
    out = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(path), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    import re
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', out)
    return float(m[-1]) if m else -18.0

def with_soundbites(a, ep_path, chapters, wavs, marks, sb_json):
    import numpy as np, scipy.io.wavfile as wf
    todo = ep_path / 'assets-todo.md'
    rows = SB.table(todo.read_text(encoding='utf-8') if todo.exists() else '')
    E, W = SB.check_rows(marks, rows)
    for w in W: print('WARN ', w)
    if E: sys.exit('soundbite errors (tools/soundbites.py check):\n  ' + '\n  '.join(E))
    voice_i = lufs(wavs[0])
    res, out, offset, GAP, g0, sbs = [], [], 0.0, 0.6, 0, []
    for ci, ((name, txt), wav) in enumerate(zip(chapters.items(), wavs)):
        part, dur = A.align(txt, str(wav))
        x = pcm(wav); dur = len(x) / SR
        pieces, prev, shift = [], 0, 0.0
        for m in [m for m in marks if g0 <= m['after'] < g0 + len(txt)]:
            k, r = m['after'] - g0, rows[m['id']]
            cut = part[k]['speechEnd'] + min(0.35, (part[k + 1]['start'] - part[k]['speechEnd']) / 2) - shift if k + 1 < len(part) else dur   # `part` rows after an earlier soundbite are already shifted: cut is in the ORIGINAL chapter audio
            c = int(round(cut * SR))
            mp4, sbwav = SB.out_paths(a.ep, m['id'])
            if sbwav.exists(): clip = pcm(sbwav, f'loudnorm=I={voice_i:.1f}:TP=-2:LRA=7')[: int(r['dur'] * SR)]
            else: clip = np.zeros(int(r['dur'] * SR), np.float32); print(f"WARN  {m['id']}: no clip audio yet (run tools/soundbites.py fetch {a.ep}): the gap stays silent")
            clip = np.pad(clip, (0, max(0, int(r['dur'] * SR) - len(clip))))
            pad = np.zeros(int(SB.PAD * SR), np.float32)
            gap = np.concatenate([pad, clip, pad]); glen = len(gap) / SR
            pieces += [x[prev:c], gap]; prev = c
            sbs.append({**r, 'after': m['after'], 'start': round(offset + cut + shift + SB.PAD, 3), 'video': f"assets/ep{a.ep}/soundbites/{m['id']}.mp4", 'pad': SB.PAD})
            for j, row in enumerate(part):
                if j > k:
                    for key in ('start', 'speechEnd', 'next'): row[key] += glen
                elif j == k: row['next'] += glen
            shift += glen
        pieces.append(x[prev:]); y = np.concatenate(pieces); cdur = len(y) / SR
        for row in part:
            for key in ('start', 'speechEnd', 'next'): row[key] = round(row[key] + offset, 3)
        res += part; out.append(y)
        if ci < len(wavs) - 1: out.append(np.zeros(int(GAP * SR), np.float32))
        offset += cdur + GAP; g0 += len(txt)
        print(f'  {name}: {len(txt)} lines, {cdur:.1f} s  ({wav.name})' + (f'  +{shift:.1f} s soundbites' if shift else ''))
    res[-1]['next'] = round(offset - GAP, 3)
    tag_voices(res, D.load_lines(str(ep_path / 'narration-tts.txt')))
    (STUDIO / 'src' / 'data' / f'ep{a.ep}-timing.json').write_text(json.dumps(res, indent=1, ensure_ascii=False), encoding='utf-8')
    sb_json.write_text(json.dumps(sbs, indent=1, ensure_ascii=False), encoding='utf-8')
    audio = STUDIO / 'public' / 'audio' / f'ep{a.ep}.wav'; audio.parent.mkdir(parents=True, exist_ok=True)
    y = np.concatenate(out)
    wf.write(str(audio), SR, (np.clip(y, -1, 1) * 32767).astype(np.int16))
    print(f'{len(res)} lines + {len(sbs)} soundbites aligned, {offset - GAP:.1f} s -> src/data/ep{a.ep}-timing.json, {sb_json.name} and public/audio/ep{a.ep}.wav')

if __name__ == '__main__': main()

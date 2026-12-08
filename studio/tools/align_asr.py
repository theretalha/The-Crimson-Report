#!/usr/bin/env python3
"""Word-accurate line timing with speech recognition (faster-whisper, local, offline once the model is cached).

  python3 tools/align_asr.py 004 [--model small.en]

Use it when the pause-based aligner (align_ep.py) drifts, e.g. a TTS take that pauses inside sentences. Reads the same
inputs (episodes/NNN-*/narration-tts.txt, audio-in/epNNN/chNN.wav, one per [CHAPTER]) and rewrites src/data/epNNN-timing.json
in the same format and on the same clock as align_ep.py (chapters joined with a 0.6 s gap, public/audio/epNNN.wav).
Each script word is matched to a recognised word (difflib on normalised words); a line starts at its first matched word and
ends at its last; unmatched edges are interpolated. Prints a per-line confidence report; exit 1 if any line has no match.
"""
import os as _os, sys as _sys
if _os.name == 'nt' and not _sys.flags.utf8_mode and __name__ == '__main__':
    _sys.exit(__import__('subprocess').call([_sys.executable, '-X', 'utf8', *_sys.argv]))
import argparse, collections, difflib, importlib.util, json, pathlib, re, subprocess, sys

HERE = pathlib.Path(__file__).resolve().parent; STUDIO = HERE.parent
spec = importlib.util.spec_from_file_location('director', HERE / 'director.py'); D = importlib.util.module_from_spec(spec); spec.loader.exec_module(D)
NUM = {'2027': ['twenty', 'twenty', 'seven'], '2025': ['twenty', 'twenty', 'five'], '2026': ['twenty', 'twenty', 'six'], '2010': ['twenty', 'ten']}


def norm(w):
    w = w.lower().replace('’', "'")
    return re.sub(r"[^a-z0-9']", '', w)


def words_of(text):
    return [n for n in (norm(w) for w in re.split(r"[\s\-—]+", text)) if n]


def wav_dur(p):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(p)], capture_output=True, text=True).stdout
    return float(out.strip())


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('ep'); ap.add_argument('--model', default='small.en'); ap.add_argument('--wav-dir'); ap.add_argument('--source', help='one long take: cut it into chapter WAVs at the recognised boundaries first')
    a = ap.parse_args()
    ep = sorted((STUDIO.parent / 'episodes').glob(f'{a.ep}-*'))[0]
    lines = D.load_lines(str(ep / 'narration-tts.txt'))
    chapters = collections.OrderedDict()
    for i, ln in enumerate(lines): chapters.setdefault(ln['chapter'], []).append((i, ln['text']))
    from faster_whisper import WhisperModel
    model = WhisperModel(a.model, device='cpu', compute_type='int8')
    wav_dir = pathlib.Path(a.wav_dir or STUDIO / 'audio-in' / f'ep{a.ep}')
    if a.source:   # one long take: find the chapter boundaries from the words, then cut chNN.wav
        import numpy as np
        pcm = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', a.source, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, dtype=np.float32)
        segs, _ = model.transcribe(pcm, language='en', word_timestamps=True, beam_size=5, vad_filter=False)
        asr = [(norm(w.word), w.start, w.end) for s in segs for w in (s.words or []) if norm(w.word)]
        script, owner = [], []
        for i, ln in enumerate(lines):
            for w in words_of(ln['text']): script.append(w); owner.append(i)
        sm = difflib.SequenceMatcher(None, script, [x[0] for x in asr], autojunk=False)
        m = {blk.a + k: blk.b + k for blk in sm.get_matching_blocks() for k in range(blk.size)}
        firsts = [i for i, _ in [items[0] for items in chapters.values()]][1:]
        total, cuts = wav_dur(a.source), []
        for fi in firsts:
            ks = [k for k, o in enumerate(owner) if o == fi and k in m]          # first heard word of the chapter's first line
            prev = [k for k, o in enumerate(owner) if o == fi - 1 and k in m]   # last heard word of the line before
            if not ks or not prev: sys.exit(f'cannot place the chapter boundary before line {fi} (words not recognised)')
            cuts.append(round((asr[m[prev[-1]]][2] + asr[m[ks[0]]][1]) / 2, 3))
        edges = [0.0, *cuts, total]
        wav_dir.mkdir(parents=True, exist_ok=True)
        for old in wav_dir.glob('*.wav'): old.unlink()
        for k in range(len(edges) - 1):
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a.source, '-ss', str(edges[k]), '-to', str(edges[k + 1]), '-c:a', 'pcm_s16le', str(wav_dir / f'ch{k:02d}.wav')], check=True)
        print(f'cut {a.source} into {len(edges) - 1} chapter WAVs at {cuts}')
        # rebuild the joined voice track exactly like align_ep.py (0.6 s gap between chapters)
        ws = sorted(wav_dir.glob('*.wav')); n = len(ws); cmd = ['ffmpeg', '-v', 'error', '-y']
        for w in ws: cmd += ['-i', str(w)]
        fc = ''.join(f'[{i}:a]aresample=48000,apad=pad_dur=0.6[a{i}];' if i < n - 1 else f'[{i}:a]aresample=48000[a{i}];' for i in range(n))
        fc += ''.join(f'[a{i}]' for i in range(n)) + f'concat=n={n}:v=0:a=1[out]'
        subprocess.run(cmd + ['-filter_complex', fc, '-map', '[out]', str(STUDIO / 'public' / 'audio' / f'ep{a.ep}.wav')], check=True)
    wavs = sorted(wav_dir.glob('*.wav'))
    if len(wavs) != len(chapters): sys.exit(f'{len(chapters)} chapters but {len(wavs)} WAVs')
    res, offset, GAP, weak = [None] * len(lines), 0.0, 0.6, []
    for (name, items), wav in zip(chapters.items(), wavs):
        dur = wav_dur(wav)
        prompt = ' '.join(t for _, t in items)[:800]
        import numpy as np   # decode with ffmpeg (avoids PyAV version mismatches)
        pcm = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(wav), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, dtype=np.float32)
        segs, _ = model.transcribe(pcm, language='en', word_timestamps=True, beam_size=5, initial_prompt=prompt, vad_filter=False, condition_on_previous_text=False, no_speech_threshold=0.9, compression_ratio_threshold=3.0, log_prob_threshold=-2.0)
        asr = [(norm(w.word), w.start, w.end) for s in segs for w in (s.words or []) if norm(w.word)]
        script, owner = [], []
        for i, t in items:
            for w in words_of(t): script.append(w); owner.append(i)
        sm = difflib.SequenceMatcher(None, script, [x[0] for x in asr], autojunk=False)
        match = {}
        for blk in sm.get_matching_blocks():
            for k in range(blk.size): match[blk.a + k] = blk.b + k
        # per line: first and last matched word
        for i, t in items:
            idx = [k for k, o in enumerate(owner) if o == i]
            got = [match[k] for k in idx if k in match]
            n = len(idx)
            if got:
                s, e = asr[got[0]][1], asr[got[-1]][2]
                first_k = next(k for k in idx if k in match); last_k = next(k for k in reversed(idx) if k in match)
                # unmatched words at the edges: stretch by ~0.33 s per word
                s -= 0.33 * (first_k - idx[0]); e += 0.33 * (idx[-1] - last_k)
                res[i] = {'s': max(0.0, s), 'e': min(dur, e), 'conf': len(got) / n}
                if len(got) / n < 0.5: weak.append(i)
            else:
                res[i] = None; weak.append(i)
        # lines with no match: share the gap between the neighbouring matched lines in proportion to their word counts
        ids = [i for i, _ in items]
        j = 0
        while j < len(ids):
            if res[ids[j]] is not None: j += 1; continue
            k = j
            while k < len(ids) and res[ids[k]] is None: k += 1
            lo = res[ids[j - 1]]['e'] if j else 0.0
            hi = res[ids[k]]['s'] if k < len(ids) else dur
            ws = [max(1, len(words_of(lines[ids[m]]['text']))) for m in range(j, k)]
            span = max(0.2 * (k - j), hi - lo - 0.1); cur = lo + 0.05
            for m, w in zip(range(j, k), ws):
                dd = span * w / sum(ws)
                res[ids[m]] = {'s': cur, 'e': cur + dd - 0.05, 'conf': 0.0}; cur += dd
            j = k
        # monotonic, then write on the joined clock
        for j, i in enumerate(ids):
            r = res[i]
            if j: r['s'] = max(r['s'], res[ids[j - 1]]['e'] + 0.02)
            r['e'] = max(r['e'], r['s'] + 0.2)
        raw = {i: dict(res[i]) for i in ids}
        for j, i in enumerate(ids):
            r = raw[i]
            nxt = raw[ids[j + 1]]['s'] if j + 1 < len(ids) else dur
            # a line starts a little before its first word (breath), never before the previous line ends
            start = max(r['s'] - 0.12, raw[ids[j - 1]]['e'] if j else 0.0)
            res[i] = {'text': lines[i]['text'], 'start': round(start + offset, 3), 'speechEnd': round(r['e'] + offset, 3),
                      'next': round(nxt - 0.12 + offset if j + 1 < len(ids) else dur + offset, 3), 'conf': round(r['conf'], 2)}
        print(f'  {name}: {len(items)} lines, {dur:.1f} s, {len(asr)} words heard, {sum(1 for i in ids if res[i]["conf"] >= 0.8)}/{len(ids)} lines >= 80% matched')
        offset += dur + GAP
    out = STUDIO / 'src' / 'data' / f'ep{a.ep}-timing.json'
    out.write_text(json.dumps([{k: v for k, v in r.items() if k != 'conf'} for r in res], indent=1, ensure_ascii=False), encoding='utf-8')
    (STUDIO / 'out' / f'ep{a.ep}').mkdir(parents=True, exist_ok=True)
    (STUDIO / 'out' / f'ep{a.ep}' / 'align-asr.json').write_text(json.dumps(res, indent=1, ensure_ascii=False), encoding='utf-8')
    print(f'{len(res)} lines -> {out.relative_to(STUDIO)}; weak (<50% words matched): {weak or "none"}')
    sys.exit(1 if any(r['conf'] == 0 for r in res) else 0)


if __name__ == '__main__':
    main()

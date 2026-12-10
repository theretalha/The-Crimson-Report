#!/usr/bin/env python3
"""Soundbites: short clips of a real person saying the line in their own voice (DIRECTOR-NOTES 45).

  python3 tools/soundbites.py check NNN      # rules (licence, source, length, subtitles, count, balance); exit 1 on an ERROR
  python3 tools/soundbites.py fetch NNN      # download or pick up each clip, trim it, write video + audio (run on the LAPTOP)
  python3 tools/soundbites.py tts NNN        # paste-ready TTS files episodes/NNN-slug/tts/chNN.txt, WITHOUT the [SOUNDBITE] lines
  python3 tools/soundbites.py --selftest     # offline test

HOW IT FITS THE PIPELINE
1. Script (Stage 1): put a line `[SOUNDBITE <id>]` on its own between two narration lines. The narrator sets it up before
   ("Here's how the Treasury Secretary put it.") and may name the speaker after. The marker is NOT read by the TTS voice.
2. assets-todo.md gets a table under a heading that says "Soundbites":
     ## 4. Soundbites -> `studio/public/assets/epNNN/soundbites/`
     | Soundbite | Speaker | Role | Source | Licence | In | Out | Words (exact) | Side |
     |---|---|---|---|---|---|---|---|---|
     | `bessent-sept24` | Scott Bessent | Treasury Secretary | https://media.defense.gov/.../x.mp4 | PD-USGov | 0:12.0 | 0:19.5 | "We are not ..." | US |
   Source = a DIRECT media URL (Commons upload, DVIDS, archive.org, a .gov file), a Commons `File:` title, or `manual`.
   For `manual` (or when a download fails) save the file yourself as studio/audio-in/epNNN/soundbites/<id>.<ext>; fetch picks it up.
   Never a TV network or a channel's YouTube upload (Content ID claims): those hosts are refused.
3. Stage 2: `fetch` trims each clip to In-Out -> public/assets/epNNN/soundbites/<id>.mp4 (muted picture for the frame) and <id>.wav
   (its own voice). align_ep.py opens a gap of exactly that length between the two narration lines and drops the clip audio in it at
   the narrator's loudness, so mix_audio.py ducks the bed under it like under the narrator. TTS workflow does not change.
4. Stage 3: src/data/soundbites.ts `withSoundbites()` inserts a `soundbite` compose scene (framed clip, name tape, source tag,
   subtitles = the exact words). Missing clips get a dark placeholder so stills work; the ship gate refuses placeholders.
"""
import os as _os, sys as _sys
if _os.name == 'nt' and not _sys.flags.utf8_mode and __name__ == '__main__':   # Windows: default encoding is cp1252, our files are UTF-8
    _sys.exit(__import__('subprocess').call([_sys.executable, '-X', 'utf8', *_sys.argv]))
import json, pathlib, re, shutil, subprocess, sys, tempfile, urllib.parse
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import voices as VOICES

HERE = pathlib.Path(__file__).resolve().parent; STUDIO = HERE.parent; EPISODES = STUDIO.parent / 'episodes'
MARK = re.compile(r'^\[SOUNDBITE\s+([A-Za-z0-9_-]+)\s*\]$', re.I)
CHAPTER = re.compile(r'\[CHAPTER\s+(\d+)\s*[—-]\s*(.*)\]')
LICENCES = re.compile(r'^(pd|pd-usgov|pd-gov|public domain|cc0|cc[ -]?by(?:[ -]sa)?(?:[ -]\d\.\d)?)$', re.I)
BANNED = re.compile(r'(^|\.)(youtube\.com|youtu\.be|cnn\.com|nbcnews\.com|nbc\.com|cnbc\.com|reuters\.com|bloomberg\.com|foxnews\.com|foxbusiness\.com|bbc\.co\.uk|bbc\.com|abcnews\.go\.com|cbsnews\.com|apnews\.com|wsj\.com|ft\.com|skynews\.com|aljazeera\.com|tiktok\.com|instagram\.com|x\.com|twitter\.com|facebook\.com)$', re.I)
MEDIA = ('.mp4', '.webm', '.mov', '.m4v', '.ogv', '.mkv', '.mp3', '.wav', '.m4a', '.ogg', '.oga', '.flac')
MAX_S, MIN_S, MAX_PER_EP, PAD = 10.0, 2.0, 10, 0.45   # PAD = silence before and after the clip inside the gap


def ep_dir(n):
    d = sorted(EPISODES.glob(f'{n}-*'))
    if not d: sys.exit(f'no episodes/{n}-* folder')
    return d[0]


def tsec(s):
    """'1:02.5' / '62.5' / '0:12' -> seconds"""
    s = (s or '').strip()
    if not s: return None
    parts = s.split(':')
    try:
        v = 0.0
        for p in parts: v = v * 60 + float(p)
        return round(v, 3)
    except ValueError: return None


def markers(narr_text):
    """-> [{id, after, chapter}] where `after` is the global index of the narration line just before the marker (same count as director.load_lines)."""
    out, n, started, chapter = [], 0, False, ''
    for raw in narr_text.splitlines():
        s = raw.strip()
        m = CHAPTER.match(s)
        if m: started, chapter = True, f'{int(m.group(1)):02d}'; continue
        if not started or not s: continue
        mk = MARK.match(s)
        if mk: out.append({'id': mk.group(1), 'after': n - 1, 'chapter': chapter}); continue
        if re.sub(r'<[^>]+>', ' ', s).strip(): n += 1
    return out


def table(todo_text):
    """-> {id: row} from the table under a heading containing 'soundbite'."""
    rows, on, cols = {}, False, None
    for raw in todo_text.splitlines():
        line = raw.strip()
        if re.match(r'^#{1,4}\s', line): on, cols = bool(re.search(r'soundbite', line, re.I)), None; continue
        if not on or not line.startswith('|') or re.match(r'^\|[\s:|-]+\|?$', line): continue
        cells = [c.strip() for c in line.strip('|').split('|')]
        if cols is None: cols = [re.sub(r'\W.*', '', c.lower()) for c in cells]; continue   # header row: soundbite speaker role source licence in out words side
        r = dict(zip(cols, cells))
        m = re.search(r'`([^`]+)`', r.get('soundbite', ''))
        if not m: continue
        t_in, t_out = tsec(r.get('in')), tsec(r.get('out'))
        rows[m.group(1)] = {'id': m.group(1), 'speaker': r.get('speaker', ''), 'role': r.get('role', ''), 'src': r.get('source', ''),
                            'licence': r.get('licence', ''), 'in': t_in, 'out': t_out,
                            'dur': round(t_out - t_in, 3) if t_in is not None and t_out is not None else None,
                            'words': r.get('words', '').strip().strip('"“”'), 'side': r.get('side', '').strip(), 'crop': float(r.get('crop') or 1)}
    return rows


def host(url):
    try: return urllib.parse.urlparse(url).hostname or ''
    except ValueError: return ''


def check_rows(marks, rows):
    """-> (errors, warnings) as strings. Used by `check`, director.py (R-SOUNDBITE) and stage.py."""
    E, W = [], []
    if len(marks) > MAX_PER_EP: E.append(f'{len(marks)} soundbites: keep it to {MAX_PER_EP} or fewer (one every 60-90 s at most)')
    seen = set()
    for i, m in enumerate(marks):
        sid = m['id']
        if sid in seen: E.append(f'{sid}: used twice in the script')
        seen.add(sid)
        if m['after'] < 0: E.append(f'{sid}: a soundbite cannot come before the first narration line'); continue
        if i and marks[i - 1]['after'] == m['after']: E.append(f'{sid}: two soundbites back to back: put narration between them')
        r = rows.get(sid)
        if not r: E.append(f'{sid}: [SOUNDBITE {sid}] has no row in the assets-todo.md Soundbites table'); continue
        if not LICENCES.match(r['licence']): E.append(f"{sid}: licence '{r['licence']}' is not free (allowed: PD, PD-USGov, CC0, CC BY, CC BY-SA)")
        h = host(r['src'])
        if h and BANNED.search(h): E.append(f'{sid}: source host {h} is a network/platform upload (Content ID risk): use the government or Commons original')
        if not (r['src'].lower() == 'manual' or r['src'].startswith('File:') or r['src'].startswith('http')): E.append(f"{sid}: source must be a direct media URL, a Commons File: title, or 'manual'")
        if r['dur'] is None: E.append(f'{sid}: In/Out times missing or unreadable (use 0:12.0)')
        elif r['dur'] > MAX_S: E.append(f"{sid}: {r['dur']:.1f} s is too long (max {MAX_S:.0f} s)")
        elif r['dur'] < MIN_S: E.append(f"{sid}: {r['dur']:.1f} s is too short to land (min {MIN_S:.0f} s)")
        if len(r['words'].split()) < 3: E.append(f'{sid}: Words (exact) is empty: the subtitles show the exact words, never a paraphrase')
        if not r['speaker']: E.append(f'{sid}: Speaker is empty (the name tape needs it)')
    for sid in rows:
        if sid not in seen: W.append(f'{sid}: row in the Soundbites table but no [SOUNDBITE {sid}] in the script')
    sides = {rows[m['id']]['side'].upper() for m in marks if m['id'] in rows and rows[m['id']]['side']}
    if len(marks) >= 3 and len(sides) == 1: W.append(f"all soundbites are from one side ({sides.pop()}): balance rule, give the other side its own voice")
    return E, W


def load(n):
    d = ep_dir(n)
    narr = (d / 'narration-tts.txt').read_text(encoding='utf-8')
    todo = d / 'assets-todo.md'
    return d, markers(narr), table(todo.read_text(encoding='utf-8') if todo.exists() else '')


def out_paths(n, sid):
    base = STUDIO / 'public' / 'assets' / f'ep{n}' / 'soundbites'
    return base / f'{sid}.mp4', base / f'{sid}.wav'


def status(n):
    """-> {id: 'ok'|'placeholder'|'missing'} from the soundbites manifest"""
    mp = STUDIO / 'public' / 'assets' / f'ep{n}' / 'soundbites' / 'manifest.json'
    got = {m['id']: m['status'] for m in json.loads(mp.read_text(encoding='utf-8'))} if mp.exists() else {}
    _, marks, _ = load(n)
    return {m['id']: got.get(m['id'], 'missing') for m in marks}


# ---------------------------------------------------------------- fetch
def ff(*args):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, args)], check=True)


def download(r, raw_dir):
    """-> (path or None, credit, note)"""
    sid, src = r['id'], r['src']
    manual = sorted(p for p in raw_dir.glob(f'{sid}.*') if p.suffix.lower() in MEDIA)
    if manual: return manual[0], f"{r['speaker']}: {src} ({r['licence']})", 'manual file'
    if src.lower() == 'manual': return None, '', f'save the clip as {raw_dir.relative_to(STUDIO)}/{sid}.mp4'
    sys.path.insert(0, str(HERE)); import fetch_assets as FA
    if src.startswith('File:'):
        info = FA.commons_info(src)
        if not info: return None, '', f'Commons file not found: {src}'
        lic = FA.usable(info)
        if not lic: return None, '', f'Commons licence is not free: {src}'
        url, credit = info['url'], f"{r['speaker']}: {lic['credit']}, {src}"
    else:
        url, credit = src, f"{r['speaker']}: {src} ({r['licence']})"
        if BANNED.search(host(url)): return None, '', f'refused host {host(url)}'
    ext = pathlib.Path(urllib.parse.urlparse(url).path).suffix.lower()
    if ext not in MEDIA: return None, '', f'not a direct media file ({ext or "no extension"}): download it yourself to {raw_dir.relative_to(STUDIO)}/{sid}.mp4'
    raw_dir.mkdir(parents=True, exist_ok=True)
    dest = raw_dir / f'{sid}{ext}'
    try: dest.write_bytes(FA.http_get(url, binary=True))
    except Exception as e: return None, '', f'download failed ({e.__class__.__name__}): save it as {dest.relative_to(STUDIO)}'
    return dest, credit, 'downloaded'


def has_video(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=codec_type', '-of', 'csv=p=0', str(path)], capture_output=True, text=True).stdout
    return 'video' in out


def trim(raw, r, mp4, wav):
    mp4.parent.mkdir(parents=True, exist_ok=True)
    a, b = r['in'], r['out']
    if has_video(raw):
        ff('-ss', a, '-to', b, '-i', raw, '-an', '-vf', 'scale=1280:-2,fps=30', '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', mp4)
    else:   # audio-only source (a radio interview, a press call): a dark frame, the name tape carries the picture
        ff('-f', 'lavfi', '-i', f'color=c=0x1C1C1F:s=1280x720:d={b - a}:r=30', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', mp4)
    ff('-ss', a, '-to', b, '-i', raw, '-vn', '-ac', '1', '-ar', '48000', wav)


def placeholder(r, mp4, wav):
    mp4.parent.mkdir(parents=True, exist_ok=True)
    d = r['dur'] or 5
    ff('-f', 'lavfi', '-i', f'color=c=0x1C1C1F:s=1280x720:d={d}:r=30', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', mp4)
    ff('-f', 'lavfi', '-i', f'anullsrc=r=48000:cl=mono', '-t', d, wav)


def fetch(n, force=False):
    d, marks, rows = load(n)
    E, W = check_rows(marks, rows)
    for w in W: print('WARN ', w)
    raw_dir = STUDIO / 'audio-in' / f'ep{n}' / 'soundbites'
    man, credits = [], ['# Soundbite credits', '']
    for m in marks:
        r = rows.get(m['id'])
        if not r or r['dur'] is None: print('SKIP ', m['id'], '(no valid table row)'); continue
        mp4, wav = out_paths(n, r['id'])
        if any(e.startswith(r['id'] + ':') for e in E):
            print('REFUSED', r['id'], [e for e in E if e.startswith(r['id'] + ':')]); placeholder(r, mp4, wav)
            man.append({'id': r['id'], 'status': 'placeholder', 'note': 'refused by the rules'}); continue
        raw, credit, note = download(r, raw_dir)
        if raw:
            trim(raw, r, mp4, wav); st = 'ok'; credits.append(f"- `{r['id']}` {credit}, {r['in']}-{r['out']} s")
        else:
            placeholder(r, mp4, wav); st = 'placeholder'
        print(f"{st.upper():12s}{r['id']}  ({note})")
        man.append({'id': r['id'], 'status': st, 'note': note, 'credit': credit, 'dur': r['dur']})
    base = STUDIO / 'public' / 'assets' / f'ep{n}' / 'soundbites'
    base.mkdir(parents=True, exist_ok=True)
    (base / 'manifest.json').write_text(json.dumps(man, indent=1, ensure_ascii=False), encoding='utf-8')
    (base / 'CREDITS.md').write_text('\n'.join(credits) + '\n', encoding='utf-8')
    pend = [x['id'] for x in man if x['status'] != 'ok']
    print(f"{len(man) - len(pend)}/{len(man)} soundbites ready" + (f"; placeholders: {', '.join(pend)}" if pend else ''))


def tts(n):
    d = ep_dir(n); out = d / 'tts'; out.mkdir(exist_ok=True)
    cur, chapters = None, {}
    for raw in (d / 'narration-tts.txt').read_text(encoding='utf-8').splitlines():
        s = raw.strip(); m = CHAPTER.match(s)
        if m: cur = int(m.group(1)); chapters[cur] = []; continue
        if cur is None or not s or MARK.match(s): continue
        chapters[cur].append(s)
    two = any(VOICES.split(l)[0] == 'q' for ls in chapters.values() for l in ls)   # `Q:` lines -> two-speaker script (DIRECTOR-NOTES 72)
    for k, lines in chapters.items():
        body = VOICES.tts_chapter(lines) if two else '\n\n'.join(lines) + '\n'
        (out / f'ch{k:02d}.txt').write_text(body, encoding='utf-8')
    if two: (out / 'two-voice-setup.txt').write_text(VOICES.SETUP, encoding='utf-8')
    print(f'{len(chapters)} chapter files -> {out.relative_to(STUDIO.parent)} (no [SOUNDBITE] lines; paste one per AI Studio run)'
          + ('; TWO-SPEAKER script: see tts/two-voice-setup.txt' if two else ''))


# ---------------------------------------------------------------- selftest
def selftest():
    narr = ('Style box\n[CHAPTER 0 - ONE]\nFirst line.\nHere is how he put it. <short pause>\n[SOUNDBITE gov-a]\nThat was the secretary.\n'
            '[CHAPTER 1 - TWO]\nSecond chapter line.\n[SOUNDBITE cnn-b]\nLast line.\n')
    mk = markers(narr)
    assert [(m['id'], m['after']) for m in mk] == [('gov-a', 1), ('cnn-b', 3)], mk
    todo = ('## 4. Soundbites -> `studio/public/assets/ep999/soundbites/`\n'
            '| Soundbite | Speaker | Role | Source | Licence | In | Out | Words (exact) | Side |\n|---|---|---|---|---|---|---|---|---|\n'
            '| `gov-a` | Jane Roe | Secretary | https://media.defense.gov/x/clip.mp4 | PD-USGov | 0:10 | 0:16.5 | "We will not move first." | US |\n'
            '| `cnn-b` | John Doe | Analyst | https://www.cnn.com/v/x.mp4 | CC BY | 1:00 | 1:20 | "" | US |\n'
            '## 5. Other\n| `x.jpg` | File:X.jpg | pd |\n')
    rows = table(todo)
    assert set(rows) == {'gov-a', 'cnn-b'} and rows['gov-a']['dur'] == 6.5, rows
    E, W = check_rows(mk, rows)
    assert not any(e.startswith('gov-a') for e in E), E
    assert any('cnn.com' in e for e in E) and any('too long' in e for e in E) and any('exact words' in e for e in E), E
    assert check_rows([{'id': 'gov-a', 'after': 0, 'chapter': '00'}, {'id': 'gov-a', 'after': 0, 'chapter': '00'}], rows)[0]
    print('soundbites selftest: OK')


if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == '--selftest': selftest(); sys.exit(0)
    if len(sys.argv) < 3 or sys.argv[1] not in ('check', 'fetch', 'tts') or not re.fullmatch(r'\d{3}', sys.argv[2]): sys.exit(__doc__)
    cmd, n = sys.argv[1], sys.argv[2]
    if cmd == 'check':
        _, marks, rows = load(n); E, W = check_rows(marks, rows)
        for w in W: print('WARN ', w)
        for e in E: print('ERROR', e)
        print(f'{len(marks)} soundbites, {len(E)} errors'); sys.exit(1 if E else 0)
    elif cmd == 'fetch': fetch(n)
    else: tts(n)

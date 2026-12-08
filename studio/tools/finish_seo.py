#!/usr/bin/env python3
"""Finish a long-form episode's SEO the moment the render exists (DIRECTOR-NOTES 64; skill crimson-youtube-seo).

  python3 tools/finish_seo.py 005 [--write]

Reads episodes/NNN-*/youtube-metadata.md and the final render, then:
  1. checks the YouTube limits and the channel rules (title <= 100 chars and 50-65 preferred, description <= 5,000, exactly 3 hashtags on the last
     line, chapters start at 0:00 with >= 3 entries of >= 10 s, tags about 400-500 characters),
  2. recomputes the chapter times from the real render (out/epNNN-scenes.json); with --write the times in youtube-metadata.md are replaced,
  3. builds out/epNNN/upload/: the video under a keyword file name (slug of the title), the SRT regenerated from the real word timing
     (src/data/epNNN-timing.json), any thumbnails from out/epNNN/thumbs/, and upload-checklist.txt (title, description, tags, hashtags, file names).
Never overwrites the master render; prints every problem and exits 1 if a hard limit is broken.
"""
import argparse, json, pathlib, re, shutil, sys

HERE = pathlib.Path(__file__).resolve().parent; STUDIO = HERE.parent; ROOT = STUDIO.parent
STOP = {'a', 'an', 'the', 'of', 'and', 'to', 'in', 'on', 'for', 'is', 'are', 'what', 'just'}


def section(md, name):
    m = re.search(r'^## %s[^\n]*\n(.*?)(?=^## |\Z)' % re.escape(name), md, re.S | re.M)
    return m.group(1).strip('\n') if m else ''


def title_of(md):
    t = section(md, 'Title')
    line = next((l.strip() for l in t.splitlines() if l.strip()), '')
    if '`: ' in line: line = line.split('`: ', 1)[1]          # "Use **T1** from `packaging.md`: <title>"
    return re.sub(r'\*\*', '', line).strip()


def slug(title):
    words = [w for w in re.sub(r"[^a-z0-9 ]+", ' ', title.lower().replace("'", '').replace('.', '')).split() if w not in STOP]
    s = '-'.join(words)
    return s[:70].rstrip('-')


def mmss(x):
    x = int(round(x)); return f'{x // 60}:{x % 60:02d}' if x < 3600 else f'{x // 3600}:{x % 3600 // 60:02d}:{x % 60:02d}'


def chapter_starts(n):
    sc = json.load(open(STUDIO / f'out/ep{n}-scenes.json', encoding='utf-8'))
    out, t = [], 0.0
    for s in sc:
        if not out or out[-1][0] != s.get('chapter'): out.append((s.get('chapter'), t))
        t += s['seconds']
    return out, t


def srt(n, dst):
    t = json.load(open(STUDIO / f'src/data/ep{n}-timing.json', encoding='utf-8'))
    def ts(x):
        ms = int(round(x * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
        return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'
    out, k = [], 0
    for l in t:
        text = re.sub(r'<[^>]+>', '', l['text']).strip(); start, end = l['start'], l['speechEnd']
        groups, cur = [], ''
        for p in re.split(r'(?<=[.?!])\s+', text):
            if cur and len(cur) + len(p) + 1 > 84: groups.append(cur); cur = p
            else: cur = (cur + ' ' + p).strip()
        if cur: groups.append(cur)
        tot = sum(len(g) for g in groups) or 1; pos = start
        for g in groups:
            d = (end - start) * len(g) / tot; k += 1
            out.append(f'{k}\n{ts(pos)} --> {ts(pos + d - 0.05)}\n{g}\n'); pos += d
    pathlib.Path(dst).write_text('\n'.join(out), encoding='utf-8')
    return k


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('ep'); ap.add_argument('--write', action='store_true'); a = ap.parse_args()
    n = a.ep
    ed = sorted((ROOT / 'episodes').glob(f'{n}-*'))[0]
    mdp = ed / 'youtube-metadata.md'
    if not mdp.exists(): sys.exit(f'{mdp} is missing: write the metadata first (skill crimson-youtube-seo)')
    md = mdp.read_text(encoding='utf-8')
    bad, warn = [], []
    title = title_of(md)
    if not title: bad.append('no title found under "## Title"')
    if len(title) > 100: bad.append(f'title is {len(title)} characters (limit 100)')
    elif not 50 <= len(title) <= 65: warn.append(f'title is {len(title)} characters (50-65 preferred)')
    if title != title.title() and title.isupper(): warn.append('title is ALL CAPS')
    desc = section(md, 'Description')
    if len(desc) > 5000: bad.append(f'description is {len(desc)} characters (limit 5,000)')
    first = next((l for l in desc.splitlines() if l.strip()), '')
    if len(first) < 80: warn.append('description line 1 is short: put the search phrase and the stake in the first ~150 characters')
    tags_line = next((l for l in desc.splitlines()[::-1] if l.strip().startswith('#')), '')
    hashtags = re.findall(r'#\w+', tags_line)
    if len(hashtags) != 3: bad.append(f'the last description line must hold exactly 3 hashtags (found {len(hashtags)})')
    tags = [t.strip() for t in section(md, 'Tags').replace('\n', ' ').split(',') if t.strip()]
    tchars = len(', '.join(tags))
    if not 5 <= len(tags) <= 15: warn.append(f'{len(tags)} tags (5-15 preferred)')
    if tchars > 500: warn.append(f'tags total {tchars} characters (about 400-500)')
    # chapters from the real render
    starts, total = chapter_starts(n)
    lines = desc.splitlines()
    idx = [i for i, l in enumerate(lines) if re.match(r'^\d+:\d{2}(:\d{2})?\s+\S', l.strip())]
    if len(starts) < 3: bad.append('fewer than 3 chapters in the render')
    if len(idx) != len(starts):
        warn.append(f'metadata has {len(idx)} chapter lines, the render has {len(starts)}; real times: ' + ', '.join(f'{mmss(t)} {c}' for c, t in starts))
    else:
        new = []
        for (c, t), i in zip(starts, idx):
            name = re.sub(r'^\d+:\d{2}(:\d{2})?\s+', '', lines[i].strip())
            new.append((i, f'{mmss(t)} {name}'))
        if new[0][1].split()[0] != '0:00': bad.append('chapters must start at 0:00')
        gaps = [starts[i + 1][1] - starts[i][1] for i in range(len(starts) - 1)] + [total - starts[-1][1]]
        if min(gaps) < 10: bad.append('a chapter is shorter than 10 s')
        changed = [(i, s) for i, s in new if lines[i].strip() != s]
        if changed and a.write:
            for i, s in changed: lines[i] = s
            mdp.write_text(md.replace(desc, '\n'.join(lines)), encoding='utf-8'); print(f'chapter times updated in {mdp.name} ({len(changed)} lines)')
        elif changed: warn.append('chapter times differ from the render: run with --write')
    # upload folder
    sl = slug(title); up = STUDIO / f'out/ep{n}/upload'; up.mkdir(parents=True, exist_ok=True)
    vid = STUDIO / f'out/ep{n}/EP{n}.mp4'
    if vid.exists(): shutil.copy(vid, up / f'{sl}.mp4')
    else: bad.append(f'{vid} is missing: render first')
    cues = srt(n, up / f'{sl}.srt')
    th = STUDIO / f'out/ep{n}/thumbs'
    if th.exists():
        for p in sorted(th.glob('*.png')) + sorted(th.glob('*.jpg')): shutil.copy(p, up / f'{sl}-thumbnail-{p.stem}{p.suffix}')
    else: warn.append(f'no thumbnails in {th}: put the finished 1280x720 files there and run again')
    (up / 'upload-checklist.txt').write_text('\n'.join([
        f'TITLE ({len(title)}): {title}', f'FILE: {sl}.mp4', f'SRT: {sl}.srt ({cues} cues)', f'HASHTAGS: {" ".join(hashtags)}',
        f'TAGS ({len(tags)}, {tchars} chars): {", ".join(tags)}', f'DESCRIPTION ({len(desc)} chars): see youtube-metadata.md', 'CHAPTERS: ' + ' | '.join(f'{mmss(t)} {c}' for c, t in starts),
        '', 'Before publishing: Test & compare thumbnails (packaging.md), related Shorts linked, pinned comment, corrections section checked.']) + '\n', encoding='utf-8')
    print(f'upload folder: {up}  ({sl}.mp4, {sl}.srt, upload-checklist.txt)')
    for w in warn: print('WARN ', w)
    for b in bad: print('ERROR', b)
    if bad: sys.exit(1)
    print('SEO finished: no hard-limit problems')


if __name__ == '__main__':
    main()

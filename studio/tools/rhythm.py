#!/usr/bin/env python3
"""Visual change rhythm (DIRECTOR-NOTES 73).

Two kinds of change:
  CUT  = a full picture change: a new layout, a camera move onto a new subject or a new technique view
         (at least half the frame changes). Adding a tag to the same layout is not a cut.
  BEAT = a smaller motion: a prop drawing on, a number counting, a map highlight, a zoom.

Targets (from Ask Studio on EP 009's retention, Dec 10, 2026; EP 009 lost half its viewers by 0:29
with one full change every ~23 s, Crayon Capital's 804K-view video changes every ~2 s):
  0:00-1:00   a CUT at least every 6 s, a BEAT at least every 3 s
  after 1:00  a CUT at least every 12 s, a BEAT at least every 5 s
From EP 011 (DIRECTOR-NOTES 76, Paper Billions review, Dec 11, 2026): a CUT at least every 5 s and a BEAT at least
every 3 s for the WHOLE video (use_ep(n) switches the limits; EP 010 keeps the old ones).
A shot-list entry with `HOLD: <reason>` may hold longer on purpose (a soundbite, a revelation pause).

Shot-list syntax (checked by director.py as R-RHYTHM, episodes 010 and later):
  ### L12 · 62.3 s          entry start = a BEAT
  SEE: CUT: ...             SEE starting with CUT = a CUT at the entry start
  TIMING: tanker@63.1 cut@66.0   every @time is a BEAT; cut@t is also a CUT

CLI:
  python3 tools/rhythm.py measure out/ep010/EP010.mp4 [--seconds 300]   measure a rendered video
  python3 tools/rhythm.py preview 010        render the first 60 s at low resolution and measure it (stage 3)
  python3 tools/rhythm.py --selftest
"""
import argparse, os, re, subprocess, sys

INTRO = 60.0
CUT_MAX = (6.0, 12.0)    # (first minute, rest)
BEAT_MAX = (3.0, 5.0)
FULL_FRAC, SMALL_FRAC = 0.08, 0.03   # pixel-share thresholds that work on dark frames too
FULL_DIFF = 25           # mean 0-255 pixel change at 64x36 that counts as a full picture change
SMALL_DIFF = 8
APPLY_FROM_EP = 10
FAST_FROM_EP = 11        # DIRECTOR-NOTES 76: cut every 5 s, beat every 3 s, whole video
CUT_FAST, BEAT_FAST = (5.0, 5.0), (3.0, 3.0)


def use_ep(ep):
    """Pick the limits for an episode number (EP 011 on: the faster whole-video rhythm)."""
    global CUT_MAX, BEAT_MAX
    fast = str(ep).isdigit() and int(ep) >= FAST_FROM_EP
    CUT_MAX, BEAT_MAX = (CUT_FAST, BEAT_FAST) if fast else ((6.0, 12.0), (3.0, 5.0))

HEAD = re.compile(r'^#{2,4}\s*L(\d+)\b.*?([\d.]+)\s*s\b')
TIME = re.compile(r'([A-Za-z0-9\'’._-]+)@([\d.]+)')


def limit(kind, t):
    a, b = CUT_MAX if kind == 'cut' else BEAT_MAX
    return a if t < INTRO else b


def entry_times(path):
    """{line: start seconds} from the `### L12 · 62.3 s` headers."""
    out = {}
    for raw in open(path, encoding='utf-8'):
        m = HEAD.match(raw.strip())
        if m: out[int(m.group(1))] = float(m.group(2))
    return out


def events(blocks, starts):
    """-> cuts, beats, holds: lists of (time, line)."""
    cuts, beats, holds = [], [], set()
    for i in sorted(starts):
        b = blocks.get(i) or {}; t0 = starts[i]
        beats.append((t0, i))
        if re.match(r'\s*CUT\b', b.get('SEE', ''), re.I) or i == min(starts): cuts.append((t0, i))
        for word, t in TIME.findall(b.get('TIMING', '')):
            t = float(t); beats.append((t, i))
            if word.lower() == 'cut': cuts.append((t, i))
        if b.get('HOLD'): holds.add(i)
    return sorted(cuts), sorted(beats), holds


def gaps(ev, kind, holds, end):
    """Gaps longer than the limit; the gap belongs to the line where it starts."""
    bad = []
    pts = ev + [(end, None)]
    for (t, i), (t2, _) in zip(pts, pts[1:]):
        if t2 - t > limit(kind, t) + 0.05 and i not in holds:
            bad.append({'line': i, 'from': t, 'to': t2, 'kind': kind})
    return bad


def shotlist_issues(path, blocks, n_lines, end=None):
    starts = entry_times(path)
    if not starts: return []
    cuts, beats, holds = events(blocks, starts)
    end = end or (max(t for t, _ in beats) + 3.0)
    out = []
    for g in gaps(cuts, 'cut', holds, end) + gaps(beats, 'beat', holds, end):
        lim = limit(g['kind'], g['from'])
        what = ('full picture change (SEE: CUT: ... or TIMING cut@t)' if g['kind'] == 'cut'
                else 'visual beat (a TIMING word@time: something draws on, counts, zooms or highlights)')
        out.append({'rule': 'R-RHYTHM', 'line': g['line'],
                    'msg': f"{g['to'] - g['from']:.1f} s with no {what} from {g['from']:.1f} s; the limit is {lim:.0f} s "
                           f"{'in the first minute' if g['from'] < INTRO else 'after 1:00'} (DIRECTOR-NOTES 73/76). Add one, or HOLD: <reason> for a deliberate hold"})
    return sorted(out, key=lambda x: x['line'])


def summary(path, blocks):
    starts = entry_times(path)
    if not starts: return None
    cuts, beats, _ = events(blocks, starts)
    def avg(ev, a, b):
        t = [x for x, _ in ev if a <= x < b]
        return (b - a) / len(t) if t else float('inf')
    end = max(t for t, _ in beats) + 3.0
    return {'cut_gap_intro': avg(cuts, 0, INTRO), 'beat_gap_intro': avg(beats, 0, INTRO),
            'cut_gap_rest': avg(cuts, INTRO, end), 'beat_gap_rest': avg(beats, INTRO, end)}


# ---- measuring a real video (frame difference at 64x36) ----
def measure(mp4, seconds=None, fps=3):
    import numpy as np
    cmd = ['ffmpeg', '-hide_banner', '-loglevel', 'error', *(['-t', str(seconds)] if seconds else []), '-i', mp4,
           '-vf', f'fps={fps},scale=64:36', '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-']
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    f = np.frombuffer(raw, np.uint8).reshape(-1, 36, 64, 3).astype(int)
    ad = np.abs(np.diff(f, axis=0))
    d = ad.mean(axis=(1, 2, 3)); t = np.arange(1, len(f)) / fps
    frac = (ad.max(axis=3) > 40).mean(axis=(1, 2))   # share of pixels that changed a lot: a camera move over a dark mood colour still counts (DIRECTOR-NOTES 74)
    def ev(th, fth):
        m = []
        for x, v, fr in zip(t, d, frac):
            if (v > th or fr >= fth) and (not m or x - m[-1] > 0.7): m.append(float(x))
        return m
    return {'seconds': float(len(f) / fps), 'cuts': ev(FULL_DIFF, FULL_FRAC), 'beats': ev(SMALL_DIFF, SMALL_FRAC)}


def report(m):
    dur = m['seconds']; lines, ok = [], True
    for name, a, b in (('first minute', 0, min(INTRO, dur)), ('after 1:00', INTRO, dur)):
        if b - a < 5: continue
        for kind, key in (('cut', 'cuts'), ('beat', 'beats')):
            pts = [0.0 if a == 0 else a] + [x for x in m[key] if a <= x < b] + [b]
            worst = max(q - p for p, q in zip(pts, pts[1:])); n = len(pts) - 2
            lim = limit(kind, a); avg = (b - a) / max(n, 1)
            flag = 'OK' if avg <= lim else 'SLOW'; ok &= flag == 'OK' or a >= INTRO
            lines.append(f"{name:13s} {kind}s: {n:3d}  average gap {avg:5.1f} s (target <= {lim:.0f} s)  longest {worst:5.1f} s  {flag}")
    return ok, lines


def preview(ep):
    use_ep(ep)
    out = f'out/ep{ep}/rhythm-60s.mp4'
    os.makedirs(os.path.dirname(out), exist_ok=True)
    npx = 'npx.cmd' if os.name == 'nt' else 'npx'
    subprocess.run([npx, 'remotion', 'render', 'src/index.ts', f'EP{ep}', out, '--frames=0-1799', '--scale=0.25', '--muted', '--crf=35', '--log=error'], check=True)
    return measure(out)


def selftest():
    import tempfile, pathlib
    good = "### L0 · 0.0 s\nSEE: CUT: map\nTIMING: a@1.5 b@3.0 cut@4.5\n### L1 · 5.0 s\nSEE: CUT: chip\nTIMING: c@7.5 cut@10.0 d@12.5\n### L2 · 14.0 s\nSEE: CUT: x\nTIMING: e@16\n"
    bad = "### L0 · 0.0 s\nSEE: map\nTIMING: a@1.0\n### L1 · 9.0 s\nSEE: same map\nTIMING: b@10\n### L2 · 12.0 s\nSEE: hold\nHOLD: soundbite\n### L3 · 30.0 s\nSEE: CUT: y\n"
    def run(txt):
        p = pathlib.Path(tempfile.mkdtemp()) / 'shot-list.md'; p.write_text(txt, encoding='utf-8')
        import importlib.util
        spec = importlib.util.spec_from_file_location('director', pathlib.Path(__file__).with_name('director.py'))
        D = importlib.util.module_from_spec(spec); spec.loader.exec_module(D)
        return shotlist_issues(str(p), D.parse_shotlist(p), 4)
    g, b = run(good), run(bad)
    assert g == [], g
    assert sorted({x['line'] for x in b}) == [0], b   # 0->30 s no cut and 1->9 s no beat start at L0
    assert {x['msg'].split(' with no ')[1].split(' ')[0] for x in b} == {'full', 'visual'}, b
    # L2's 12->30 s beat gap is exempt: HOLD: soundbite
    assert limit('cut', 10) == 6 and limit('cut', 70) == 12 and limit('beat', 70) == 5
    use_ep(11); assert limit('cut', 10) == 5 and limit('cut', 70) == 5 and limit('beat', 70) == 3
    use_ep(10); assert limit('cut', 70) == 12
    print('rhythm selftest: OK')


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('cmd', nargs='?', choices=['measure', 'preview']); ap.add_argument('arg', nargs='?')
    ap.add_argument('--seconds', type=float); ap.add_argument('--selftest', action='store_true')
    a = ap.parse_args()
    if a.selftest: return selftest()
    if not a.cmd or not a.arg: ap.error('measure <mp4> | preview <NNN> | --selftest')
    m = measure(a.arg, a.seconds) if a.cmd == 'measure' else preview(a.arg)
    ok, lines = report(m)
    print(f"visual rhythm ({m['seconds']:.0f} s measured, DIRECTOR-NOTES 73):"); [print('  ' + l) for l in lines]
    if a.cmd == 'preview' and not ok:
        print('FIRST MINUTE TOO SLOW: add cuts (new layout / camera move) before the stills go to the owner'); sys.exit(1)


if __name__ == '__main__':
    main()

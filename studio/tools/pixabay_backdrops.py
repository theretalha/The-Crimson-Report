#!/usr/bin/env python3
"""Pixabay footage -> graded background loops in our palette (black / crimson / ash), 1280x720, 30 fps, no audio.

  python3 tools/pixabay_backdrops.py 004 [--force]

Why graded: raw stock is blue/teal/orange and fights the linocut look. Each clip is turned monochrome, darkened and tinted
(`red` = crimson-on-black, `ash` = warm grey) so it reads as texture BEHIND the drawings, never as a competing picture.
Needs PIXABAY_API_KEY in your own terminal (never in chat) and ffmpeg. Raw downloads: studio/audio-in/epNNN/footage-raw/
(not committed); graded loops: studio/public/assets/epNNN/footage/<name>.mp4 (about 2-6 MB each) + footage/CREDITS.md; real photos (black-and-white) to photos/stock-<name>.jpg.
Pixabay Content License: free commercial use, no credit required; we still list the source page.
"""
import os as _os, sys as _sys
if _os.name == 'nt' and not _sys.flags.utf8_mode and __name__ == '__main__':
    _sys.exit(__import__('subprocess').call([_sys.executable, '-X', 'utf8', *_sys.argv]))
import argparse, json, os, pathlib, subprocess, sys, urllib.parse, urllib.request

HERE = pathlib.Path(__file__).resolve().parent; STUDIO = HERE.parent
UA = 'CrimsonStudioFootage/1.0'
# name -> (pixabay id, treatment, seconds to keep, note)
CLIPS = {
    'globe-asia':  (29760, 'red', 14, 'opening: Asia globe, reddish glow'),
    'world-grid':  (360490, 'ash', 14, 'map / data scenes: world map as pixels'),
    'port-night':  (24255, 'ash', 14, 'shipments, customs, exports: night container port'),
    'mine-truck':  (27151, 'red', 14, 'mining scenes: haul truck in an open pit'),
    'dust':        (3227, 'ash', 14, 'default texture: slow dust in the dark'),
    'embers':      (664, 'red', 14, 'danger scenes: red bokeh embers'),
}
# real photos, shown as framed cards in the scenes that NAME the place or thing (never as a stand-in for a specific site):
# name -> (pixabay id, label shown on the card)
PHOTOS = {
    'pentagon': (80394, 'PENTAGON · AERIAL'), 'capitol': (22546, 'US CAPITOL · WASHINGTON'), 'beijing': (7671354, 'BEIJING · SKYLINE'),
    'tokyo': (8650941, 'TOKYO · SKYLINE'), 'mine': (4240688, 'OPEN-PIT MINE · STOCK PHOTO'), 'ship': (6631117, 'CONTAINER SHIP · STOCK PHOTO'),
}
# monochrome -> tint: R/G/B = luma * (r, g, b); then darken
TINT = {'red': (1.00, 0.08, 0.10), 'ash': (0.92, 0.88, 0.80)}


def get(url, binary=False):
    with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=120) as r:
        d = r.read()
    return d if binary else json.loads(d.decode('utf-8'))


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('ep'); ap.add_argument('--force', action='store_true'); a = ap.parse_args()
    key = os.environ.get('PIXABAY_API_KEY')
    if not key: sys.exit('PIXABAY_API_KEY is not set (set it in your own terminal)')
    raw = STUDIO / 'audio-in' / f'ep{a.ep}' / 'footage-raw'; out = STUDIO / 'public' / 'assets' / f'ep{a.ep}' / 'footage'
    raw.mkdir(parents=True, exist_ok=True); out.mkdir(parents=True, exist_ok=True)
    credits, manifest = ['# Footage credits (Pixabay Content License: free commercial use, no credit required)', ''], {}
    for name, (vid, tint, secs, note) in CLIPS.items():
        dst = out / f'{name}.mp4'
        h = get(f'https://pixabay.com/api/videos/?key={key}&id={vid}')['hits'][0]
        credits.append(f"- `{name}.mp4`: Pixabay · {h.get('user', '')} · {h.get('pageURL')} · graded `{tint}` ({note})")
        if dst.exists() and not a.force:
            print(f'  ok       {name} (already graded)'); manifest[name] = {'seconds': secs}; continue
        v = h['videos']; f = next((v[s] for s in ('small', 'medium', 'tiny') if v.get(s, {}).get('url') and v[s].get('width', 0) >= 960), v['tiny'])
        src = raw / f'{name}.mp4'
        try: src.write_bytes(get(f['url'], binary=True))
        except Exception as e: print(f'  FAILED   {name}: {type(e).__name__}'); continue   # never prints the key
        r, g, b = TINT[tint]
        vf = (f'scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,fps=30,format=gray,'
              f'eq=contrast=1.35:brightness=-0.16:gamma=0.9,format=rgb24,'
              f'colorchannelmixer=rr={r}:rg={r}:rb={r}:gr={g}:gg={g}:gb={g}:br={b}:bg={b}:bb={b},format=yuv420p')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(src), '-t', str(secs), '-an', '-vf', vf, '-c:v', 'libx264', '-crf', '30', '-preset', 'fast', '-movflags', '+faststart', str(dst)], check=True)
        d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(dst)], capture_output=True, text=True).stdout)
        manifest[name] = {'seconds': round(d, 2)}
        print(f'  graded   {name}: {d:.1f} s, {dst.stat().st_size / 1e6:.1f} MB ({tint})')
    # ---- photos: black-and-white newsprint look (high contrast, slightly warm), 1280 px wide, to public/assets/epNNN/photos/stock-<name>.jpg
    from PIL import Image, ImageOps
    pdir = STUDIO / 'public' / 'assets' / f'ep{a.ep}' / 'photos'; pdir.mkdir(parents=True, exist_ok=True)
    for name, (pid, label) in PHOTOS.items():
        dst = pdir / f'stock-{name}.jpg'
        h = get(f'https://pixabay.com/api/?key={key}&id={pid}')['hits'][0]
        credits.append(f"- `photos/stock-{name}.jpg`: Pixabay · {h.get('user', '')} · {h.get('pageURL')} · {label}")
        if dst.exists() and not a.force: print(f'  ok       photo {name}'); continue
        raw_p = raw / f'photo-{name}.jpg'
        try: raw_p.write_bytes(get(h.get('largeImageURL') or h['webformatURL'], binary=True))
        except Exception as e: print(f'  FAILED   photo {name}: {type(e).__name__}'); continue
        im = ImageOps.autocontrast(ImageOps.grayscale(Image.open(raw_p).convert('RGB')), cutoff=1)
        im = ImageOps.colorize(im, black='#0B0B0C', white='#F1ECE0', mid='#7A756D')
        im.thumbnail((1280, 1280)); im.save(dst, quality=86)
        print(f'  graded   photo {name}: {im.size[0]}x{im.size[1]}, {dst.stat().st_size / 1e3:.0f} KB')
    (out / 'CREDITS.md').write_text('\n'.join(credits) + '\n', encoding='utf-8')
    (out / 'manifest.json').write_text(json.dumps(manifest, indent=1), encoding='utf-8')


if __name__ == '__main__':
    main()

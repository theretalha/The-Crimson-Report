#!/usr/bin/env python3
"""Cut the characters and objects out of a thumbnail plate so the headline can sit BEHIND them (rembg; the first run downloads its model once).

  python3 tools/cutout.py public/assets/ep004/thumbs/plate-n3.jpg public/assets/ep004/thumbs/cut-n3.png [more pairs ...]

Output: a transparent PNG the same size as the plate, resized to 1920x1080. In the thumbnail composition the order is plate, headline text, cut-out, tags.
"""
import sys
from PIL import Image
from rembg import new_session, remove

args = sys.argv[1:]
if len(args) < 2 or len(args) % 2:
    sys.exit(__doc__)
session = new_session('isnet-general-use')
for src, dst in zip(args[0::2], args[1::2]):
    im = Image.open(src).convert('RGB').resize((1920, 1080), Image.LANCZOS)
    out = remove(im, session=session, alpha_matting=False, post_process_mask=True)
    out.save(dst)
    a = out.split()[-1]
    print(dst, out.size, 'foreground', round(sum(1 for p in a.getdata() if p > 128) / (1920 * 1080) * 100), '%')

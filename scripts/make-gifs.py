#!/usr/bin/env python3
"""Builds the README GIFs from the frame folders written by capture-readme-media.mjs.

    python3 scripts/make-gifs.py <frames-dir> <media-dir> [width] [fps]

Each frame is named NNNN_<elapsed-ms>.jpg; the real timing becomes the per-frame GIF duration so playback speed is true.
Also downsizes the PNG stills in <media-dir> to STILL_WIDTH (they are captured at 1280).
"""
import sys
from pathlib import Path

from PIL import Image

frames_dir, media_dir = Path(sys.argv[1]), Path(sys.argv[2])
width = int(sys.argv[3]) if len(sys.argv) > 3 else 640
FPS = int(sys.argv[4]) if len(sys.argv) > 4 else 10  # the site is grainy, so GIFs compress badly: fewer, smaller frames
COLORS = 48
STILL_WIDTH = 1000


def resize(im: Image.Image) -> Image.Image:
    return im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)


for folder in sorted(p for p in frames_dir.iterdir() if p.is_dir()):
    files = sorted(folder.glob("*.jpg"))
    if len(files) < 2:
        print(f"skip {folder.name}: {len(files)} frames")
        continue
    times = [int(f.stem.split("_")[1]) for f in files]
    keep, last = [], -10**9
    for f, t in zip(files, times):  # decimate to FPS using the recorded timestamps
        if t - last >= 1000 / FPS:
            keep.append((f, t))
            last = t
    files, times = [f for f, _ in keep], [t for _, t in keep]
    durations = [max(40, b - a) for a, b in zip(times, times[1:])] + [900]  # hold the last frame
    images = [resize(Image.open(f).convert("RGB")).quantize(colors=COLORS, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE) for f in files]
    out = media_dir / f"{folder.name}.gif"
    images[0].save(out, save_all=True, append_images=images[1:], duration=durations, loop=0, optimize=True, disposal=1)
    print(f"{out.name}: {len(files)} frames, {sum(durations) / 1000:.1f}s, {out.stat().st_size / 1e6:.1f} MB")

for png in sorted(media_dir.glob("*.png")):
    im = Image.open(png)
    if im.width > STILL_WIDTH:
        im.convert("RGB").resize((STILL_WIDTH, round(im.height * STILL_WIDTH / im.width)), Image.LANCZOS).save(png, optimize=True)
        print(f"{png.name}: resized to {STILL_WIDTH}px, {png.stat().st_size / 1e3:.0f} KB")

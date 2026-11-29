#!/usr/bin/env python3
"""Builds the README GIFs from the frame folders written by capture-readme-media.mjs.

    python3 scripts/make-gifs.py <frames-dir> <media-dir> [width] [fps] [colors] [tolerance]

Each frame is named NNNN_<elapsed-ms>.jpg; the real timing becomes the per-frame GIF duration so playback speed is true.
Each GIF uses one shared palette (built from frames sampled across the clip), which looks far cleaner and flickers less
than quantising every frame on its own. Pixels that changed less than TOLERANCE since the last frame are written as
transparent (the previous frame shows through), which removes the film-grain shimmer and shrinks the file a lot.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

frames_dir, media_dir = Path(sys.argv[1]), Path(sys.argv[2])
width = int(sys.argv[3]) if len(sys.argv) > 3 else 720
FPS = int(sys.argv[4]) if len(sys.argv) > 4 else 12  # the site is grainy, so GIFs compress badly: fewer, smaller frames
COLORS = int(sys.argv[5]) if len(sys.argv) > 5 else 255  # one palette slot is kept for "transparent"
TOLERANCE = int(sys.argv[6]) if len(sys.argv) > 6 else 24  # summed RGB difference below which a pixel counts as unchanged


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
    frames = [resize(Image.open(f).convert("RGB")) for f in files]
    # shared palette: a montage of ~16 frames spread over the clip, so every colour the clip uses is represented
    sample = [frames[round(k * (len(frames) - 1) / 15)] for k in range(16)] if len(frames) > 16 else frames
    montage = Image.new("RGB", (sample[0].width, sample[0].height * len(sample)))
    for k, im in enumerate(sample):
        montage.paste(im, (0, k * im.height))
    palette = montage.quantize(colors=COLORS, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    pal = np.array(palette.getpalette()[: COLORS * 3], dtype=np.int16).reshape(-1, 3)
    pal = np.vstack([pal, np.zeros((256 - len(pal), 3), dtype=np.int16)])  # index 255 = transparent
    flat_pal = pal.astype(np.uint8).flatten().tolist()

    images, canvas = [], None  # canvas: what a viewer sees after the frames so far (RGB)
    for im in frames:
        rgb = np.asarray(im.quantize(palette=palette, dither=Image.Dither.NONE).convert("RGB"), dtype=np.int16)
        idx = np.asarray(im.quantize(palette=palette, dither=Image.Dither.NONE), dtype=np.uint8).copy()
        if canvas is not None:
            same = np.abs(rgb - canvas).sum(axis=2) < TOLERANCE
            idx[same] = 255
            canvas = np.where(same[..., None], canvas, rgb)
        else:
            canvas = rgb
        out_im = Image.fromarray(idx, "P")
        out_im.putpalette(flat_pal)
        out_im.info["transparency"] = 255
        images.append(out_im)
    out = media_dir / f"{folder.name}.gif"
    images[0].save(out, save_all=True, append_images=images[1:], duration=durations, loop=0, optimize=False, disposal=1, transparency=255)
    print(f"{out.name}: {len(files)} frames, {sum(durations) / 1000:.1f}s, {out.stat().st_size / 1e6:.1f} MB")

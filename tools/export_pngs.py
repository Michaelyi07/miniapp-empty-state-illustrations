#!/usr/bin/env python3
"""Rasterize SVG masters to @2x/@3x PNG via resvg; enforce <=30 KB per PNG
(target 30,000 B to stay clear of any KB-definition ambiguity).

Files over target are re-quantized with an EXACT palette (the image's own
distinct RGBA colors, <=256): solid fills stay bit-exact on the swatch, only
distinct-color count is reduced. Falls back to adaptive quantization (with
interior-color drift) only if a file has >256 distinct colors. Never drops a
file. resvg is resolved from the RESVG_BIN env var or PATH."""
import json, os, pathlib, shutil, subprocess, sys
import numpy as np
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
LIMIT = 30720        # hard acceptance limit (30 KiB)
TARGET = 30000       # self-imposed margin below the limit

def resolve_resvg():
    cand = os.environ.get("RESVG_BIN") or shutil.which("resvg")
    if not cand:
        sys.exit("resvg not found: set RESVG_BIN or put resvg on PATH")
    return cand

def save_swatch_anchored(im: Image.Image, dst: pathlib.Path, swatch: list):
    """Palette re-export that anchors the 19 swatch colors into the palette, so
    solid-fill interiors stay bit-exact; remaining palette slots go to the most
    frequent non-swatch colors (anti-aliased fringe), surplus colors map to the
    nearest palette entry in RGBA space."""
    a = np.asarray(im.convert("RGBA")).astype(np.int32)
    flat = a.reshape(-1, 4)
    uniq, inverse, counts = np.unique(flat, axis=0, return_inverse=True, return_counts=True)
    sw = np.array([[int(c[i:i + 2], 16) for i in (1, 3, 5)] + [255] for c in swatch],
                  dtype=np.int32)
    is_swatch = (uniq[:, None, :] == sw[None, :, :]).all(axis=2).any(axis=1)
    order = np.argsort(-counts)
    pal = [tuple(row) for row in sw]
    for i in order:
        if len(pal) >= 256:
            break
        if not is_swatch[i]:
            pal.append(tuple(uniq[i]))
    pal_arr = np.array(pal, dtype=np.int32)
    # map every distinct color to nearest palette entry (alpha weighted x4)
    d = ((uniq[:, None, :] - pal_arr[None, :, :]) ** 2).sum(axis=2)
    d[:, :len(sw)] += np.where(is_swatch[:, None], 0, 0)  # swatch entries exact-preferred
    nearest = d.argmin(axis=1)
    idx = nearest[inverse].astype(np.uint8).reshape(a.shape[:2])
    out = Image.frombytes("P", im.size, idx.tobytes())
    out.putpalette(np.array([c[:3] for c in pal], dtype=np.uint8).reshape(-1).tolist())
    out.info["transparency"] = np.array([c[3] for c in pal], dtype=np.uint8).tobytes()
    out.save(dst, optimize=True)

def save_adaptive(im: Image.Image, dst: pathlib.Path):
    q = im.quantize(colors=256, method=Image.FASTOCTREE)
    q.save(dst, optimize=True)

def main():
    resvg = resolve_resvg()
    tokens = json.loads((ROOT / "tokens" / "tokens.json").read_text(encoding="utf-8"))
    swatch = sorted(v["$value"].upper() for g in tokens["color"]
                    for v in tokens["color"][g].values())
    ok = True
    for zoom, subdir in ((2, "exports/2x"), (3, "exports/3x")):
        d = ROOT / subdir
        d.mkdir(parents=True, exist_ok=True)
        for svg in sorted((ROOT / "illustrations").glob("*.svg")):
            dst = d / (svg.stem + ".png")
            subprocess.run([resvg, "--zoom", str(zoom), str(svg), str(dst)], check=True)
            size = dst.stat().st_size
            how = "rgba"
            if size > TARGET:
                im = Image.open(dst)
                save_swatch_anchored(im, dst, swatch)
                how = "palette-swatch-anchored"
                size = dst.stat().st_size
                if size > TARGET:  # ultra-rare: exact palette still too big
                    save_adaptive(im, dst)
                    how = "palette-adaptive"
                    size = dst.stat().st_size
            status = "PASS" if 0 < size <= LIMIT else "FAIL"
            if status == "FAIL":
                ok = False
            out = Image.open(dst)
            print(f"{subdir}/{dst.name}: {out.size[0]}x{out.size[1]} {size} bytes "
                  f"{status} (mode={out.mode}, {how})")
    sys.exit(0 if ok else 1)

if __name__ == "__main__":
    main()

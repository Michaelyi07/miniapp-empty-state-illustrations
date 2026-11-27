#!/usr/bin/env python3
"""Rasterize SVG masters to @2x/@3x PNG via resvg; enforce <=30 KB per PNG
(target 30,000 B to stay clear of any KB-definition ambiguity) by palette
quantization re-export (never drop a file). resvg is resolved from the
RESVG_BIN env var or PATH -- no machine-specific path is embedded."""
import os, pathlib, shutil, subprocess, sys
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
LIMIT = 30720        # hard acceptance limit (30 KiB)
TARGET = 30000       # self-imposed margin below the limit

def resolve_resvg():
    cand = os.environ.get("RESVG_BIN") or shutil.which("resvg")
    if not cand:
        sys.exit("resvg not found: set RESVG_BIN or put resvg on PATH")
    return cand

def save_quantized(im: Image.Image, dst: pathlib.Path, colors: int):
    q = im.quantize(colors=colors, method=Image.FASTOCTREE)
    q.save(dst, optimize=True)

def main():
    resvg = resolve_resvg()
    ok = True
    for zoom, subdir in ((2, "exports/2x"), (3, "exports/3x")):
        d = ROOT / subdir
        d.mkdir(parents=True, exist_ok=True)
        for svg in sorted((ROOT / "illustrations").glob("*.svg")):
            dst = d / (svg.stem + ".png")
            subprocess.run([resvg, "--zoom", str(zoom), str(svg), str(dst)], check=True)
            size = dst.stat().st_size
            if size > TARGET:
                im = Image.open(dst)
                if im.mode != "RGBA":
                    im = im.convert("RGBA")
                for colors in (256, 128, 64):
                    save_quantized(im, dst, colors)
                    size = dst.stat().st_size
                    if size <= TARGET:
                        break
            status = "PASS" if 0 < size <= LIMIT else "FAIL"
            if status == "FAIL":
                ok = False
            out = Image.open(dst)
            print(f"{subdir}/{dst.name}: {out.size[0]}x{out.size[1]} {size} bytes "
                  f"{status} (mode={out.mode})")
    sys.exit(0 if ok else 1)

if __name__ == "__main__":
    main()

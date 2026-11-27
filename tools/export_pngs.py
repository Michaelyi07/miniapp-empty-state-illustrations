#!/usr/bin/env python3
"""Rasterize SVG masters to @2x/@3x PNG via resvg; enforce <=30 KB per PNG by
palette quantization re-export (never drop a file). Prints per-file bytes."""
import pathlib, subprocess, sys
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
RESVG = r"D:/tmp/resvg/resvg.exe"
LIMIT = 30720

def save_quantized(src: pathlib.Path, dst: pathlib.Path):
    im = Image.open(src)
    if im.mode != "RGBA":
        im = im.convert("RGBA")
    # quantize to <=256 colors preserving alpha, then save optimized PNG
    q = im.quantize(colors=256, method=Image.FASTOCTREE)
    q.save(dst, optimize=True)

def main():
    ok = True
    for zoom, subdir in ((2, "exports/2x"), (3, "exports/3x")):
        d = ROOT / subdir
        d.mkdir(parents=True, exist_ok=True)
        for svg in sorted((ROOT / "illustrations").glob("*.svg")):
            dst = d / (svg.stem + ".png")
            subprocess.run([RESVG, "--zoom", str(zoom), str(svg), str(dst)], check=True)
            if dst.stat().st_size > LIMIT:
                save_quantized(dst, dst)
            size = dst.stat().st_size
            status = "PASS" if 0 < size <= LIMIT else "FAIL"
            if status == "FAIL":
                ok = False
            im = Image.open(dst)
            print(f"{subdir}/{dst.name}: {im.size[0]}x{im.size[1]} {size} bytes {status}")
    sys.exit(0 if ok else 1)

if __name__ == "__main__":
    main()

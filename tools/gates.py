#!/usr/bin/env python3
"""Four acceptance gates, fail-closed. G1 asset parity, G2 PNG volume,
G3 color sampling (SVG fills/strokes subset of token swatch), G4 copy table.
Writes tables/volume_list.csv + tables/color_checklist.md; prints per-gate verdict."""
import csv, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
LIMIT = 30720
results = []

# ---- load swatch ----
tokens = json.loads((ROOT / "tokens" / "tokens.json").read_text(encoding="utf-8"))
SWATCH = {v["$value"].upper() for v in
          (tokens["color"][g][s] for g in tokens["color"] for s in tokens["color"][g])}
manifest = json.loads((ROOT / "manifest.json").read_text(encoding="utf-8"))
SCENES = manifest["scenes"]

# ---- G1 asset parity ----
svgs = sorted(p.name for p in (ROOT / "illustrations").glob("*.svg"))
png2 = sorted(p.name for p in (ROOT / "exports" / "2x").glob("*.png"))
png3 = sorted(p.name for p in (ROOT / "exports" / "3x").glob("*.png"))
m_svgs = sorted(s["svg"].split("/")[-1] for s in SCENES)
m_png2 = sorted(s["png_2x"].split("/")[-1] for s in SCENES)
m_png3 = sorted(s["png_3x"].split("/")[-1] for s in SCENES)
diff = (set(m_svgs) ^ set(svgs)) | (set(m_png2) ^ set(png2)) | (set(m_png3) ^ set(png3))
# canvas gate: every SVG must declare viewBox "0 0 480 360" (480x360 rpx on the 750 rpx draft)
bad_viewbox = [p.name for p in (ROOT / "illustrations").glob("*.svg")
               if 'viewBox="0 0 480 360"' not in p.read_text(encoding="utf-8")]
g1 = len(svgs) == 10 and len(png2) == 10 and len(png3) == 10 and not diff and not bad_viewbox
results.append(("G1 asset parity + canvas",
                f"SVG={len(svgs)} PNG2x={len(png2)} PNG3x={len(png3)} "
                f"manifest_diff={sorted(diff)} bad_viewbox={bad_viewbox}", g1))

# ---- G2 volume list ----
rows, g2 = [], True
for sub, w, h in (("2x", 960, 720), ("3x", 1440, 1080)):
    for p in sorted((ROOT / "exports" / sub).glob("*.png")):
        from PIL import Image
        im = Image.open(p)
        size = p.stat().st_size
        ok = im.size == (w, h) and 0 < size <= LIMIT
        g2 &= ok
        rows.append({"file": f"exports/{sub}/{p.name}", "width": im.size[0], "height": im.size[1],
                     "bytes": size, "mode": im.mode, "status": "PASS" if ok else "FAIL"})
with open(ROOT / "tables" / "volume_list.csv", "w", newline="", encoding="utf-8") as f:
    wtr = csv.DictWriter(f, fieldnames=["file", "width", "height", "bytes", "mode", "status"])
    wtr.writeheader(); wtr.writerows(rows)
mx = max(r["bytes"] for r in rows)
results.append(("G2 volume <=30KB", f"rows={len(rows)} max_bytes={mx} fails={sum(1 for r in rows if r['status']=='FAIL')}", g2))

# ---- G3 color sampling checklist ----
# catch ANY color literal anywhere in the SVG (fill/stroke attributes, style
# attrs, gradient stops); 3-digit shorthand and css color functions are banned.
hex_all = re.compile(r"#([0-9A-Fa-f]{6})(?![0-9A-Fa-f])")
hex_bad = re.compile(r"#[0-9A-Fa-f]{1,5}(?![0-9A-Fa-f])|#[0-9A-Fa-f]{7,}")
css_bad = re.compile(r"\b(?:rgb|rgba|hsl|hsla)\s*\(")
lines = ["# Color Sampling Checklist", "",
         "Every distinct 6-digit hex color literal anywhere in each SVG (attributes, style, gradient stops), checked against tokens/tokens.json swatch. 3-digit shorthand and rgb()/hsl() functions are banned outright. Anti-aliased raster fringe excluded by construction (sampling is done on vector attributes).", ""]
g3, total_oos = True, 0
for s in SCENES:
    svg = (ROOT / s["svg"]).read_text(encoding="utf-8")
    sampled = sorted({"#" + h.upper() for h in hex_all.findall(svg)})
    oos = [h for h in sampled if h.upper() not in SWATCH]
    shorthands = hex_bad.findall(svg)
    cssfuncs = css_bad.findall(svg)
    total_oos += len(oos) + len(shorthands) + len(cssfuncs)
    g3 &= not oos and not shorthands and not cssfuncs
    lines.append(f"## {s['id']}（{s['name_zh']}）")
    lines.append("- sampled: " + (", ".join(sampled) if sampled else "(none)"))
    lines.append(f"- out-of-swatch: {len(oos)}{' -> ' + ', '.join(oos) if oos else ''}")
    lines.append(f"- banned literals (shorthand/css-func): {len(shorthands) + len(cssfuncs)}")
    lines.append(f"- verdict: {'PASS' if (not oos and not shorthands and not cssfuncs) else 'FAIL'}")
    lines.append("")
lines.append(f"swatch size: {len(SWATCH)} tokens; total violations: {total_oos}")
lines.append(f"overall: {'PASS' if g3 else 'FAIL'}")
(ROOT / "tables" / "color_checklist.md").write_text("\n".join(lines), encoding="utf-8")
results.append(("G3 color sampling", f"violations={total_oos} swatch={len(SWATCH)}", g3))

# ---- G4 copy table ----
ORDER_SCENE_NAMES = {  # verbatim from the order text — E233 literal-match gate
    "no_activity": "暂无活动", "no_supply_demand": "暂无供需",
    "search_empty": "搜索无结果", "network_error": "网络错误",
    "load_failed": "加载失败", "under_review": "审核中",
    "uncertified": "未认证（引导认证）", "no_messages": "暂无消息",
    "request_submitted": "对接请求已提交", "signed_in_success": "签到成功",
}
copy_rows = list(csv.DictReader(open(ROOT / "tables" / "copy_table.csv", encoding="utf-8-sig")))
missing = [r["id"] for r in copy_rows
           if not r["empty_text_zh"].strip() or not r["button_label_zh"].strip()]
ids_match = sorted(r["id"] for r in copy_rows) == sorted(s["id"] for s in SCENES)
name_mismatch = {r["id"]: r["scene_name_zh"] for r in copy_rows
                 if ORDER_SCENE_NAMES.get(r["id"]) != r["scene_name_zh"]}
g4 = len(copy_rows) == 10 and not missing and ids_match and not name_mismatch
results.append(("G4 copy table",
                f"rows={len(copy_rows)} empty_fields={missing} ids_match={ids_match} "
                f"verbatim_name_mismatch={name_mismatch}", g4))

# ---- G5 PNG pixel sampling (interior solid areas exactly on the swatch) ----
# Anti-aliased edge pixels are interpolations of neighboring colors by physics
# of rasterization and are excluded by construction: a pixel counts as interior
# only when its 4-neighbourhood is identical. Every interior pixel RGB must be
# exactly a swatch token value.
import numpy as np
lines_png = ["## PNG pixel sampling (per file)", ""]
g5 = True
for sub in ("2x", "3x"):
    for p in sorted((ROOT / "exports" / sub).glob("*.png")):
        a = np.asarray(Image.open(p).convert("RGBA")).astype(np.int16)
        same = np.ones(a.shape[:2], bool)
        for axis, shift in ((0, 1), (0, -1), (1, 1), (1, -1)):
            n = np.roll(a, shift, axis=axis)
            if shift == 1:
                same[-1, :] = False
            if shift == -1:
                same[0, :] = False
            same &= (n == a).all(axis=2)
        interior = a[same]
        rgb = {("#%02X%02X%02X" % (r, gg, b)) for r, gg, b, al in interior if al > 0}
        oos = sorted(c for c in rgb if c.upper() not in SWATCH)
        g5 &= not oos
        lines_png.append(f"- {sub}/{p.name}: interior_colors={len(rgb)} "
                         f"out_of_swatch={len(oos)}{' -> ' + ', '.join(oos) if oos else ''} "
                         f"verdict={'PASS' if not oos else 'FAIL'}")
lines_png.append("")
lines_png.append(f"overall: {'PASS' if g5 else 'FAIL'} — interior (non-anti-aliased) pixels are exactly swatch colors; "
                 "edge pixels are rasterization interpolations of neighboring colors (disclosed).")
with open(ROOT / "tables" / "color_checklist.md", "a", encoding="utf-8") as f:
    f.write("\n" + "\n".join(lines_png) + "\n")
results.append(("G5 PNG pixel sampling", f"interior pixels exactly on swatch: {'PASS' if g5 else 'FAIL'}", g5))

# ---- G6 PNG metadata chunk audit (public-repo safety, fail-closed) ----
# Binary PNGs in a public repo must carry no metadata chunks (tEXt/iTXt/zTXt/
# eXIf/pHYs/...) that could smuggle EXIF/IPTC-style data; whitelist = structural
# chunks only. Parsed with struct directly — no decoder trust, byte-level proof.
import struct
WHITELIST = {b"IHDR", b"PLTE", b"tRNS", b"IDAT", b"IEND"}
g6, non_wl_total, audit_lines = True, 0, []
for sub in ("2x", "3x"):
    for p in sorted((ROOT / "exports" / sub).glob("*.png")):
        data = p.read_bytes()
        names, pos = [], 8
        while pos < len(data):
            names.append(data[pos + 4:pos + 8])
            pos += 12 + struct.unpack(">I", data[pos:pos + 4])[0]
        bad = [c.decode() for c in names if c not in WHITELIST]
        non_wl_total += len(bad)
        g6 &= not bad
        audit_lines.append(f"- {sub}/{p.name}: chunks={len(names)} non_whitelist={bad}")
audit_lines.append(f"whitelist={sorted(w.decode() for w in WHITELIST)}; "
                   f"overall: {'PASS' if g6 else 'FAIL'} — no metadata chunks in any PNG")
with open(ROOT / "tables" / "color_checklist.md", "a", encoding="utf-8") as f:
    f.write("\n## PNG metadata chunk audit (G6)\n" + "\n".join(audit_lines) + "\n")
results.append(("G6 PNG chunk whitelist", f"files=20 non_whitelist_total={non_wl_total}", g6))

print("SWATCH:", len(SWATCH), "tokens")
for name, detail, ok in results:
    print(f"{'PASS' if ok else 'FAIL'} {name} | {detail}")
sys.exit(0 if all(r[2] for r in results) else 1)

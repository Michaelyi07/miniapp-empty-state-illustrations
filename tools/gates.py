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
g1 = len(svgs) == 10 and len(png2) == 10 and len(png3) == 10 and not diff
results.append(("G1 asset parity",
                f"SVG={len(svgs)} PNG2x={len(png2)} PNG3x={len(png3)} manifest_diff={sorted(diff)}",
                g1))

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
                     "bytes": size, "status": "PASS" if ok else "FAIL"})
with open(ROOT / "tables" / "volume_list.csv", "w", newline="", encoding="utf-8") as f:
    wtr = csv.DictWriter(f, fieldnames=["file", "width", "height", "bytes", "status"])
    wtr.writeheader(); wtr.writerows(rows)
mx = max(r["bytes"] for r in rows)
results.append(("G2 volume <=30KB", f"rows={len(rows)} max_bytes={mx} fails={sum(1 for r in rows if r['status']=='FAIL')}", g2))

# ---- G3 color sampling checklist ----
hexre = re.compile(r'(?:fill|stroke)="#([0-9A-Fa-f]{6})"')
lines = ["# Color Sampling Checklist", "",
         "Every distinct solid fill/stroke hex in each SVG, checked against tokens/tokens.json swatch. Anti-aliased raster fringe excluded by construction (sampling is done on vector attributes).", ""]
g3, total_oos = True, 0
for s in SCENES:
    svg = (ROOT / s["svg"]).read_text(encoding="utf-8")
    sampled = sorted({"#" + h.upper() for h in hexre.findall(svg)})
    oos = [h for h in sampled if h.upper() not in SWATCH]
    total_oos += len(oos)
    g3 &= not oos
    lines.append(f"## {s['id']}（{s['name_zh']}）")
    lines.append("- sampled: " + (", ".join(sampled) if sampled else "(none)"))
    lines.append(f"- out-of-swatch: {len(oos)}{' -> ' + ', '.join(oos) if oos else ''}")
    lines.append(f"- verdict: {'PASS' if not oos else 'FAIL'}")
    lines.append("")
lines.append(f"swatch size: {len(SWATCH)} tokens; total out-of-swatch literals: {total_oos}")
lines.append(f"overall: {'PASS' if g3 else 'FAIL'}")
(ROOT / "tables" / "color_checklist.md").write_text("\n".join(lines), encoding="utf-8")
results.append(("G3 color sampling", f"out_of_swatch_literals={total_oos} swatch={len(SWATCH)}", g3))

# ---- G4 copy table ----
copy_rows = list(csv.DictReader(open(ROOT / "tables" / "copy_table.csv", encoding="utf-8-sig")))
missing = [r["id"] for r in copy_rows
           if not r["empty_text_zh"].strip() or not r["button_label_zh"].strip()]
ids_match = sorted(r["id"] for r in copy_rows) == sorted(s["id"] for s in SCENES)
g4 = len(copy_rows) == 10 and not missing and ids_match
results.append(("G4 copy table", f"rows={len(copy_rows)} empty_fields={missing} ids_match={ids_match}", g4))

print("SWATCH:", len(SWATCH), "tokens")
for name, detail, ok in results:
    print(f"{'PASS' if ok else 'FAIL'} {name} | {detail}")
sys.exit(0 if all(r[2] for r in results) else 1)

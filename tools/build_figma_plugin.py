#!/usr/bin/env python3
"""Assemble fig_build/code.js: embed tokens + SVG masters into code_template.js.
Validates every SVG hex is inside the swatch before embedding (fail closed)."""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
FB = ROOT / "tools" / "fig_build"

tokens = json.loads((ROOT / "tokens" / "tokens.json").read_text(encoding="utf-8"))
flat = {g: {s: tokens["color"][g][s]["$value"].upper() for s in tokens["color"][g]}
        for g in tokens["color"]}
SWATCH = {h for g in flat for h in flat[g].values()}

manifest = json.loads((ROOT / "manifest.json").read_text(encoding="utf-8"))
scenes = []
for s in manifest["scenes"]:
    svg = (ROOT / s["svg"]).read_text(encoding="utf-8")
    bad = {h.upper() for h in re.findall(r"#[0-9A-Fa-f]{6}", svg)} - SWATCH
    if bad:
        sys.exit(f"FAIL {s['id']}: hex outside swatch {bad}")
    scenes.append({"id": s["id"], "name_zh": s["name_zh"], "svg": svg})

data = {"tokens": flat, "scenes": scenes}
payload = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
tpl = (FB / "code_template.js").read_text(encoding="utf-8")
code = tpl.replace("/*__DATA__*/", payload)
(FB / "code.js").write_text(code, encoding="utf-8")
print(f"code.js written: {len(code)} chars, {len(scenes)} scenes, "
      f"{len(flat)} token groups -> {sum(len(v) for v in flat.values())} colors")

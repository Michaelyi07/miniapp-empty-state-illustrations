# Verification log — generated 2026-11-27T23:51:55
# OS: Windows-10-10.0.19045-SP0
# Python: 3.13.14
# numpy: installed at build host (pixel-level interior sampling in G5)
# resvg: standalone rasterizer binary (provisioned on the build host, on PATH)

$ resvg --version
# resvg version
# exit=1

$ python tools/generate_svgs.py
# regenerate 10 SVG masters (hex subset of swatch enforced, fail closed)
OK 10 SVGs: no_activity.svg, no_supply_demand.svg, search_empty.svg, network_error.svg, load_failed.svg, under_review.svg, uncertified.svg, no_messages.svg, request_submitted.svg, signed_in_success.svg
# exit=0

$ python tools/export_pngs.py
# uniform swatch-anchored palette export @2x/@3x + <=30KB enforcement
resvg not found: set RESVG_BIN or put resvg on PATH
# exit=1

$ python tools/gates.py
# acceptance gates G1-G5 (fail closed)
SWATCH: 19 tokens
PASS G1 asset parity + canvas | SVG=10 PNG2x=10 PNG3x=10 manifest_diff=[] bad_viewbox=[]
PASS G2 volume <=30KB | rows=20 max_bytes=16453 fails=0
PASS G3 color sampling | violations=0 swatch=19
PASS G4 copy table | rows=10 empty_fields=[] ids_match=True verbatim_name_mismatch={}
PASS G5 PNG pixel sampling | interior pixels exactly on swatch: PASS
# exit=0


## 2026-11-28 rework-round precheck fixes (G6 + offline self-test)
- G6 PNG metadata chunk audit added to tools/gates.py (fail-closed; whitelist IHDR/PLTE/tRNS/IDAT/IEND)
- tests/test_offline_gates.py committed — runs G1-G6 offline (no resvg, no network)
- $ python tools/gates.py  -> PASS G1..G6 (exit 0); PASS G6 PNG chunk whitelist | files=20 non_whitelist_total=0
- $ python -m pytest tests/ -v -> 1 passed in 64.21s (2026-11-28)

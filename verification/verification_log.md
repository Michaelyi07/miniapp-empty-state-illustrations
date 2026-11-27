# Verification log — generated 2026-11-27T21:01:25
# OS: Windows-10-10.0.19045-SP0
# Python: 3.13.14
# numpy: installed at build host (pixel-level interior sampling in G5)
# resvg: standalone rasterizer binary (provisioned on the build host, on PATH)

$ resvg --version
# resvg version
0.50.0
# exit=0

$ python tools/generate_svgs.py
# regenerate 10 SVG masters (hex subset of swatch enforced, fail closed)
OK 10 SVGs: no_activity.svg, no_supply_demand.svg, search_empty.svg, network_error.svg, load_failed.svg, under_review.svg, uncertified.svg, no_messages.svg, request_submitted.svg, signed_in_success.svg
# exit=0

$ python tools/export_pngs.py
# rasterize @2x/@3x + <=30KB enforcement (target 30000B, swatch-anchored palette re-export)
exports/2x/load_failed.png: 960x720 19059 bytes PASS (mode=RGBA, rgba)
exports/2x/network_error.png: 960x720 18022 bytes PASS (mode=RGBA, rgba)
exports/2x/no_activity.png: 960x720 16735 bytes PASS (mode=RGBA, rgba)
exports/2x/no_messages.png: 960x720 18469 bytes PASS (mode=RGBA, rgba)
exports/2x/no_supply_demand.png: 960x720 17183 bytes PASS (mode=RGBA, rgba)
exports/2x/request_submitted.png: 960x720 23030 bytes PASS (mode=RGBA, rgba)
exports/2x/search_empty.png: 960x720 20630 bytes PASS (mode=RGBA, rgba)
exports/2x/signed_in_success.png: 960x720 19598 bytes PASS (mode=RGBA, rgba)
exports/2x/uncertified.png: 960x720 21527 bytes PASS (mode=RGBA, rgba)
exports/2x/under_review.png: 960x720 19073 bytes PASS (mode=RGBA, rgba)
exports/3x/load_failed.png: 1440x1080 15000 bytes PASS (mode=P, palette-swatch-anchored)
exports/3x/network_error.png: 1440x1080 28677 bytes PASS (mode=RGBA, rgba)
exports/3x/no_activity.png: 1440x1080 26520 bytes PASS (mode=RGBA, rgba)
exports/3x/no_messages.png: 1440x1080 29327 bytes PASS (mode=RGBA, rgba)
exports/3x/no_supply_demand.png: 1440x1080 27892 bytes PASS (mode=RGBA, rgba)
exports/3x/request_submitted.png: 1440x1080 16453 bytes PASS (mode=P, palette-swatch-anchored)
exports/3x/search_empty.png: 1440x1080 16304 bytes PASS (mode=P, palette-swatch-anchored)
exports/3x/signed_in_success.png: 1440x1080 15416 bytes PASS (mode=P, palette-swatch-anchored)
exports/3x/uncertified.png: 1440x1080 16031 bytes PASS (mode=P, palette-swatch-anchored)
exports/3x/under_review.png: 1440x1080 14911 bytes PASS (mode=P, palette-swatch-anchored)
# exit=0

$ python tools/gates.py
# acceptance gates G1-G5 (fail closed)
SWATCH: 19 tokens
PASS G1 asset parity + canvas | SVG=10 PNG2x=10 PNG3x=10 manifest_diff=[] bad_viewbox=[]
PASS G2 volume <=30KB | rows=20 max_bytes=29327 fails=0
PASS G3 color sampling | violations=0 swatch=19
PASS G4 copy table | rows=10 empty_fields=[] ids_match=True verbatim_name_mismatch={}
PASS G5 PNG pixel sampling | interior pixels exactly on swatch: PASS
# exit=0

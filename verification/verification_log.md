# Verification log — generated 2026-11-27T19:39:34
# OS: Windows-10-10.0.19045-SP0

$ python --version
# python version
Python 3.13.14
# exit=0

$ D:/tmp/resvg/resvg.exe --version
# resvg version
0.50.0
# exit=0

$ python tools/generate_svgs.py
# regenerate SVG masters
OK 10 SVGs: no_activity.svg, no_supply_demand.svg, search_empty.svg, network_error.svg, load_failed.svg, under_review.svg, uncertified.svg, no_messages.svg, request_submitted.svg, signed_in_success.svg
# exit=0

$ python tools/export_pngs.py
# export @2x/@3x PNG + volume enforcement
exports/2x/load_failed.png: 960x720 19059 bytes PASS
exports/2x/network_error.png: 960x720 18022 bytes PASS
exports/2x/no_activity.png: 960x720 16735 bytes PASS
exports/2x/no_messages.png: 960x720 18057 bytes PASS
exports/2x/no_supply_demand.png: 960x720 17183 bytes PASS
exports/2x/request_submitted.png: 960x720 23030 bytes PASS
exports/2x/search_empty.png: 960x720 20630 bytes PASS
exports/2x/signed_in_success.png: 960x720 19634 bytes PASS
exports/2x/uncertified.png: 960x720 21274 bytes PASS
exports/2x/under_review.png: 960x720 19073 bytes PASS
exports/3x/load_failed.png: 1440x1080 30373 bytes PASS
exports/3x/network_error.png: 1440x1080 28677 bytes PASS
exports/3x/no_activity.png: 1440x1080 26520 bytes PASS
exports/3x/no_messages.png: 1440x1080 28726 bytes PASS
exports/3x/no_supply_demand.png: 1440x1080 27892 bytes PASS
exports/3x/request_submitted.png: 1440x1080 12329 bytes PASS
exports/3x/search_empty.png: 1440x1080 12521 bytes PASS
exports/3x/signed_in_success.png: 1440x1080 11609 bytes PASS
exports/3x/uncertified.png: 1440x1080 11372 bytes PASS
exports/3x/under_review.png: 1440x1080 30154 bytes PASS
# exit=0

$ python tools/gates.py
# acceptance gates G1-G4
SWATCH: 19 tokens
PASS G1 asset parity | SVG=10 PNG2x=10 PNG3x=10 manifest_diff=[]
PASS G2 volume <=30KB | rows=20 max_bytes=30373 fails=0
PASS G3 color sampling | out_of_swatch_literals=0 swatch=19
PASS G4 copy table | rows=10 empty_fields=[] ids_match=True
# exit=0

#!/usr/bin/env python3
"""Generate 10 empty-state illustration SVGs (480x360, 750rpx artboard) for the
member-space mini program. Every fill/stroke hex comes from tokens/tokens.json;
generation fails closed if any literal is outside the swatch.
Scenes use the order's verbatim Chinese names (id + zh name pairs below)."""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
tokens = json.loads((ROOT / "tokens" / "tokens.json").read_text(encoding="utf-8"))
SWATCH = {v["$value"].upper() for v in
          (tokens["color"][g][s] for g in tokens["color"] for s in tokens["color"][g])}

def C(path):  # "brand.500" -> hex
    g, s = path.split(".")
    return tokens["color"][g][s]["$value"].upper()

# scene id -> verbatim order name
SCENES = [
    ("no_activity",         "暂无活动"),
    ("no_supply_demand",    "暂无供需"),
    ("search_empty",        "搜索无结果"),
    ("network_error",       "网络错误"),
    ("load_failed",         "加载失败"),
    ("under_review",        "审核中"),
    ("uncertified",         "未认证（引导认证）"),
    ("no_messages",         "暂无消息"),
    ("request_submitted",   "对接请求已提交"),
    ("signed_in_success",   "签到成功"),
]

NEU0, NEU1, NEU2 = C("neutral.0"), C("neutral.100"), C("neutral.200")
NEU4, NEU7 = C("neutral.400"), C("neutral.700")

def rr(x, y, w, h, rx, fill, extra=""):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}"{extra}/>'

def ci(x, y, r, fill):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"/>'

def ln(x1, y1, x2, y2, stroke, w, extra=""):
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{stroke}" '
            f'stroke-width="{w}" stroke-linecap="round"{extra}/>')

def pt(d, fill=None, stroke=None, w=None, extra=""):
    a = f' d="{d}"'
    f = f' fill="{fill}"' if fill else ' fill="none"'
    s = f' stroke="{stroke}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"' if stroke else ""
    return f"<path{a}{f}{s}{extra}/>"

def frame(scene_id, stage_bg, tint, body):
    """stage rounded canvas + clipped deco circle + ground shadow + corner dots"""
    clip = (f'<defs><clipPath id="stage"><rect x="16" y="16" width="448" height="328" rx="28"/></clipPath></defs>'
            f'{rr(16, 16, 448, 328, 28, stage_bg)}'
            f'<g clip-path="url(#stage)">{ci(438, 44, 92, tint)}{ci(34, 322, 40, tint)}</g>')
    deco = f'{ci(58, 296, 10, NEU2)}{ci(82, 316, 6, tint)}{ci(428, 306, 9, NEU2)}'
    shadow = f'<ellipse cx="240" cy="298" rx="106" ry="12" fill="{NEU2}"/>'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" width="480" height="360">'
            f'<!-- scene: {scene_id} -->'
            f'<g>{clip}{shadow}{deco}{body}</g></svg>')

def ring_pair(xs, y1, y2):
    return "".join(ln(x, y1, x, y2, NEU7, 6) for x in xs)

# ---------------- scenes ----------------

def no_activity():
    tint = C("brand.50")
    header = rr(160, 120, 170, 44, 16, C("brand.500")) + rr(160, 144, 170, 20, 0, C("brand.500"))
    grid = "".join(ci(x, y, 7, C("brand.100") if (i, j) in {(1, 0), (0, 2)} else NEU2)
                   for i, y in enumerate((182, 208, 234)) for j, x in enumerate((192, 238, 284)))
    body = (
        header + rr(160, 120, 170, 140, 16, NEU0, f' fill-opacity="0"/>')  # card outline under header
        + rr(160, 120, 170, 140, 16, "none", f' stroke="{NEU2}" stroke-width="2"/>')
        + header + ring_pair((200, 290), 110, 126)
        + grid
        + ln(346, 96, 346, 172, NEU7, 5)
        + pt("M346,96 L390,108 L346,120 Z", C("warning.600"))
        + ln(122, 96, 122, 112, C("brand.100"), 5) + ln(114, 104, 130, 104, C("brand.100"), 5)
        + ci(396, 216, 8, C("teal.100"))
    )
    # white card body must sit above stage but below header: rebuild order
    card = rr(160, 120, 170, 140, 16, NEU0)
    body = (card + header + ring_pair((200, 290), 110, 126) + grid
            + ln(346, 96, 346, 172, NEU7, 5) + pt("M346,96 L390,108 L346,120 Z", C("warning.600"))
            + ln(122, 96, 122, 112, C("brand.100"), 5) + ln(114, 104, 130, 104, C("brand.100"), 5)
            + ci(396, 216, 8, C("teal.100")))
    return frame("no_activity", NEU1, tint, body)

def no_supply_demand():
    tint = C("teal.100")
    tag = (pt("M128,166 L160,152 L174,184 L142,198 Z", C("teal.500")) + ci(151, 175, 6, NEU0))
    box = (rr(292, 178, 56, 44, 8, C("brand.500")) + rr(284, 166, 72, 16, 6, C("brand.600"))
           + ln(320, 178, 320, 194, C("brand.600"), 6))
    body = (
        rr(88, 132, 140, 124, 16, NEU0) + tag
        + rr(252, 132, 140, 124, 16, NEU0) + box
        + ln(230, 194, 250, 194, NEU4, 6, ' stroke-dasharray="7 8"')
        + ci(230, 194, 6, C("teal.500")) + ci(250, 194, 6, C("brand.500"))
        + ci(206, 282, 5, NEU2) + ci(232, 282, 5, NEU2) + ci(258, 282, 5, NEU2)
    )
    return frame("no_supply_demand", NEU1, tint, body)

def search_empty():
    tint = C("brand.50")
    lines = (rr(158, 138, 120, 12, 6, NEU2) + rr(158, 166, 156, 12, 6, NEU2)
             + rr(158, 194, 88, 12, 6, NEU2))
    body = (
        rr(140, 108, 200, 152, 16, NEU0) + lines
        + ci(254, 174, 52, C("brand.50"))
        + f'<circle cx="254" cy="174" r="52" fill="none" stroke="{C("brand.500")}" stroke-width="10"/>'
        + ln(291, 211, 326, 246, NEU7, 12)
        + ci(352, 118, 7, C("brand.100")) + ci(118, 240, 7, C("teal.100")) + ci(368, 258, 6, NEU2)
    )
    return frame("search_empty", NEU1, tint, body)

def network_error():
    tint = C("error.100")
    cloud = (ci(205, 140, 32, NEU0) + ci(240, 124, 40, NEU0) + ci(274, 142, 28, NEU0)
             + rr(197, 146, 92, 32, 16, NEU0))
    wifi = (ci(240, 258, 7, C("error.600"))
            + pt("M214,242 A38 38 0 0 1 266,242", stroke=C("error.600"), w=9)
            + pt("M196,228 A60 60 0 0 1 219,212", stroke=C("error.600"), w=9)
            + pt("M261,212 A60 60 0 0 1 284,228", stroke=C("error.600"), w=9))
    body = cloud + wifi
    return frame("network_error", NEU1, tint, body)

def load_failed():
    tint = C("warning.100")
    lines = (rr(180, 140, 100, 10, 5, NEU2) + rr(180, 162, 120, 10, 5, NEU2)
             + rr(180, 184, 70, 10, 5, NEU2))
    refresh = (pt("M240,145 A40 40 0 1 0 280,185", stroke=C("error.600"), w=9)
               + pt("M280,185 L266,170 L290,174 Z", C("error.600")))
    chip = (ci(322, 104, 26, NEU0) + rr(319, 90, 7, 18, 3, C("warning.600"))
            + ci(322.5, 114, 4, C("warning.600")))
    body = rr(160, 110, 160, 150, 14, NEU0) + lines + refresh + chip
    return frame("load_failed", NEU1, tint, body)

def under_review():
    tint = C("brand.50")
    def row(y, done):
        if done:
            box = rr(150, y - 12, 24, 24, 7, C("success.600"))
            mark = pt(f"M155,{y} L162,{y + 7} L175,{y - 7}", stroke=NEU0, w=4)
        else:
            box, mark = rr(150, y - 12, 24, 24, 7, NEU2), ""
        return box + mark
    rows = (row(146, True) + rr(186, 140, 90, 12, 6, NEU2)
            + row(181, True) + rr(186, 175, 110, 12, 6, NEU2)
            + row(216, False) + rr(186, 210, 80, 12, 6, NEU2))
    hg = (rr(302, 132, 56, 10, 5, C("brand.600")) + rr(302, 218, 56, 10, 5, C("brand.600"))
          + pt("M312,142 L348,142 L334,180 L348,218 L312,218 L326,180 Z", C("brand.100"))
          + pt("M320,150 L340,150 L331,172 Z", C("warning.600"))
          + pt("M322,210 L338,210 L330,190 Z", C("warning.600")))
    body = rr(130, 110, 170, 140, 16, NEU0) + rows + hg
    return frame("under_review", NEU1, tint, body)

def uncertified():
    tint = C("brand.50")
    shield = pt("M200,88 L258,106 L258,166 C258,202 232,224 200,234 C168,224 142,202 142,166 L142,106 Z",
                C("brand.100"))
    qdots = ci(188, 158, 5, NEU4) + ci(200, 158, 5, NEU4) + ci(212, 158, 5, NEU4)
    qring = f'<circle cx="200" cy="158" r="34" fill="none" stroke="{NEU4}" stroke-width="6" stroke-dasharray="10 9"/>'
    card = (rr(288, 180, 116, 84, 12, NEU0) + rr(302, 198, 70, 10, 5, NEU2)
            + rr(302, 216, 50, 10, 5, C("teal.100"))
            + ci(386, 248, 14, C("warning.600")) + ci(386, 248, 6, NEU0))
    arrow = (pt("M262,210 C272,210 276,212 284,216", stroke=C("teal.500"), w=5,
                extra=' stroke-dasharray="7 7"')
             + pt("M284,216 L274,208 L276,222 Z", C("teal.500")))
    body = shield + qring + qdots + card + arrow
    return frame("uncertified", NEU1, tint, body)

def no_messages():
    tint = C("brand.50")
    bell = (ci(240, 90, 8, C("brand.600"))
            + pt("M240,94 C210,94 194,116 192,144 L190,178 L290,178 L288,144 C286,116 270,94 240,94 Z",
                 C("brand.500"))
            + rr(184, 176, 112, 12, 6, C("brand.600")) + ci(240, 200, 10, NEU7))
    waves = (pt("M168,122 A44 44 0 0 0 168,162", stroke=NEU4, w=5)
             + pt("M312,122 A44 44 0 0 1 312,162", stroke=NEU4, w=5))
    bubbles = (rr(160, 228, 160, 40, 20, NEU0)
               + ci(200, 248, 6, NEU2) + ci(240, 248, 6, NEU2) + ci(280, 248, 6, NEU2)
               + rr(286, 276, 74, 28, 14, C("brand.100")))
    body = bell + waves + bubbles
    return frame("no_messages", NEU1, tint, body)

def request_submitted():
    tint = C("success.100")
    envelope = (rr(120, 190, 140, 96, 12, NEU0)
                + pt("M126,198 L190,244 L254,198", stroke=NEU4, w=7))
    plane = (pt("M280,152 L350,112 L322,178 L306,154 Z", C("teal.500"))
             + pt("M280,152 L306,154 L350,112 Z", C("teal.600")))
    arc = pt("M260,238 C284,216 296,188 302,162", stroke=C("teal.500"), w=5,
             extra=' stroke-dasharray="8 8"')
    chip = (ci(352, 86, 26, NEU0)
            + pt("M340,86 L350,96 L366,76", stroke=C("success.600"), w=8))
    dashes = (ln(262, 112, 276, 112, NEU2, 5) + ln(248, 130, 262, 130, NEU2, 5)
              + ln(262, 148, 272, 148, NEU2, 5))
    body = envelope + arc + plane + dashes + chip
    return frame("request_submitted", NEU1, tint, body)

def signed_in_success():
    tint = C("success.100")
    header = rr(150, 116, 180, 40, 16, C("brand.500")) + rr(150, 136, 180, 20, 0, C("brand.500"))
    card = rr(150, 116, 180, 150, 16, NEU0)
    check = ci(240, 204, 44, C("success.100")) + pt("M218,204 L234,220 L262,188",
                                                    stroke=C("success.600"), w=10)
    confetti = (rr(326, 88, 11, 11, 2, C("warning.600"), ' transform="rotate(22 331 93)"')
                + ci(354, 140, 7, C("teal.500"))
                + rr(114, 98, 10, 10, 2, C("brand.500"), ' transform="rotate(-18 119 103)"')
                + ci(136, 142, 6, C("teal.600")) + ci(356, 210, 6, C("brand.100")))
    star = pt("M352,116 L356,127 L367,131 L356,135 L352,146 L348,135 L337,131 L348,127 Z",
              C("warning.600"))
    body = (card + header + ring_pair((190, 290), 106, 122) + check + confetti + star)
    return frame("signed_in_success", NEU1, tint, body)

BUILDERS = {sid: fn for sid, fn in
            zip([s[0] for s in SCENES],
                [no_activity, no_supply_demand, search_empty, network_error, load_failed,
                 under_review, uncertified, no_messages, request_submitted, signed_in_success])}

def main():
    out = ROOT / "illustrations"
    out.mkdir(exist_ok=True)
    written = []
    for sid, zh in SCENES:
        svg = BUILDERS[sid]()
        # fail closed: every hex literal in the file must be inside the swatch
        import re
        lits = {m.upper() for m in re.findall(r"#[0-9A-Fa-f]{6}", svg)}
        bad = lits - SWATCH
        if bad:
            sys.exit(f"FAIL {sid}: hex outside swatch: {bad}")
        p = out / f"{sid}.svg"
        p.write_text(svg, encoding="utf-8")
        written.append(p.name)
    print(f"OK {len(written)} SVGs:", ", ".join(written))

if __name__ == "__main__":
    main()

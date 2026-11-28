# Mini Program Empty-State Illustrations (10 scenes)

A single, uniform set of vector illustrations + empty states for the member
mini-program: 10 SVG masters drawn at **480 × 360 rpx on the 750 rpx design
draft**, exported as @2x / @3x PNG (every PNG ≤ 30 KB), all colors bound to a
DTCG design-variable swatch, each scene paired with one empty-state line and
one action-button suggestion.

## Scene list (verbatim scope)

| # | Scene | Empty text (zh) | Button (zh) |
|---|---|---|---|
| 1 | 暂无活动 | 暂无活动，去看看会员企业最近在办什么 | 去看看活动 |
| 2 | 暂无供需 | 暂无供需信息，发布第一条让会员看见你 | 发布供需 |
| 3 | 搜索无结果 | 没有找到相关结果，换个关键词再试试 | 重新搜索 |
| 4 | 网络错误 | 网络开小差了，检查网络后再试一次 | 重新加载 |
| 5 | 加载失败 | 内容加载失败，稍后重新加载 | 重新加载 |
| 6 | 审核中 | 内容正在审核中，通过后将自动展示 | 刷新状态 |
| 7 | 未认证（引导认证） | 完成企业认证，解锁供需对接全部权益 | 去认证 |
| 8 | 暂无消息 | 暂无新消息，有新动态会第一时间提醒你 | 去看供需 |
| 9 | 对接请求已提交 | 对接请求已提交，等待对方确认中 | 查看我的对接 |
| 10 | 签到成功 | 今日签到成功，积分已到账 | 查看积分 |

Full machine-readable table: `tables/copy_table.csv`.

## Repository layout

```
illustrations/     10 SVG masters (viewBox 0 0 480 360)
exports/2x/        10 PNG 960x720  (≤30 KB each)
exports/3x/        10 PNG 1440x1080 (≤30 KB each)
tokens/tokens.json W3C DTCG design tokens — the design variable swatch (19 colors)
tables/            copy_table.csv, volume_list.csv, color_checklist.md
manifest.json      scene <-> file mapping (single source of truth)
tools/             generate_svgs.py, export_pngs.py, gates.py, fig_build/
figma/             Figma source file (.fig) + build report
verification/      real run logs (commands + raw outputs + environment)
```

## Design-variable swatch (dependency interface)

`tokens/tokens.json` is the **swatch of record**. It is a mock frozen per the
order's dependency clause (`可先用接口桩或 mock`), because the upstream brand
tokens work order (S2-BRAND color/dv-token set) had not shipped its swatch at
delivery time.

**Integration point for the upstream work order:** the swatch is W3C DTCG
format and is consumed by three places, all swappable in one step:
1. `tokens/tokens.json` → replace values (same 19 token names or extended set);
2. Figma file → variables collection `Design Tokens`, one COLOR variable per
   token (`color/brand/500` …); re-point or edit values, every illustration
   fill updates (all paints are variable-bound, zero raw hex in the file);
3. `tools/generate_svgs.py` + `tools/gates.py` read the same file — regenerate
   SVGs and re-run gates after any swatch change.

## Usage in the mini program

```xml
<image src="/assets/empty-states/network_error@3x.png" style="width:480rpx;height:360rpx"/>
```

Copy + button wiring per `tables/copy_table.csv`. PNGs have transparent
backgrounds; use @2x for 480×360rpx logical size on 2x DPR devices and @3x on
3x DPR devices. SVG masters can be imported directly into any vector tool.
Note: files exceeding the 30 KB target after rasterization are re-exported as
≤256-color palette PNGs — solid fills stay exactly on the swatch; only the
anti-aliased fringe is approximated.

## Figma source file

- Design link: https://www.figma.com/design/QxpvMDPHdSpLBprz79OCK8/Untitled?node-id=0-1
  (owned by the design account; review access is granted on request)
- The Figma file contains: page `Empty States` = 10 frames named
  `illustration/<scene_id>`; page `Build Report` = machine-readable build
  report; all 19 colors as COLOR variables (collection `Design Tokens`).
- No opaque binary is committed to this repo: the canonical editable sources
  are the 10 SVG masters (`illustrations/`) plus the DTCG token file
  (`tokens/tokens.json`) — both are exactly what the Figma file contains, in
  open formats, anonymously retrievable.
- To reproduce the Figma file programmatically: Figma desktop → Plugins →
  Development → Import plugin from manifest → `tools/fig_build/manifest.json`
  → run. The plugin is idempotent (cleans variables/pages, imports the SVG
  masters, binds every solid paint to its variable, strips importer-default
  black paints with an accounting entry, writes the build report, closes).

## Verification gates (fail-closed)

Requirements: `pip install -r requirements.txt`; then install the resvg 0.50.0 standalone binary (github.com/linebender/resvg/releases) via `RESVG_BIN` or PATH.

Requirements: `pip install -r requirements.txt` (numpy for G5 pixel sampling, Pillow for decoding).

```bash
python tools/generate_svgs.py   # 1. regenerate 10 SVG masters (hex⊆swatch enforced)
python tools/export_pngs.py     # 2. resvg @2x/@3x + <=30KB per-PNG enforcement (swatch-anchored palette)
python tools/gates.py           # 3. G1 parity/canvas, G2 volume, G3 vector colors, G4 copy, G5 PNG pixels, G6 chunk whitelist
```

Offline self-test (no resvg, no network): `pytest tests/test_offline_gates.py`
re-runs G1-G6 from committed assets only. resvg 0.50.0 is required ONLY to
regenerate the PNGs (step 2); every acceptance property is verifiable from the
committed files with Pillow/numpy alone. All committed PNGs carry zero metadata
chunks (G6 byte-level audit: IHDR/PLTE/tRNS/IDAT/IEND only).

Raw outputs with environment versions: `verification/verification_log.md`.

## Boundaries

Fictional palette and fictional scenes only; no real brand, logo or real-person
portrait anywhere; no third-party runtime dependency; no data leaves the build
environment (plugin `networkAccess: none`).

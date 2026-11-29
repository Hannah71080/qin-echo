# Qin Echo · 兵马俑数字展厅

A single-file, dependency-free web app that presents a Qin Terracotta Warriors digital exhibition inside an iPhone 18 titanium phone-frame preview. Pure HTML + CSS + vanilla JS; no build step.

一个纯原生前端（HTML/CSS/JS）的兵马俑主题数字展厅，在 iPhone 18 钛金属手机外框内展示，无需构建、浏览器直接打开。

## Pages / 页面

| Tab | Content |
| --- | --- |
| Home | Hero, "Eighth Wonder" intro, excavated vs. restored comparison, Qin arsenal cards |
| Gallery | 66-item collection grid with progress, category filters, locked/unlocked states |
| Scan (center FAB) | Live camera + image recognition of the two reference photos, 360° 3D warrior viewer (drag to rotate), restored-color toggle, face/costume/weapon hotspots with popups, add-to-gallery |
| Game | Arena entry screen with level / XP / gold stats |
| Profile | Avatar, LV.5, collection stats, achievements, menu |

## Run / 运行方式

The 3D models must be served over HTTP (browsers block `file://` GLB loads).

```bat
:: Windows
start-preview.cmd
```

or manually:

```bash
node server.js
# then open http://127.0.0.1:8787/
```

Requires [Node.js](https://nodejs.org) (only for the tiny static server). No npm install needed.

## Project layout / 目录

```
index.html        # the whole app (UI + CSS + JS)
lib/              # vendored Three.js r147 (three.min.js, OrbitControls, GLTFLoader)
server.js         # minimal static server (127.0.0.1:8787)
start-preview.cmd # Windows launcher
```

## Model assets / 模型资源（不在仓库中）

The repository ships **code only**. The exhibition loads assets from the sibling folder `../qin echo/assets/design/` (served under `/qin echo/`):

- `model/person1/`, `model/person2/` — `photo/`, `no color/`, `color/` per warrior
- `model2/` — `clothes/`, `face/`, `weapon/` GLB collections
- `model3/` — game-ready FBX

Asset paths in `index.html` (`ASSETS` object) are kept exactly as authored. To run with models, place the `qin echo` assets directory next to this project (or symlink it).

## Camera recognition / 摄像头识别

Tap **Open Camera**, align the phone with one of the two reference photos, tap **Identify**. Matching uses multi-scale normalized cross-correlation (16×16 luminance) with a confidence threshold; a **Demo–M-01 / M-02** button can be used without a camera.

## Tech notes

- Three.js r147 vendored locally — works offline, no CDN required
- State persists in `localStorage` (`qin_state`)
- 390 px inner viewport lock, no horizontal overflow, scrollbars hidden

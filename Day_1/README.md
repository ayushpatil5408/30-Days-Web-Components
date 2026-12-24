<div align="center">

# 🌸 Day 1 — `Code_Sakura`

**A procedural 3D cherry blossom tree rendered in pure HTML, CSS, and Canvas 2D — wrapped as a zero-dependency Web Component (`<code-sakura>`).**

![Day 1](https://img.shields.io/badge/Day-01%2F30-ff8fbd?style=flat-square)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Zero Dependencies](https://img.shields.io/badge/dependencies-0-7dffab?style=flat-square)

<br />

<img src="./assets/preview.png" alt="Code Sakura — 4 growth stages overview" width="100%" />

</div>

---

## ✨ Animation Stages

The component runs a **15-second procedural timeline** divided into four interactive stages. Click any stage button to jump directly to it.

| Skeleton (`0s – 5s`) | Wood (`5s – 8s`) |
| :---: | :---: |
| <img src="./assets/stage-skeleton.png" alt="Stage 1: Skeleton" width="420" /> | <img src="./assets/stage-wood.png" alt="Stage 2: Wood" width="420" /> |
| Additive-blended emerald wireframe branches growing recursively from a glowing particle ring. | Smooth crossfade into tapered bark branches, curved ground mound, and 22 low-poly rocks. |

| Blossoms (`8s – 10.5s`) | Petals (`10.5s – 15s`) |
| :---: | :---: |
| <img src="./assets/stage-blossoms.png" alt="Stage 3: Blossoms" width="420" /> | <img src="./assets/stage-petals.png" alt="Stage 4: Petals" width="420" /> |
| Layered radial-gradient blossom clusters scale in across outer branches (`depth > 3`). | Additive pink canopy glow + 900 tumbling sakura petals drifting with a gentle wind gust after `14s`. |

---

## 🧩 Features

- **Custom Web Component (`<code-sakura>`)** — Self-contained `HTMLElement` subclass with automatic `requestAnimationFrame` cleanup in `disconnectedCallback()`.
- **Deterministic Procedural Generation** — Seeded Park–Miller LCG PRNG (`seed = 7`) ensures an identical, reproducible tree geometry every run.
- **Custom 3D Projection on Canvas 2D** — No WebGL or Three.js; pure perspective projection (`700 / (700 + Z)`), Y-axis rotation, and depth foreshortening.
- **Pre-rendered Sprite Atlas** — Offscreen radial-gradient canvases (`32×32`) for the four pink blossom shades (`#ff6fa8`, `#ff9cc4`, `#ffc4dc`, `#fff0f5`) and emerald glow (`#7dffab`).
- **Interactive Controls** —
  - **Drag horizontally** on the canvas to rotate (`yaw`) using Pointer Capture (`touch-action: none` for smooth touch support).
  - **Stage buttons** (`Skeleton`, `Wood`, `Blossoms`, `Petals`) with live `aria-pressed` state updates.
  - **Play / Pause** toggle and **Replay** button to reset timeline and camera angle.
- **Accessible & Responsive** — Semantic `<progress>` bar, `role="img"` with `aria-label` on the canvas, `:focus-visible` outlines, and fluid sizing (`min(94vw, 684px, 85vh)`).

---

## 🛠️ How It Works

```
Day_1/
├── index.html   # Loads Google Fonts (Space Grotesk, JetBrains Mono) and mounts <code-sakura>
├── style.css    # Dark window chrome, macOS-style traffic lights, progress bar & button styles
├── sakura.js    # <code-sakura> Web Component: PRNG, recursive tree builder, 3D renderer & controls
├── assets/      # Visual captures of all 4 animation stages + 2×2 preview collage
└── README.md    # Documentation for Day 1
```

### Core Pipeline in `sakura.js`

1. **Tree Generation (`grow`)** — Recursively spawns 2–3 child branches per node up to `depth = 7`, shrinking length (`0.72×–0.86×`) and thickness (`0.62×`) at each level while placing blossom coordinates near outer branch tips (`depth > 3`).
2. **Projection (`P`)** — Rotates 3D points `[x, y, z]` around the Y-axis by `now * 0.09 - 0.5 + yaw`, applies progressive zoom (`0.9 + t * 0.022`), and maps to 2D canvas coordinates.
3. **Blended Rendering (`scene`)** — Crossfades `ghost` (additive emerald wireframe) → `wood` (solid bark + ground + rocks) → `bloom` (radial-gradient blossom sprites + soft additive canopy glow) → `fall` (900 looping sinusoidal petals).

---

## 🚀 Run Locally

No build step or package manager required!

1. Open [`index.html`](./index.html) directly in any modern browser, **or**
2. Serve it with a local server:
   ```bash
   npx serve Day_1
   ```

To reuse the component in any HTML page:

```html
<link rel="stylesheet" href="style.css">
<code-sakura></code-sakura>
<script src="sakura.js"></script>
```

---

<div align="center">

Part of [**30 Days of Web Components**](../README.md) · Built by [@ayushpatil5408](https://github.com/ayushpatil5408)

</div>

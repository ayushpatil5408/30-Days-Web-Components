<div align="center">

# 🛸 Day 2 — `3D Glass Carousel`

**An interactive 3D glassmorphic space carousel built with pure HTML, CSS 3D transforms, and Vanilla JavaScript — zero dependencies.**

![Day 2](https://img.shields.io/badge/Day-02%2F30-56dcff?style=flat-square)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Zero Dependencies](https://img.shields.io/badge/dependencies-0-56dcff?style=flat-square)

<br />

<img src="./assets/preview.png" alt="3D Glass Carousel — multiple active slide states" width="100%" />

</div>

---

## ✨ Visual Showcase

| Mission Alpha (`Slide 1`) | Deep Echo (`Slide 4`) |
| :---: | :---: |
| <img src="./assets/carousel-mission-alpha.png" alt="Slide 1: Mission Alpha" width="420" /> | <img src="./assets/carousel-deep-echo.png" alt="Slide 4: Deep Echo" width="420" /> |
| Active front card highlighted with cyan border glow and centered perspective. | Shortest-path circular wrap smoothly shifts neighboring cards along the 3D arc. |

| Planet X (`Slide 5`) | Observatory (`Slide 7`) |
| :---: | :---: |
| <img src="./assets/carousel-planet-x.png" alt="Slide 5: Planet X" width="420" /> | <img src="./assets/carousel-observatory.png" alt="Slide 7: Observatory" width="420" /> |
| Depth-layered `translateZ`, `rotateY`, and opacity falloff create realistic glass depth. | Click any visible card, dot indicator, arrow button, swipe, or use Arrow keys. |

---

## 🧩 Features

- **Pure CSS 3D Perspective Stage** — Uses `perspective: 1200px` and `transform-style: preserve-3d` with smooth cubic-bezier easing (`cubic-bezier(.22, .8, .24, 1)`).
- **Circular Shortest-Path Wrapping** — Automatically computes the signed shortest distance `d` from the active slide so the 8 cards seamlessly wrap around both ends.
- **Glassmorphic Cyan Aesthetics** — Subtle radial bottom glow, inset box-shadow rim lighting, and glowing active card / dot accents (`--accent: #56dcff`).
- **Multi-Modal Navigation** —
  - **Previous / Next** arrow buttons
  - **Click any visible card** to center it
  - **Pagination dots** with glowing active state
  - **Keyboard support** (`ArrowLeft` / `ArrowRight`)
  - **Touch swipe & mouse drag** via Pointer Events (`40px` threshold)
- **Accessible & Motion-Aware** — `aria-roledescription="carousel"`, dynamic `aria-hidden` on inactive slides, `aria-label` on buttons/dots, `:focus-visible` outlines, and `@media (prefers-reduced-motion: reduce)`.
- **Responsive Card Sizing** — Fluid CSS variable `--w: min(220px, 48vw)` scales the entire 3D geometry proportionally across desktop and mobile.

---

## 🛠️ How It Works

```text
Day_2/
├── index.html   # Carousel markup, nav arrows, pagination container & script link
├── style.css    # CSS 3D perspective, glassmorphic cards, active glow & reduced-motion
├── script1.js   # Slide data, shortest-path 3D layout engine, keyboard & pointer drag
├── assets/      # Visual captures across active slides + 2×2 preview collage
└── README.md    # Documentation for Day 2
```

### 3D Depth Layout Table (`script1.js`)

Cards are positioned symmetrically around the active center card using their distance `dist = |d|`:

| Distance from Center | `x` (card widths) | `z` (depth) | `rotateY` | `opacity` |
| :---: | :---: | :---: | :---: | :---: |
| `0` (active) | `0` | `0px` | `0°` | `1.0` |
| `1` | `±1.23` | `-180px` | `∓55°` | `0.75` |
| `2` | `±0.90` | `-400px` | `∓40°` | `0.50` |
| `3` | `±0.45` | `-500px` | `∓20°` | `0.20` |
| `4+` (hidden) | `0` | `-600px` | `0°` | `0.0` |

> **Polish note:** Updated `<script src="/Day_2/script1.js">` to a relative path (`<script src="script1.js">`) in `index.html` so the carousel works cleanly when opened locally via `file://`, served from `Day_2/`, or deployed under a subpath.

---

## 🚀 Run Locally

No build step or package manager required!

1. Open [`index.html`](./index.html) directly in any modern browser, **or**
2. Serve it with a local server:
   ```bash
   npx serve Day_2
   ```

To customize the slides, simply edit the `slides` array at the top of [`script1.js`](./script1.js).

---

<div align="center">

Part of [**30 Days of Web Components**](../README.md) · Built by [@ayushpatil5408](https://github.com/ayushpatil5408)

</div>

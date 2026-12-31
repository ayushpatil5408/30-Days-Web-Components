<div align="center">

# 🎄 Day 8 — `Merry Neon Toggle`

**A realistic dual-stroke SVG neon sign switch mounted on a glowing brick wall — flipping between icy cyan `chill` and crimson `merry` with tube flicker, holly leaves, icon swapping, and falling sparks.**

![Day 8](https://img.shields.io/badge/Day-08%2F30-ff2463?style=flat-square)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![SVG](https://img.shields.io/badge/SVG-FFB13B?style=flat-square&logo=svg&logoColor=black)
![Zero Dependencies](https://img.shields.io/badge/dependencies-0-14d4f8?style=flat-square)

<br />

<img src="./assets/preview.png" alt="Merry Neon Toggle — chill, switching, warming, and merry states" width="100%" />

</div>

---

## ✨ Neon States

| Chill (`aria-checked="false"`) | Switching (`Spark Shower`) |
| :---: | :---: |
| <img src="./assets/state-chill.png" alt="State: Chill" width="420" /> | <img src="./assets/state-switching.png" alt="State: Switching" width="420" /> |
| Cool cyan neon (`#14d4f8`) with procedural 6-arm snowflake orb and glowing blue brick wall. | Brief pale silver-blue transition (`#aab6dc`) while 22 Web Animations API sparks rain down. |

| Warming Up (`Tube Flicker`) | Merry (`aria-checked="true"`) |
| :---: | :---: |
| <img src="./assets/state-warming.png" alt="State: Warming up" width="420" /> | <img src="./assets/state-merry.png" alt="State: Merry" width="420" /> |
| `steps(1)` tube flicker mimics a warming neon ballast as the Santa hat icon fades in. | Vivid crimson neon (`#ff2463`), emerald holly leaves (`#17e88f`), red berries, and warm brick glow. |

---

## 🧩 Features

- **Authentic Dual-Stroke SVG Neon** — Every shape (`#ring`, `#orb`, `#flake`, `#hat`, `#leaves`, `#berries`) is defined once in `<defs>` and rendered twice via `<use>`: a thick colored `.tube` stroke + crisp white `.core` + stacked `drop-shadow` glow.
- **Illuminated Brick Wall Backdrop** — Inline SVG data-URI mortar pattern layered over a radially masked wall wash (`--wall`) that smoothly shifts between icy blue and deep crimson.
- **Procedural 6-Arm Snowflake ↔ Santa Hat** — Repeats one SVG snowflake arm 6 times (`0°–300°`) and crossfades to the neon Santa hat as the orb slides `234px`.
- **Electric Flicker & Falling Sparks** — Retriggers a ballast flicker (`@keyframes flicker` with `steps(1)`) and spawns **22 golden sparks** using the Web Animations API (`element.animate()`), auto-cleaning each spark `onfinish`.
- **Accessible & Motion-Aware** — Uses `role="switch"`, `aria-checked`, `:focus-visible` outlines, responsive `min(380px, 92vw)` width, and skips sparks & motion under `@media (prefers-reduced-motion: reduce)`.

---

## 🛠️ File Structure

```text
Day_8/
├── index7.html  # SVG neon sign <defs>, <use> dual-stroke tubes, cursive text & holly
├── style7.css   # Brick wall backdrop, neon glow tokens, lit/unlit dimming & flicker
├── script7.js   # Procedural snowflake arm builder, switching pulse & 22-spark animation
├── assets/      # Visual captures across chill, switching, warming & merry + 2×2 collage
└── README.md    # Documentation for Day 8
```

---

## 🚀 Run Locally

No build step or package manager required!

1. Open [`index7.html`](./index7.html) directly in any modern browser, **or**
2. Serve it with a local server:
   ```bash
   npx serve Day_8
   ```

---

<div align="center">

Part of [**30 Days of Web Components**](../README.md) · Built by [@ayushpatil5408](https://github.com/ayushpatil5408)

</div>

<div align="center">

# 🌗 Day 4 — `Particle Morph Theme Switch`

**A tactile dark/light theme toggle driven by a single CSS variable (`--m`), an orbiting directional rim light, and a Canvas 2D pixel-particle morph between moon and sun.**

![Day 4](https://img.shields.io/badge/Day-04%2F30-ffb13d?style=flat-square)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Canvas 2D](https://img.shields.io/badge/Canvas_2D-8093fb?style=flat-square)
![Zero Dependencies](https://img.shields.io/badge/dependencies-0-ffb13d?style=flat-square)

<br />

<img src="./assets/preview.png" alt="Theme switch — dark, morph-to-light, morph-to-dark, and light states" width="100%" />

</div>

---

## ✨ Switch States

| Dark Mode (`--m: 0`) | Morphing → Light (`t = 0.45`) |
| :---: | :---: |
| <img src="./assets/state-dark.png" alt="State: Dark mode" width="420" /> | <img src="./assets/state-morph-to-light.png" alt="State: Morphing to light" width="420" /> |
| Cool moonlight (`#8093fb`) illuminates the bottom-left rim with a crisp pixel crescent moon and stars. | Pixels scatter outward via `sin(πt)` while the thumb slides ahead and the light source orbits underneath. |

| Morphing → Dark (`t = 0.68`) | Light Mode (`--m: 1`) |
| :---: | :---: |
| <img src="./assets/state-morph-to-dark.png" alt="State: Morphing to dark" width="420" /> | <img src="./assets/state-light.png" alt="State: Light mode" width="420" /> |
| `color-mix(in srgb, ...)` smoothly blends surfaces, shadows, and glow back from amber to indigo. | Warm sunlight (`#ffb13d`) washes over the glossy thumb and blooms into the soft off-white background. |

---

## 🧩 Features

- **Single-Driver CSS Architecture (`--m`)** — Every background, track gradient, inset shadow, thumb tone, and glow derives from `--m` (`0 → 1`) via modern `color-mix(in srgb, ...)`.
- **Orbiting Directional Lighting** — Dynamic CSS coordinates (`--lx`, `--ly`, `--nx`, `--ny`) synchronize three layered lighting effects:
  - **`.wash`** — Soft radial light bleeding across the thumb interior (strongest in light mode).
  - **`.rim`** — Sharp specular edge glow created with `mask-composite: exclude`.
  - **`.bloom`** — Blurred ambient glow spilling outside the switch body and traveling with the thumb.
- **Canvas 2D Pixel Particle Morph** — Both moon (with crater opacity & stars) and sun icons are rasterized onto a pixel grid, equalized in particle count, scattered radially mid-flight (`Math.sin(Math.PI * t)`), and eased back into the target silhouette.
- **Tactile Press & Persistent State** — Subtle `scale: 0.96` active press feedback, crisp high-DPI Canvas scaling (`devicePixelRatio * 2`), and `localStorage` theme persistence.
- **Accessible & Motion-Aware** — Uses semantic `role="switch"`, dynamic `aria-checked`, `:focus-visible` glow outline, responsive `--u: min(1px, 0.24vw)` scaling, and `prefers-reduced-motion: reduce` support.

---

## 🛠️ File Structure

```text
Day_4/
├── index3.html  # Accessible switch markup, layered light spans & pixel canvas
├── style3.css   # Single-variable color-mix() theming, mask rim glow & responsive sizing
├── script3.js   # Pixel icon builders, particle morphing engine, light orbit & localStorage
├── assets/      # Visual captures across dark, light & mid-morph states + 2×2 collage
└── README.md    # Documentation for Day 4
```

### Quick Customization (`script3.js`)

```js
const CONFIG = {
    defaultTheme: "dark",   // "dark" or "light"
    moonlight: "#8093fb",
    sunlight: "#ffb13d",
    timeScale: 1,           // 0.15 gives slow motion
    duration: 900,          // milliseconds at timeScale 1
};
```

---

## 🚀 Run Locally

No build step or package manager required!

1. Open [`index3.html`](./index3.html) directly in any modern browser, **or**
2. Serve it with a local server:
   ```bash
   npx serve Day_4
   ```

---

<div align="center">

Part of [**30 Days of Web Components**](../README.md) · Built by [@ayushpatil5408](https://github.com/ayushpatil5408)

</div>

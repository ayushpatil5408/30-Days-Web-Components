<div align="center">

# ❄️ Day 5 — `Jack Frost Toggle`

**A cinematic warm-to-frozen switch powered by CSS `@property` jagged `clip-path` wipes, procedural SVG snowflakes & frost ferns, staggered icicles, and twinkling sparkles.**

![Day 5](https://img.shields.io/badge/Day-05%2F30-4fc3e8?style=flat-square)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![SVG](https://img.shields.io/badge/SVG-FFB13B?style=flat-square&logo=svg&logoColor=black)
![Zero Dependencies](https://img.shields.io/badge/dependencies-0-4fc3e8?style=flat-square)

<br />

<img src="./assets/preview.png" alt="Jack Frost Toggle — warm, freezing, and frozen states" width="100%" />

</div>

---

## ✨ Freeze Progression

| Warm (`aria-checked="false"`) | Early Freeze (`--p: 35%`) |
| :---: | :---: |
| <img src="./assets/state-warm.png" alt="State: Warm" width="420" /> | <img src="./assets/state-freezing-early.png" alt="State: Early freeze" width="420" /> |
| Gilded gold bezel framing a crimson diagonal-lattice track with a glossy amber knob. | Registered `@property --p` animates a jagged frost `clip-path` polygon across the warm surface. |

| Late Freeze (`--p: 74%`) | Frozen (`aria-checked="true"`) |
| :---: | :---: |
| <img src="./assets/state-freezing-late.png" alt="State: Late freeze" width="420" /> | <img src="./assets/state-frozen.png" alt="State: Frozen" width="420" /> |
| Icicles grow outward on staggered delays as the icy knob face fades in and rotates. | Full crystalline blue glow, procedural frost fern stems, 6-arm snowflake, and twinkling sparkles. |

---

## 🧩 Features

- **Animatable Jagged Frost Edge (`@property --p`)** — Registers `--p` as `<percentage>` so CSS transitions smoothly sweep a multi-point `polygon()` `clip-path` from `-6%` to `108%`.
- **Procedural SVG Snowflake** — Draws a single branched arm and clones/rotates it 6 times (`0°`–`300°`) inside `<svg class="flake">`, spinning `180°` on toggle.
- **Procedural SVG Frost Ferns** — Places 12 angled stems with feathered side branches across the frozen inner track.
- **Staggered Icicles & Sparkles** — Generates 7 top and 8 bottom `clip-path` icicles scaling out on staggered delays (`--d`), plus 10 twinkling 8-point star sparkles.
- **Tactile Overshoot Knob** — Slides smoothly across the `100em × 44em` track with `cubic-bezier(.65, 0, .35, 1.15)` overshoot and a glossy rotated highlight.
- **Accessible & Scalable** — Pure `em`-unit scaling (`font-size: min(3.8px, .9vw)`), semantic `role="switch"` + `aria-checked`, `:focus-visible` outline, and `@media (prefers-reduced-motion: reduce)`.

---

## 🛠️ File Structure

```text
Day_5/
├── index4.html  # Switch markup, warm/ice layers, SVG containers & icicle/spark hooks
├── style4.css   # @property --p frost wipe, lattice & ice gradients, icicles & sparkles
├── script4.js   # Toggle handler, procedural SVG snowflake/frost, icicles & sparkles
├── assets/      # Visual captures across warm, freezing & frozen states + 2×2 collage
└── README.md    # Documentation for Day 5
```

---

## 🚀 Run Locally

No build step or package manager required!

1. Open [`index4.html`](./index4.html) directly in any modern browser, **or**
2. Serve it with a local server:
   ```bash
   npx serve Day_5
   ```

---

<div align="center">

Part of [**30 Days of Web Components**](../README.md) · Built by [@ayushpatil5408](https://github.com/ayushpatil5408)

</div>

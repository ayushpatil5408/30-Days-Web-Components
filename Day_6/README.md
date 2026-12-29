<div align="center">

# 🎅 Day 6 — `Santa's Sleigh Toggle`

**A festive storybook switch featuring a cratered moon knob, swaying aurora borealis, falling snow, a glowing SVG village, and Santa's sleigh flying across the sky with four reindeer and a golden sparkle trail.**

![Day 6](https://img.shields.io/badge/Day-06%2F30-1fbf9f?style=flat-square)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![SVG](https://img.shields.io/badge/SVG-FFB13B?style=flat-square&logo=svg&logoColor=black)
![Zero Dependencies](https://img.shields.io/badge/dependencies-0-1fbf9f?style=flat-square)

<br />

<img src="./assets/preview.png" alt="Santa's Sleigh Toggle — night, takeoff, mid-flight, and aurora states" width="100%" />

</div>

---

## ✨ Flight Storyboard

| Silent Night (`aria-checked="false"`) | Takeoff (`Passing the Moon`) |
| :---: | :---: |
| <img src="./assets/state-night.png" alt="State: Silent night" width="420" /> | <img src="./assets/state-takeoff.png" alt="State: Takeoff" width="420" /> |
| Full cratered moon resting left over a quiet, snow-covered village with unlit windows. | On click, Santa & four reindeer soar across the moon leaving a flickering golden sparkle trail. |

| Mid-Flight (`Lights Waking Up`) | Aurora (`aria-checked="true"`) |
| :---: | :---: |
| <img src="./assets/state-midflight.png" alt="State: Mid-flight" width="420" /> | <img src="./assets/state-aurora.png" alt="State: Aurora" width="420" /> |
| Northern lights swell emerald-to-violet while village windows glow warm amber on staggered delays. | Moon settles right under swaying aurora curtains with all 8 village windows illuminated. |

---

## 🧩 Features

- **Cratered Moon Knob** — Layered CSS `radial-gradient` craters and warm lunar halo gliding smoothly across the sky (`cubic-bezier(.65, 0, .35, 1)`).
- **Retriggerable Sleigh Flight** — Uses a clean CSS reflow (`void toggle.offsetWidth`) so Santa's SVG sleigh, Rudolph's red nose, and 4 reindeer replay their arcing flight on **every** click.
- **30-Particle Golden Sparkle Trail** — Procedurally scattered trail particles behind the sleigh that flicker with staggered CSS animations.
- **Procedural Snow-Roofed Village** — 8 houses generated into `<svg class="village">` with snow caps and individual windows lighting up (`#ffc44d`) on staggered `--d` delays.
- **Swaying Aurora Borealis & Falling Snow** — Vertical-striped teal-violet aurora curtain (`@keyframes sway`) paired with 45 drifting snowflakes.
- **Accessible & Scalable** — Pure `em`-unit sizing (`font-size: min(3.8px, .9vw)`), semantic `role="switch"` + `aria-checked`, `:focus-visible` gold outline, and `@media (prefers-reduced-motion: reduce)`.

---

## 🛠️ File Structure

```text
Day_6/
├── index5.html  # Brass-rimmed sky switch, inline SVG Santa sleigh, village & flight hooks
├── style5.css   # Night sky gradients, moon craters, aurora sway, snow, flight & sparkle FX
├── script5.js   # Toggle flight restart, procedural village houses, 4 reindeer, snow & trail
├── assets/      # Visual captures across night, flight & aurora states + 2×2 collage
└── README.md    # Documentation for Day 6
```

---

## 🚀 Run Locally

No build step or package manager required!

1. Open [`index5.html`](./index5.html) directly in any modern browser, **or**
2. Serve it with a local server:
   ```bash
   npx serve Day_6
   ```

---

<div align="center">

Part of [**30 Days of Web Components**](../README.md) · Built by [@ayushpatil5408](https://github.com/ayushpatil5408)

</div>

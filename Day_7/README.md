<div align="center">

# 😴 Day 7 — `Sleepy Santa Toggle`

**A charming character-driven toggle switch where a hand-crafted SVG Santa wakes up through a 5-mood facial sequence — `sleep → peek → yawn → happy` (and `grumpy` when sent back to bed).**

![Day 7](https://img.shields.io/badge/Day-07%2F30-f7ae80?style=flat-square)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![SVG](https://img.shields.io/badge/SVG-FFB13B?style=flat-square&logo=svg&logoColor=black)
![Zero Dependencies](https://img.shields.io/badge/dependencies-0-f7ae80?style=flat-square)

<br />

<img src="./assets/preview.png" alt="Sleepy Santa Toggle — sleep, peek, yawn, and happy states" width="100%" />

</div>

---

## ✨ Wake-Up Sequence

| Sleep (`data-face="sleep"`) | Peek (`0ms`) |
| :---: | :---: |
| <img src="./assets/state-sleep.png" alt="State: Sleep" width="420" /> | <img src="./assets/state-peek.png" alt="State: Peek" width="420" /> |
| Cool slate-blue pastel palette with closed eyes and gentle breathing squash-and-stretch. | Shifts to lavender as one eye peeks cautiously open to see who woke him. |

| Yawn (`500ms`) | Happy (`1400ms`) |
| :---: | :---: |
| <img src="./assets/state-yawn.png" alt="State: Yawn" width="420" /> | <img src="./assets/state-happy.png" alt="State: Happy" width="420" /> |
| Rose-pink palette: squints, raises mittens, yawns wide, and slides across the track. | Cozy peach palette: sparkling eyes, rosy blush, happy smile, and twinkling `✦` sparkles. |

> Clicking while awake plays the bedtime sequence: **`grumpy` (`0ms`) → slide back (`500ms`) → `sleep` (`1300ms`)**.

---

## 🧩 Features

- **5-Mood Character Sequencer (`data-face`)** — CSS custom properties (`--page`, `--track`, `--rim`, `--ink`) re-theme the entire page and toggle for each expression (`sleep`, `peek`, `yawn`, `happy`, `grumpy`).
- **Interruptible Mid-Animation Playback** — `data-goal` tracks the intended direction and `play()` clears any pending `setTimeout` handles so rapid clicks stay completely smooth.
- **Hand-Crafted Inline SVG Santa** — Layered head, beard, holly-berry hat, mittens, rosy blush, mustache, nose, smile, yawning mouth, and 5 swappable eye sets toggled purely via CSS opacity.
- **Expressive Character Motion** — Gentle `breathe` loop while sleeping, `stretch` on yawn, overshoot slide (`cubic-bezier(.6, 0, .35, 1.25)`), rising `z z Z`, and twinkling `✦` sparkles.
- **Accessible & Scalable** — Pure `em`-unit sizing (`font-size: min(3.8px, .9vw)`), semantic `role="switch"` + `aria-checked`, `:focus-visible` crimson outline, and `@media (prefers-reduced-motion: reduce)`.

---

## 🛠️ File Structure

```text
Day_7/
├── index6.html  # Inline SVG Santa with 5 expression layers, zzz & sparkle elements
├── style6.css   # Mood-driven CSS variable palettes, breathing/yawn/sparkle animations
├── script6.js   # Tiny 27-line timer sequencer with interruptible data-goal state
├── assets/      # Visual captures across sleep, peek, yawn & happy states + 2×2 collage
└── README.md    # Documentation for Day 7
```

---

## 🚀 Run Locally

No build step or package manager required!

1. Open [`index6.html`](./index6.html) directly in any modern browser, **or**
2. Serve it with a local server:
   ```bash
   npx serve Day_7
   ```

---

<div align="center">

Part of [**30 Days of Web Components**](../README.md) · Built by [@ayushpatil5408](https://github.com/ayushpatil5408)

</div>

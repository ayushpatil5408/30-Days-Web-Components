<div align="center">

# ⚓ Day 3 — `Deep-Sea Airlock OTP`

**An interactive 6-digit OTP verification vault featuring a brushed-steel SVG hatch, meshing brass gears, rising bubbles, and a 3D swinging unlock animation.**

![Day 3](https://img.shields.io/badge/Day-03%2F30-7ef0c2?style=flat-square)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![SVG](https://img.shields.io/badge/SVG-FFB13B?style=flat-square&logo=svg&logoColor=black)
![Zero Dependencies](https://img.shields.io/badge/dependencies-0-7ef0c2?style=flat-square)

<br />

<img src="./assets/preview.png" alt="Deep-sea airlock OTP — idle, entering, denied, and open states" width="100%" />

</div>

---

## ✨ Airlock States

Demo code: **`314159`** (3 attempts before lockout).

| Idle (`Ready`) | Entering (`3 / 6 digits`) |
| :---: | :---: |
| <img src="./assets/state-idle.png" alt="State: Idle" width="340" /> | <img src="./assets/state-entering.png" alt="State: Entering" width="340" /> |
| Closed steel airlock hatch with brass gears, unlit indicator pips, and 30s resend countdown. | Each digit rotates the meshing gears (`+50°` per digit) and lights up its corresponding amber pip. |

| Denied (`Wrong code`) | Open (`Code matched`) |
| :---: | :---: |
| <img src="./assets/state-denied.png" alt="State: Denied" width="340" /> | <img src="./assets/state-open.png" alt="State: Open" width="340" /> |
| Horizontal shake animation, coral-red accent shift, and remaining tries counter (locks out at 0). | Hatch swings open in 3D (`rotateY(-105deg)`) to reveal a glowing mint seal and rising bubbles. |

---

## 🧩 Features

- **Procedural SVG Hatch** — Dynamically generates 3 meshing brass gears (`stroke-dasharray` teeth, spokes, alternating rotation directions `--dir: 1 / -1`) and 6 perimeter status pips placed evenly every `60°`.
- **Single Hidden Input + Visual Cells** — Uses a real `<input inputmode="numeric" autocomplete="one-time-code" maxlength="6">` overlay so native mobile keypads, SMS autofill, screen readers, and focus rings work seamlessly.
- **Smart Paste Handling** — Intercepts `paste` events to strip spaces and non-digits *before* `maxlength="6"` truncates the clipboard text.
- **State-Driven CSS Architecture** — All visuals, colors (`--accent`), gear spins, bubbles, shakes, and door swings react cleanly to `data-state` (`idle`, `checking`, `denied`, `open`).
- **30-Second Resend Countdown** — Automatically disables the action button with a live timer and resets to **`Lock again`** or **`Start over`** on unlock/lockout.
- **Accessible & Motion-Aware** — `role="status"` announcements for state changes, `aria-hidden` on decorative SVG/bubbles, `:focus-visible` outlines, and `@media (prefers-reduced-motion: reduce)`.

---

## 🛠️ File Structure

```text
Day_3/
├── index1.html  # Airlock SVG hatch markup, hidden OTP input & visual digit cells
├── style2.css   # Deep-sea radial theme, 3D hatch swing, gear/bubble animations & states
├── script2.js   # Procedural SVG gears/pips/bubbles, paste handling, state machine & timer
├── assets/      # Visual captures across 4 states + 2×2 preview collage
└── README.md    # Documentation for Day 3
```

---

## 🚀 Run Locally

No build step or package manager required!

1. Open [`index1.html`](./index1.html) directly in any modern browser, **or**
2. Serve it with a local server:
   ```bash
   npx serve Day_3
   ```
3. Enter **`314159`** to swing open the airlock — or try a wrong code to see the shake & lockout states.

> **Security note:** Client-side verification (`code === '314159'`) is for demo purposes only; real applications must verify OTP codes on a server.

---

<div align="center">

Part of [**30 Days of Web Components**](../README.md) · Built by [@ayushpatil5408](https://github.com/ayushpatil5408)

</div>

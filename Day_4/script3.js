// Settings you can change
const CONFIG = {
    defaultTheme: "dark",   // "dark" or "light"
    moonlight: "#8093fb",
    sunlight: "#ffb13d",
    timeScale: 1,           // 0.15 gives slow motion
    duration: 900,          // milliseconds at timeScale 1
};

const root = document.documentElement;
const button = document.getElementById("themeSwitch");
const canvas = document.getElementById("pixels");
const ctx = canvas.getContext("2d");

const W = 163, H = 167;   // thumb size in design units
const PITCH = 5;          // distance between two pixels
const dpr = (window.devicePixelRatio || 1) * 2;
canvas.width = W * dpr;
canvas.height = H * dpr;
ctx.scale(dpr, dpr);

// ---------- Build the two icons as lists of pixels ----------
function moonPixels() {
    const list = [];
    for (let y = -7; y <= 7; y++) {
        for (let x = -7; x <= 7; x++) {
            const inMoon = Math.hypot(x, y) <= 6.5;
            const inShadow = Math.hypot(x - 2.2, y + 2.5) <= 4.8;
            if (inShadow) list.push({ x, y, a: 0.25 });
            else if (inMoon) list.push({ x, y, a: 1 });
        }
    }
    // two small stars
    [[7, -7], [6, -7], [8, -7], [7, -8], [7, -6], [3, -8]]
        .forEach(([x, y]) => list.push({ x, y, a: 0.85 }));
    return list;
}

function sunPixels() {
    const list = [];
    for (let y = -3; y <= 3; y++)
        for (let x = -3; x <= 3; x++) list.push({ x, y, a: 1 });
    for (const r of [6, 7, 8])
        list.push({ x: r, y: 0, a: 1 }, { x: -r, y: 0, a: 1 },
            { x: 0, y: r, a: 1 }, { x: 0, y: -r, a: 1 });
    for (const d of [4, 5])
        list.push({ x: d, y: d, a: 1 }, { x: -d, y: d, a: 1 },
            { x: d, y: -d, a: 1 }, { x: -d, y: -d, a: 1 });
    return list;
}

// Both icons need the same number of particles.
// Spare ones hide (a = 0) on top of an existing pixel.
const moon = moonPixels();
const sun = sunPixels();
const COUNT = Math.max(moon.length, sun.length);
for (const icon of [moon, sun]) {
    const real = icon.length;
    while (icon.length < COUNT) icon.push({ ...icon[icon.length % real], a: 0 });
    icon.sort(() => Math.random() - 0.5);
}

// ---------- State ----------
const ANGLE = { dark: 135, light: 0 };   // position of the light
let theme = localStorage.getItem("theme") || CONFIG.defaultTheme;
let m = theme === "light" ? 1 : 0;
let angle = ANGLE[theme];
let particles = (m ? sun : moon).map(p => ({ ...p }));

const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;

// ---------- Drawing ----------
function render() {
    const rad = angle * Math.PI / 180;
    const nx = 50 + Math.cos(rad) * 50;
    const ny = 50 + Math.sin(rad) * 50;
    root.style.setProperty("--m", m);
    root.style.setProperty("--lx", nx + "%");
    root.style.setProperty("--ly", ny + "%");
    root.style.setProperty("--nx", nx);
    root.style.setProperty("--ny", ny);

    ctx.clearRect(0, 0, W, H);
    const shade = Math.round(lerp(238, 45, m));   // white -> charcoal
    ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
    for (const p of particles) {
        ctx.globalAlpha = p.a;
        ctx.fillRect(W / 2 + p.x * PITCH - 2.2, H / 2 + p.y * PITCH - 2.2, 4.4, 4.4);
    }
}

// ---------- Animation ----------
let frame;
function setTheme(next) {
    cancelAnimationFrame(frame);
    theme = next;
    localStorage.setItem("theme", theme);
    button.setAttribute("aria-checked", theme === "light");

    const startM = m;
    const endM = theme === "light" ? 1 : 0;
    const startAngle = angle;
    // always rotate the same way: under the thumb going light, over it going dark
    const endAngle = startAngle - ((((startAngle - ANGLE[theme]) % 360) + 360) % 360);

    const from = particles.map(p => ({ ...p }));
    const to = theme === "light" ? sun : moon;
    const scatter = from.map(() => {
        const r = Math.sqrt(Math.random()) * 9;
        const t = Math.random() * Math.PI * 2;
        return { x: Math.cos(t) * r, y: Math.sin(t) * r };
    });

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const length = reduced ? 1 : CONFIG.duration / CONFIG.timeScale;
    const start = performance.now();

    function step(now) {
        const t = Math.min(Math.max((now - start) / length, 0), 1);
        const slide = ease(Math.min(t / 0.65, 1));   // thumb arrives first
        m = lerp(startM, endM, slide);
        angle = lerp(startAngle, endAngle, ease(t));

        // k = how scattered the pixels are: 0 -> 1 -> 0
        const k = Math.sin(Math.PI * t);
        const e = ease(t);
        particles = from.map((p, i) => ({
            x: lerp(lerp(p.x, to[i].x, e), scatter[i].x, k),
            y: lerp(lerp(p.y, to[i].y, e), scatter[i].y, k),
            a: lerp(lerp(p.a, to[i].a, e), 0.85, k),
        }));

        render();
        if (t < 1) frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
}

button.addEventListener("click", () =>
    setTheme(theme === "dark" ? "light" : "dark"));

root.style.setProperty("--moonlight", CONFIG.moonlight);
root.style.setProperty("--sunlight", CONFIG.sunlight);
button.setAttribute("aria-checked", theme === "light");
render();
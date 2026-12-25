// Edit this list to use your own content
const slides = [
    ["🚀", "Mission Alpha", "Launch sequence"],
    ["🌌", "Galaxy Node", "Deep space network"],
    ["⭐", "Star Cluster", "New discovery"],
    ["🛸", "Deep Echo", "Signal detected"],
    ["☄️", "Planet X", "Unknown civilization"],
    ["🌙", "Moon Base", "Human colony"],
    ["🔭", "Observatory", "Watch the universe"],
    ["🪐", "Comet Trail", "Journey complete"],
];

// Position of a card by its distance from the centre:
// x (in card widths), z (depth in px), rotateY (deg), opacity
const layout = [
    [0, 0, 0, 1],
    [1.23, -180, 55, .75],
    [0.9, -400, 40, .5],
    [0.45, -500, 20, .2],
    [0, -600, 0, 0],
];

const track = document.getElementById("track");
const dotsBox = document.getElementById("dots");
const n = slides.length;
let current = 0;

const cards = slides.map(([icon, title, text], i) => {
    const card = document.createElement("div");
    card.className = "slide";
    card.innerHTML = `<div class="icon">${icon}</div>
      <h2 class="title">${title}</h2><p class="text">${text}</p>`;
    card.onclick = () => go(i);
    track.appendChild(card);
    return card;
});

const dots = slides.map((s, i) => {
    const dot = document.createElement("button");
    dot.className = "dot";
    dot.setAttribute("aria-label", `Go to ${s[1]}`);
    dot.onclick = () => go(i);
    dotsBox.appendChild(dot);
    return dot;
});

function go(index) {
    current = (index + n) % n;   // wraps around at both ends

    cards.forEach((card, i) => {
        // shortest distance from the active card, e.g. -3 ... +4
        let d = (i - current + n) % n;
        if (d > n / 2) d -= n;

        const dist = Math.min(Math.abs(d), layout.length - 1);
        const [x, z, ry, opacity] = layout[dist];
        const side = Math.sign(d);

        card.style.transform =
            `translateX(calc(var(--w) * ${side * x})) translateZ(${z}px) rotateY(${-side * ry}deg)`;
        card.style.opacity = opacity;
        card.style.pointerEvents = opacity ? "auto" : "none";
        card.classList.toggle("active", d === 0);
        card.setAttribute("aria-hidden", d !== 0);
        dots[i].classList.toggle("active", d === 0);
    });
}

document.getElementById("prev").onclick = () => go(current - 1);
document.getElementById("next").onclick = () => go(current + 1);

document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") go(current - 1);
    if (e.key === "ArrowRight") go(current + 1);
});

// swipe on phones, drag with mouse
let startX = null;
const area = document.getElementById("carousel");
area.addEventListener("pointerdown", e => startX = e.clientX);
window.addEventListener("pointerup", e => {
    if (startX === null) return;
    const moved = e.clientX - startX;
    if (Math.abs(moved) > 40) go(current + (moved < 0 ? 1 : -1));
    startX = null;
});

go(0);
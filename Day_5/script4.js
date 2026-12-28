const toggle = document.querySelector(".toggle");

toggle.addEventListener("click", () => {
    const on = toggle.getAttribute("aria-checked") !== "true";
    toggle.setAttribute("aria-checked", on);
    document.body.classList.toggle("frozen", on);
});

const line = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;

// Snowflake: draw one arm, then rotate it six times
const arm = line(0, 0, 0, -34) + line(0, -15, -8, -23) + line(0, -15, 8, -23)
    + line(0, -25, -6, -31) + line(0, -25, 6, -31);
document.querySelector(".flake").innerHTML =
    [0, 60, 120, 180, 240, 300].map(a => `<g transform="rotate(${a})">${arm}</g>`).join("");

// Frost: long stems with small side branches [x, y, angle]
const stems = [[2, 6, 15], [0, 22, -20], [10, 34, -55], [18, 0, 65], [30, 14, 10], [34, 34, -80],
[46, 2, 35], [52, 24, -15], [66, 0, 100], [70, 32, -130], [88, 10, 165], [60, 14, 190]];
let branch = line(0, 0, 24, 0);
for (let x = 5; x < 24; x += 5) branch += line(x, 0, x + 3, -4) + line(x, 0, x + 3, 4);
document.querySelector(".frost").innerHTML = stems
    .map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">${branch}</g>`).join("");

// Icicles: list of lengths in em
function addIcicles(selector, lengths) {
    const box = document.querySelector(selector);
    lengths.forEach((len, i) => {
        const el = document.createElement("i");
        el.style.cssText = `left:${i / (lengths.length - 1) * 93}%; height:${len}em; --d:${.3 + i * .05}s`;
        box.appendChild(el);
    });
}
addIcicles(".top", [3, 4, 3, 5, 3, 4, 3]);
addIcicles(".bottom", [5, 10, 6, 13, 7, 11, 5, 9]);

// Sparkles: [left %, top %]
[[10, 30], [18, 70], [33, 22], [47, 58], [58, 30], [66, 75], [74, 18], [84, 40], [90, 22], [79, 66]]
    .forEach(([x, y], i) => {
        const s = document.createElement("i");
        s.style.cssText = `left:${x}%; top:${y}%; animation-delay:${i * .23}s`;
        document.querySelector(".sparks").appendChild(s);
    });
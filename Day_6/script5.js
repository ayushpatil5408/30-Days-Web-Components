const toggle = document.querySelector(".toggle");

toggle.addEventListener("click", () => {
    const on = toggle.getAttribute("aria-checked") !== "true";
    toggle.setAttribute("aria-checked", on);

    // restart the flight on every click
    toggle.classList.remove("flying");
    void toggle.offsetWidth;
    toggle.classList.add("flying");
});

// Houses: [x, width, roof peak y]
const houses = [[4, 12, 25], [15, 10, 27], [25, 12, 24], [38, 9, 28], [47, 13, 23], [61, 10, 27], [71, 12, 24], [82, 10, 27]];
document.querySelector(".village").innerHTML =
    `<path d="M0 34v-3q22-3 45 0t45-1v4z" fill="#b9c8e6"/>` +
    houses.map(([x, w, y], i) => {
        const mid = x + w / 2;
        return `<path d="M${x} 32V${y + 4}L${mid} ${y}l${w / 2} 4V32z" fill="#0a0f20"/>
      <path d="M${x - .5} ${y + 4.3}L${mid} ${y}l${w / 2 + .5} 4.3" fill="none" stroke="#c5d4f2" stroke-width=".8"/>
      <rect class="window" style="--d:${.4 + i * .1}s" x="${mid - 1.5}" y="${y + 5}" width="3" height="2"/>`;
    }).join("");

// Four reindeer silhouettes
document.querySelector(".deer").innerHTML = [22, 28.5, 35, 41.5].map((x, i) =>
    `<g transform="translate(${x} ${5.5 - i * .5})" fill="#140d0a" stroke="#140d0a" stroke-width=".6">
     <ellipse cx="2" cy="3" rx="2.2" ry="1.2" stroke="none"/>
     <path d="M1 3.5L-.5 6.5M2 4v2.5M3 3.5L5 5.5M3.3 2.6L4.6 .8l1.2 .4" fill="none"/>
     <path d="M4.3 .8L3.6-1.2M4.3 .8l1-2" fill="none" stroke="#c9a24e" stroke-width=".35"/>
   </g>`).join("");

// Helper to scatter small elements
function scatter(selector, count, style) {
    const box = document.querySelector(selector);
    for (let i = 0; i < count; i++) {
        const el = document.createElement("i");
        el.style.cssText = style(i);
        box.appendChild(el);
    }
}

scatter(".snow", 45, () => {
    const size = .4 + Math.random() * .8;
    return `left:${Math.random() * 100}%; width:${size}em; height:${size}em;
    animation-duration:${4 + Math.random() * 5}s; animation-delay:-${Math.random() * 9}s`;
});

scatter(".trail", 30, i => {
    const size = .5 + Math.random() * 1.3;
    return `left:${4 - i * 1.6}em; top:${10 + Math.random() * 4}em; width:${size}em; height:${size}em;
    opacity:${1 - i / 32}; animation-delay:${Math.random()}s`;
});
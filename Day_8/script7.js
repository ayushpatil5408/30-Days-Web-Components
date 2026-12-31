const toggle = document.querySelector(".toggle");
let timer;

// Snowflake: one arm repeated six times around the knob centre
const arm = "M0 0V-40M0-24L-10-34M0-24L10-34";
document.querySelector("#flake").innerHTML = [0, 60, 120, 180, 240, 300]
    .map(a => `<path d="${arm}" transform="translate(146 121) rotate(${a})"/>`).join("");

toggle.addEventListener("click", () => {
    const on = toggle.getAttribute("aria-checked") !== "true";
    toggle.setAttribute("aria-checked", on);
    document.body.classList.toggle("merry-on", on);

    // pale "between colours" look while the knob is moving
    clearTimeout(timer);
    document.body.classList.add("switching");
    timer = setTimeout(() => document.body.classList.remove("switching"), 550);

    // restart the flicker
    toggle.classList.remove("flicker");
    void toggle.offsetWidth;
    toggle.classList.add("flicker");

    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) sparks();
});

// sparks that drop from the top of the sign
function sparks() {
    const box = toggle.getBoundingClientRect();
    for (let i = 0; i < 22; i++) {
        const s = document.createElement("i");
        s.className = "spark";
        s.style.left = `${box.left + box.width / 2 + (Math.random() - .5) * 60}px`;
        s.style.top = `${box.top - 20}px`;
        document.body.appendChild(s);

        const x = (Math.random() - .5) * 160;
        s.animate([
            { transform: "translate(0, 0)", opacity: 1 },
            { transform: `translate(${x * .5}px, -${20 + Math.random() * 50}px)`, opacity: 1, offset: .3 },
            { transform: `translate(${x}px, ${60 + Math.random() * 90}px)`, opacity: 0 }
        ], { duration: 600 + Math.random() * 600, easing: "ease-in" })
            .onfinish = () => s.remove();
    }
}
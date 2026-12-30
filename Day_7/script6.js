const toggle = document.querySelector(".toggle");
let timers = [];

const setFace = face => document.body.dataset.face = face;

// Run a list of [delay in ms, action] steps
function play(steps) {
    timers.forEach(clearTimeout);          // cancel a half-finished sequence
    timers = steps.map(([delay, action]) => setTimeout(action, delay));
}

toggle.addEventListener("click", () => {
    // data-goal remembers where we are heading, so clicks mid-animation work
    const wake = toggle.dataset.goal !== "awake";
    toggle.dataset.goal = wake ? "awake" : "asleep";
    const move = () => toggle.setAttribute("aria-checked", wake);

    play(wake ? [
        [0, () => setFace("peek")],                  // opens one eye
        [500, () => { setFace("yawn"); move(); }],     // yawns while sliding
        [1400, () => setFace("happy")]                  // fully awake
    ] : [
        [0, () => setFace("grumpy")],                // not impressed
        [500, move],
        [1300, () => setFace("sleep")]                  // back to bed
    ]);
});
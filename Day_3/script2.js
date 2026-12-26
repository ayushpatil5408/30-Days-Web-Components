const $ = id => document.getElementById(id);
const vault = $('vault'), input = $('otp'), title = $('title'), statusText = $('status'), button = $('action');
const cells = [...$('cells').children];
const SVG = 'http://www.w3.org/2000/svg';
let tries = 3, seconds = 30, timer;

function add(parent, tag, attrs) {
    const el = document.createElementNS(SVG, tag);
    for (const key in attrs) el.setAttribute(key, attrs[key]);
    return parent.appendChild(el);
}

// Three meshing gears, six progress lamps, rising bubbles
[[-22, 14, 34], [30, -18, 24], [30, 34, 18]].forEach(([x, y, r], i) => {
    const spot = add($('gears'), 'g', { transform: `translate(${x} ${y})` });
    const gear = add(spot, 'g', { class: 'gear' });
    gear.style.setProperty('--dir', i ? -1 : 1);
    add(gear, 'circle', { r, class: 'teeth', 'stroke-dasharray': `${Math.PI * r / 10} ${Math.PI * r / 10}` });
    add(gear, 'circle', { r: r - 4, class: 'body' });
    add(gear, 'path', { d: `M${-r + 8} 0H${r - 8}M0 ${-r + 8}V${r - 8}`, class: 'spoke' });
});
const pips = [];
for (let i = 0; i < 6; i++) {
    const a = (i * 60 - 90) * Math.PI / 180;
    pips.push(add($('pips'), 'circle', { class: 'pip', cx: Math.cos(a) * 93, cy: Math.sin(a) * 93, r: 5 }));
}
for (let i = 0; i < 18; i++) {
    const b = $('bubbles').appendChild(document.createElement('b'));
    b.style.cssText = `left:${Math.random() * 100}%; width:${6 + Math.random() * 12}px; animation-delay:${-Math.random() * 2}s`;
}

function draw() {
    const value = input.value;
    vault.style.setProperty('--turn', value.length * 50 + 'deg');
    cells.forEach((cell, i) => {
        cell.textContent = value[i] || '';
        cell.classList.toggle('filled', i < value.length);
        cell.classList.toggle('active', i === Math.min(value.length, 5));
        pips[i].classList.toggle('on', i < value.length);
    });
}

// Demo only: a real app must check the code on your server
const verify = code => new Promise(done => setTimeout(() => done(code === '314159'), 1400));

function setState(state, heading, message) {
    vault.dataset.state = state;
    title.textContent = heading;
    statusText.textContent = message;
}

async function submit() {
    input.disabled = true;
    setState('checking', 'Checking', 'Equalizing pressure…');
    if (await verify(input.value)) {
        clearInterval(timer);
        setState('open', 'Airlock open', 'Your code matched.');
        button.textContent = 'Lock again';
        button.disabled = false;
        return;
    }
    tries--;
    if (tries === 0) {
        clearInterval(timer);
        setState('denied', 'Airlock sealed', 'No tries left. Start over to try again.');
        button.textContent = 'Start over';
        button.disabled = false;
        return;
    }
    setState('denied', 'Wrong code', `Try again. ${tries} ${tries === 1 ? 'try' : 'tries'} left.`);
    setTimeout(() => {
        vault.dataset.state = 'idle';
        input.value = '';
        input.disabled = false;
        draw();
        input.focus();
    }, 900);
}

function countdown() {
    clearInterval(timer);
    seconds = 30;
    const tick = () => {
        button.disabled = seconds > 0;
        button.textContent = seconds > 0 ? `Resend code in ${seconds}s` : 'Resend code';
        if (seconds-- <= 0) clearInterval(timer);
    };
    tick();
    timer = setInterval(tick, 1000);
}

input.addEventListener('input', () => {
    input.value = input.value.replace(/\D/g, '').slice(0, 6);
    draw();
    if (input.value.length === 6) submit();
});

// Strip spaces from pasted codes before maxlength cuts them
input.addEventListener('paste', e => {
    e.preventDefault();
    input.value = e.clipboardData.getData('text').replace(/\D/g, '');
    input.dispatchEvent(new Event('input'));
});

button.addEventListener('click', () => {
    if (vault.dataset.state === 'open' || tries === 0) return location.reload();
    statusText.textContent = 'A new code was sent (demo: 314159).';
    countdown();
});

draw();
countdown();
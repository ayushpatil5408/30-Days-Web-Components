class CodeSakura extends HTMLElement {
    connectedCallback() {
        cancelAnimationFrame(this.raf);
        this.innerHTML = `
<div class="bar"><i></i><i></i><i></i><b>Code_Sakura</b><small>drag to rotate</small></div>
<canvas width="684" height="584" role="img" aria-label="Growing sakura tree"></canvas>
<progress max="15" value="0"></progress>
<nav>${['Skeleton', 'Wood', 'Blossoms', 'Petals'].map(n => `<button data-stage>${n}</button>`).join('')}
<button data-play>Pause</button><button data-replay>Replay</button></nav>`;
        const c = this.querySelector('canvas'), g = c.getContext('2d'); g.translate(-18, -100);
        let seed = 7; const rnd = (a = 1, b = 0) => { seed = seed * 16807 % 2147483647; return b + (seed / 2147483647) * (a - b) };
        const clamp = v => Math.max(0, Math.min(1, v));

        // ---------- build tree once ----------
        const branches = [], blossoms = [];
        function grow(p, d, len, depth, w) {
            const e = [p[0] + d[0] * len, p[1] + d[1] * len, p[2] + d[2] * len];
            branches.push({ p, e, depth, w });
            if (depth > 3) for (let i = 0; i < (depth > 5 ? 22 : 6); i++)
                blossoms.push([e[0] + rnd(16, -16), e[1] + rnd(11, -11), e[2] + rnd(16, -16), Math.floor(rnd(4)), rnd()]);
            if (depth >= 7) return;
            const n = depth < 1 ? 3 : (rnd() < .45 ? 3 : 2), turn = rnd(6.28);
            for (let i = 0; i < n; i++) {
                const a = turn + i * 6.28 / n;
                let v = [d[0] + Math.cos(a) * .95, d[1] * .7 + rnd(.35, -.1), d[2] + Math.sin(a) * .95];
                const m = Math.hypot(...v); v = v.map(x => x / m);
                grow(e, v, len * rnd(.86, .72), depth + 1, w * .62);
            }
        }
        grow([0, 0, 0], [-.12, 1, 0], 90, 0, 30);
        const rocks = Array.from({ length: 22 }, () => [rnd(75, -75), rnd(8), rnd(75, -75), rnd(13, 6)]);
        const petals = Array.from({ length: 900 }, () => [rnd(200, -200), rnd(260), rnd(200, -200), rnd(1), rnd(45, 20)]);
        const ring = Array.from({ length: 500 }, () => { const a = rnd(6.28), r = rnd(100, 30); return [Math.cos(a) * r, rnd(14), Math.sin(a) * r] });
        function dot(color) {
            const s = document.createElement('canvas'); s.width = s.height = 32; const x = s.getContext('2d');
            const gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, color); gr.addColorStop(.45, color + 'cc'); gr.addColorStop(1, color + '00');
            x.fillStyle = gr; x.fillRect(0, 0, 32, 32); return s
        }
        const pinks = ['#ff6fa8', '#ff9cc4', '#ffc4dc', '#fff0f5'].map(dot), green = dot('#7dffab');

        // ---------- 3D scene ----------
        const box = (x, y, w, h, fill) => { g.fillStyle = fill; g.fillRect(x, y, w, h) };
        function scene(t, now, yaw) {
            g.save(); g.beginPath(); g.rect(18, 100, 684, 584); g.clip();
            box(18, 100, 684, 584, '#000');
            const rot = now * .09 - .5 + yaw, zoom = .9 + t * .022;
            const P = ([x, y, z]) => {
                const X = x * Math.cos(rot) - z * Math.sin(rot), Z = x * Math.sin(rot) + z * Math.cos(rot), s = zoom * 700 / (700 + Z);
                return [360 + X * s, 590 - y * s * 1.12 + Z * .22 * s, s]
            };
            const wood = clamp((t - 5) / 2), bloom = clamp((t - 8) / 3.5), fall = clamp((t - 10.5) / 1.5), ghost = 1 - wood;
            if (wood) { g.globalAlpha = wood; g.fillStyle = '#1b1210'; g.beginPath(); g.ellipse(360, 700, 520, 150, 0, 0, 7); g.fill() }
            if (ghost) {
                g.globalCompositeOperation = 'lighter'; g.globalAlpha = ghost * .5;
                for (const q of ring) { const [x, y, s] = P(q); g.drawImage(green, x - 5 * s, y - 5 * s, 10 * s, 10 * s) }
                g.globalAlpha = ghost; g.strokeStyle = '#8dffb5'; g.lineWidth = 2; g.beginPath();
                const [x, y, s] = P([0, 0, 0]); g.ellipse(x, y, 115 * s, 26 * s, 0, 0, 7); g.stroke();
            }
            g.lineCap = 'round';
            const growth = clamp((t - .5) / 3.5) * 8;
            for (const b of branches) {
                const k = clamp(growth - b.depth); if (!k) continue;
                const a = P(b.p), e = P(b.p.map((v, i) => v + (b.e[i] - v) * k));
                const line = (color, w, al) => { g.globalAlpha = al; g.strokeStyle = color; g.lineWidth = w; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(e[0], e[1]); g.stroke() };
                g.globalCompositeOperation = 'source-over';
                if (wood) line(b.depth > 4 ? '#8a675c' : '#3b2a22', Math.max(.7, b.w * a[2]), wood);
                if (ghost) { g.globalCompositeOperation = 'lighter'; line('#6dffa0', Math.max(.6, b.w * a[2]), ghost * .18); line('#c8ffda', .8, ghost * .6) }
            }
            g.globalCompositeOperation = 'source-over';
            if (wood) {
                g.globalAlpha = wood; for (const r of rocks) {
                    const [x, y, s] = P(r); g.fillStyle = '#5a4a52'; g.beginPath();
                    for (let i = 0; i < 6; i++)g.lineTo(x + Math.cos(i) * r[3] * s, y + Math.sin(i) * r[3] * s * .75); g.fill()
                }
            }
            if (bloom) {
                for (const q of blossoms) {
                    const k = clamp(bloom * 1.6 - q[4] * .6); if (!k) continue; const [x, y, s] = P(q), r = 9 * s * k;
                    g.globalAlpha = .85; g.drawImage(pinks[q[3]], x - r / 2, y - r / 2, r, r)
                }
                g.globalCompositeOperation = 'lighter'; g.globalAlpha = .08 * clamp((t - 12) / 2);
                for (let i = 0; i < blossoms.length; i += 25) { const [x, y, s] = P(blossoms[i]); g.drawImage(pinks[1], x - 30 * s, y - 30 * s, 60 * s, 60 * s) }
                g.globalCompositeOperation = 'source-over';
            }
            if (fall) for (const p of petals) {
                const y = ((p[1] - now * p[4]) % 260 + 260) % 260, [x, Y, s] = P([p[0] + Math.sin(now * 2 + p[3] * 9) * 14 + (t > 14 ? (t - 14) * 40 * p[3] : 0), y, p[2]]);
                g.globalAlpha = fall * .9; g.fillStyle = p[3] > .5 ? '#ffd3e4' : '#ff9cc4'; g.beginPath(); g.ellipse(x, Y, 3.6 * s, 2 * s, now * 3 + p[3] * 9, 0, 7); g.fill()
            }
            g.restore();
        }

        // ---------- controls ----------
        const stages = [...this.querySelectorAll('[data-stage]')], play = this.querySelector('[data-play]'), bar = this.querySelector('progress');
        const starts = [0, 5, 8, 10.5], ends = [5, 8, 10.5, 15];
        let t = 0, now = 0, last = null, yaw = 0, paused = false, dragX = null;
        const setPaused = v => { paused = v; play.textContent = v ? 'Play' : 'Pause' };
        stages.forEach((btn, i) => btn.onclick = () => { t = starts[i]; setPaused(false) });
        play.onclick = () => setPaused(!paused);
        this.querySelector('[data-replay]').onclick = () => { t = 0; yaw = 0; setPaused(false) };
        c.onpointerdown = e => { dragX = e.clientX; c.setPointerCapture(e.pointerId) };
        c.onpointermove = e => { if (dragX === null) return; yaw -= (e.clientX - dragX) * .01; dragX = e.clientX };
        c.onpointerup = c.onpointercancel = () => dragX = null;
        const loop = ms => {
            const dt = last === null ? 0 : Math.min(.05, (ms - last) / 1000); last = ms;
            if (!paused) { t = Math.min(15, t + dt); now += dt }
            scene(t, now, yaw); bar.value = t;
            const cur = ends.findIndex(v => t < v);
            stages.forEach((btn, i) => btn.setAttribute('aria-pressed', i === (cur < 0 ? 3 : cur)));
            this.raf = requestAnimationFrame(loop)
        };
        this.raf = requestAnimationFrame(loop);
    }
    disconnectedCallback() { cancelAnimationFrame(this.raf) }
}
customElements.define('code-sakura', CodeSakura);
'use client';
import { useEffect, useRef, useState } from 'react';
import { DOLPHINS } from '@/lib/data';
import { ask, calm } from '@/lib/bus';

// Centre line of the cut-out, so the body can be bent along any curve.
const CX = [0, 100, 250, 400, 600, 840], CY = [300, 297, 250, 175, 165, 195];
const mid = (x) => { let i = 0; while (i < 4 && x > CX[i + 1]) i++; return CY[i] + ((CY[i + 1] - CY[i]) * (x - CX[i])) / (CX[i + 1] - CX[i]); };
function smoothPath(pts) {
  for (let k = 0; k < 6; k++) pts = pts.map((p, i) => (i && i < pts.length - 1 ? [(pts[i - 1][0] + p[0] * 2 + pts[i + 1][0]) / 4, (pts[i - 1][1] + p[1] * 2 + pts[i + 1][1]) / 4] : p));
  const out = [pts[0]]; let last = pts[0];
  for (let i = 1; i < pts.length; i++) {
    const [x, y] = pts[i]; let d = Math.hypot(x - last[0], y - last[1]);
    while (d >= 4) { last = [last[0] + ((x - last[0]) * 4) / d, last[1] + ((y - last[1]) * 4) / d]; out.push(last); d = Math.hypot(x - last[0], y - last[1]); }
  }
  return out;
}
const arc = (x0, x1, y, h) => Array.from({ length: 60 }, (_, i) => { const t = i / 59; return [x0 + (x1 - x0) * t, y - Math.sin(t * Math.PI) * h]; });

export default function Dolphins() {
  const sec = useRef(null), cv = useRef(null), api = useRef({}), frame = useRef(null), idx = useRef(0);
  const [cur, setCur] = useState(0); const [prev, setPrev] = useState(0); const [at, setAt] = useState('30% 60%');
  useEffect(() => {
    const s = sec.current, c = cv.current, g = c.getContext('2d');
    let W, H, raf = 0, vis = false, last = 0, hint = true, demo = false, line = null, pts = null, timer;
    const fish = [], drops = [];
    const im = new Image(); im.src = '/img/dolphin.webp';
    const small = () => innerWidth < 900;
    const size = () => { const d = Math.min(devicePixelRatio || 1, small() ? 1.5 : 1.75); W = s.clientWidth; H = s.clientHeight; c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); draw(); };
    const splash = (x, y, n, pw) => { for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.7, v = (90 + Math.random() * 330) * pw; drops.push({ x: x + (Math.random() - 0.5) * 40, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 1 + Math.random() * 3.6, t: 0, y0: y + 14 }); } };
    const body = (f) => {
      const L = f.L, N = 120, sw = 840 / N, k = L / 840, dir = f.p[f.p.length - 1][0] >= f.p[0][0] ? 1 : -1;
      for (let i = 0; i < N; i++) {
        const j = (f.s - L * (1 - (i + 0.5) / N)) / 4; if (j < 1 || j > f.p.length - 2) continue;
        const n = Math.floor(j), m = f.p.length - 1, a = f.p[Math.max(0, n - 9)], b = f.p[Math.min(m, n + 9)], o = f.p[n], q = f.p[n + 1], fr = j % 1;
        g.save(); g.translate(o[0] + (q[0] - o[0]) * fr, o[1] + (q[1] - o[1]) * fr); g.rotate(Math.atan2(b[1] - a[1], b[0] - a[0])); if (dir < 0) g.scale(1, -1);
        g.drawImage(im, i * sw, 0, sw, 372, (-sw * k) / 2 - 1.1, -mid((i + 0.5) * sw) * k, sw * k + 2.2, 372 * k); g.restore();
      }
    };
    const draw = () => {
      g.clearRect(0, 0, W, H);
      if (line || (hint && !fish.length)) {
        const p = line || (small() ? arc(W * 0.1, W * 0.9, H - 30, 80) : arc(W * 0.44, W * 0.68, H * 0.93, H * 0.14));
        g.beginPath(); p.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 4; g.lineCap = 'round'; g.setLineDash(line ? [] : [2, 13]); g.stroke(); g.setLineDash([]);
      }
      fish.forEach((f) => f.wait <= 0 && body(f));
      drops.forEach((d) => { g.globalAlpha = Math.max(0, 1 - d.t * 1.1); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(d.x, d.y, d.r, d.r * 1.35, 0, 0, 7); g.fill(); }); g.globalAlpha = 1;
    };
    const land = (e) => {
      const r = frame.current.getBoundingClientRect(), b = s.getBoundingClientRect(), pc = (v) => Math.max(0, Math.min(100, v * 100)).toFixed(0);
      setAt(`${pc((e[0] - r.left + b.left) / r.width)}% ${pc((e[1] - r.top + b.top) / r.height)}%`); setPrev(idx.current); idx.current = (idx.current + 1) % DOLPHINS.length; setCur(idx.current);
    };
    const tick = (t) => {
      const dt = Math.min(0.034, (t - last) / 1000 || 0.016); last = t;
      for (let i = fish.length - 1; i >= 0; i--) {
        const f = fish[i]; if (f.wait > 0) { f.wait -= dt; continue; }
        if (!f.a) { f.a = 1; splash(...f.p[0], 34, 0.8); }
        f.s += f.v * dt; const len = f.p.length * 4;
        if (!f.b && f.s > len) { f.b = 1; const e = f.p[f.p.length - 1]; splash(e[0], e[1], 70, 1); if (f.lead) land(e); }
        if (f.s > len + f.L) fish.splice(i, 1);
      }
      for (let i = drops.length - 1; i >= 0; i--) { const d = drops[i]; d.t += dt; d.vy += 760 * dt; d.x += d.vx * dt; d.y += d.vy * dt; if (d.t > 0.95 || d.y > d.y0 + 12) drops.splice(i, 1); }
      draw(); raf = fish.length || drops.length || line ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    const leap = (raw) => {
      hint = false; if (calm() || !im.complete) { land([W, H * 0.6]); draw(); return; }
      const p = smoothPath(raw), high = Math.max(p[0][1], p[p.length - 1][1]) - Math.min(...p.map((q) => q[1]));
      const L = Math.max(200, Math.min(W * 0.25, p.length * 2.9)), pod = high > H * 0.34 ? 3 : high > H * 0.22 ? 2 : 1;
      for (let i = 0; i < pod; i++) fish.push({ p: p.map(([x, y]) => [x - i * 46, y + i * 30]), s: 0, L: L * (1 - i * 0.14), v: Math.max(430, (p.length * 4 + L) / 1.5), wait: i * 0.24, lead: !i });
      wake();
    };
    api.current.call = () => { if (fish.length) return; leap(small() ? arc(W * 0.04, W * 0.9, H - 24, 130 + Math.random() * 60) : arc(W * (0.36 + Math.random() * 0.06), W * 0.74, H * 0.93, H * (0.22 + Math.random() * 0.18))); };
    const pos = (e) => { const r = s.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const down = (e) => { if (e.target.closest('a,button') || fish.length || (e.pointerType === 'mouse' && e.button)) return; pts = [pos(e)]; };
    const move = (e) => { if (!pts) return; const q = pos(e), l = pts[pts.length - 1]; if (Math.hypot(q[0] - l[0], q[1] - l[1]) < 6) return; pts.push(q); line = pts; hint = false; wake(); };
    const up = () => {
      if (!pts) return; const p = pts; pts = line = null; const a = p[0], b = p[p.length - 1];
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 110) leap(arc(a[0] - W * 0.14, a[0] + W * 0.14, Math.min(H * 0.94, Math.max(a[1] + 30, H * 0.66)), H * 0.24)); else leap(p);
    };
    const cancel = () => { pts = line = null; };
    s.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', cancel);
    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      if (vis && e.intersectionRatio > 0.55 && !demo && !calm()) { demo = true; timer = setTimeout(() => vis && hint && api.current.call(), 700); }
      if (!vis) { cancelAnimationFrame(raf); raf = 0; fish.length = drops.length = 0; }
    }, { threshold: [0, 0.6] }); io.observe(s);
    const ro = new ResizeObserver(size); ro.observe(s); size();
    return () => { clearTimeout(timer); cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); s.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', cancel); };
  }, []);
  return (
    <section id="dolphins" className="dol" ref={sec}>
      <img className="dol-sea" src="/img/sea.webp" alt="" loading="lazy" draggable="false" />
      <div className="dol-in">
        <div className="dol-copy">
          <h2 data-chars>Draw a curve, call a dolphin</h2>
          <p data-words>Wild dolphins swim in the calm sea off Lovina, and the hotel can arrange your boat tour. You head out in a traditional outrigger, with the hills of north Bali behind you. One guest called the hotel a perfect place to watch the sunrise and the dolphins.</p>
          <div className="row"><button className="btn" onClick={() => api.current.call()}>Call a dolphin</button><button className="btn line" onClick={() => ask({ topic: 'Dolphin tour' })}>Ask about the tour</button></div>
        </div>
        <div className="dol-photo" ref={frame}>
          <img src={`/img/${DOLPHINS[prev][0]}.webp`} alt="" draggable="false" />
          <img key={cur} className="open" style={{ '--at': at }} src={`/img/${DOLPHINS[cur][0]}.webp`} alt={DOLPHINS[cur][1]} draggable="false" />
        </div>
      </div>
      <canvas ref={cv} aria-hidden="true" />
    </section>
  );
}

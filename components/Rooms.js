'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ROOMS, FACILITIES, FLOWER, RAYS, LETTER } from '@/lib/data';
import { ask, calm, rest } from '@/lib/bus';
import Dialog from './Dialog';

export default function Rooms() {
  const sec = useRef(null), cv = useRef(null), top = useRef(null), bar = useRef(null);
  const st = useRef({ r: 0, p: 0, busy: false, next: null, trig: null });
  const [view, setView] = useState([0, 0]); const [old, setOld] = useState([0, 0]); const [dlg, setDlg] = useState(false);

  const show = (r, p = 0) => {
    const s = st.current; if (s.busy) { s.next = [r, p]; return; } if (s.r === r && s.p === p) return;
    s.busy = true; const from = [s.r, s.p];
    const im = new Image(); im.src = `/img/${ROOMS[r].img[p][0]}.webp`;
    im.decode().catch(() => {}).then(() => { s.r = r; s.p = p; setOld(from); setView([r, p]); requestAnimationFrame(() => requestAnimationFrame(() => sweep(r < from[0] ? -1 : 1))); });
  };
  // The hotel's wine-red bed runner crosses the photo and leaves the next one behind it.
  const sweep = (dir) => {
    const s = st.current, t = top.current, c = cv.current; const done = () => { s.busy = false; if (s.next) { const n = s.next; s.next = null; show(...n); } };
    if (!t || !c) { done(); return; }
    if (calm()) { gsap.fromTo(t, { opacity: 0 }, { opacity: 1, duration: 0.4, onComplete: done }); return; }
    const d = Math.min(devicePixelRatio || 1, 1.5), W = c.clientWidth, H = c.clientHeight; c.width = W * d; c.height = H * d;
    const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0);
    const bw = W * 0.5, lean = H * 0.16, o = { x: 0 }, F = new Path2D(FLOWER), R = new Path2D(RAYS), L = new Path2D(LETTER), font = getComputedStyle(document.documentElement).getPropertyValue('--f-head');
    const draw = () => {
      const way = (W + bw + lean * 2) * o.x, cx = dir > 0 ? -bw / 2 - lean + way : W + bw / 2 + lean - way, N = 44, q = bw / N; g.clearRect(0, 0, W, H);
      for (let i = 0; i < N; i++) {
        const u = i / N, x = cx - bw / 2 + i * q, f = Math.sin(u * 17 + o.x * 9) * 0.5 + Math.sin(u * 7 - o.x * 6) * 0.5, k = 0.82 + f * 0.34, hi = Math.max(0, f) * 14, wob = Math.sin(u * 9 + o.x * 8) * 5;
        g.fillStyle = `rgb(${110 * k + hi},${20 * k + hi},${35 * k + hi})`; g.beginPath(); g.moveTo(x + lean / 2, -8 + wob); g.lineTo(x + q + 1 + lean / 2, -8 + wob); g.lineTo(x + q + 1 - lean / 2, H + 8 + wob); g.lineTo(x - lean / 2, H + 8 + wob); g.fill();
      }
      g.strokeStyle = g.fillStyle = '#F1DFC3'; g.save(); g.translate(cx, H * 0.44); g.transform(1, 0, -lean / H, 1, 0, 0); const z = (Math.min(bw, H) / 100) * 0.72; g.scale(z, z); g.translate(-50, -50);
      g.lineWidth = 1.3; g.setLineDash([2.6, 0.7]); g.stroke(F); g.setLineDash([]); g.lineWidth = 0.9; g.stroke(R); g.lineWidth = 2; g.stroke(L); g.restore();
      g.font = `${Math.round(bw * 0.085)}px ${font}`; g.textAlign = 'center'; if ('letterSpacing' in g) g.letterSpacing = '4px'; g.fillText('PURI SARON', cx - lean * 0.36, H * 0.86);
      const cut = (cx / W) * 100, l = (lean / 2 / W) * 100;
      t.style.clipPath = dir > 0 ? `polygon(-9% 0,${cut + l}% 0,${cut - l}% 100%,-9% 100%)` : `polygon(${cut + l}% 0,109% 0,109% 100%,${cut - l}% 100%)`;
    };
    draw();
    gsap.timeline({ onUpdate: draw, onComplete: () => { g.clearRect(0, 0, W, H); t.style.clipPath = 'none'; done(); } }).to(o, { x: 0.5, duration: 0.5, ease: 'power2.out' }).to(o, { x: 1, duration: 0.6, ease: 'power2.in' }, '+=0.08');
  };
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger); const mm = gsap.matchMedia(); let lastI = 0;
    mm.add('(min-width:900px) and (prefers-reduced-motion:no-preference)', () => {
      const t = ScrollTrigger.create({ trigger: sec.current, start: 'top 84px', end: 'bottom bottom', onUpdate: (s) => { bar.current.style.transform = `scaleX(${s.progress})`; const i = Math.min(3, Math.floor(s.progress * 4)); if (i !== lastI) { lastI = i; show(i); } } });
      st.current.trig = t; return () => { st.current.trig = null; };
    });
    return () => mm.revert();
  }, []);
  const pick = (i) => { const t = st.current.trig; show(i); if (t) { const y = t.start + (t.end - t.start) * ((i + 0.5) / 4); window.__lenis ? window.__lenis.scrollTo(y, { duration: 0.8 }) : window.scrollTo(0, y); } };
  const r = ROOMS[view[0]];
  return (
    <section id="rooms" className="rooms" ref={sec}>
      <div className="stage">
        <div className="rooms-photo" data-stitch>
          <img src={`/img/${ROOMS[old[0]].img[old[1]][0]}.webp`} alt="" />
          <img ref={top} key={view.join()} style={{ clipPath: view.join() === old.join() ? 'none' : 'inset(0 100% 0 0)' }} src={`/img/${r.img[view[1]][0]}.webp`} alt={r.img[view[1]][1]} />
          <canvas ref={cv} aria-hidden="true" />
        </div>
        <div className="rooms-copy">
          <h2 data-chars>Four ways to stay</h2>
          <div className="tabs" role="group" aria-label="Choose a room">{ROOMS.map((x, i) => <button key={i} aria-pressed={view[0] === i} onClick={() => pick(i)} {...rest(() => show(i))}>{x.name}</button>)}</div>
          <div className="rooms-bar" aria-hidden="true"><i ref={bar} /></div>
          <div className="swap">{ROOMS.map((x, i) => (
            <div key={i} className={i === view[0] ? 'on' : ''} aria-hidden={i !== view[0]}><p>{x.text}</p>
              <dl><div><dt>From</dt><dd>${x.price} a night</dd></div><div><dt>{i ? 'Sleeps' : 'Size'}</dt><dd>{x.size}</dd></div><div><dt>Beds</dt><dd>{x.beds}</dd></div><div><dt>In the hotel</dt><dd>{x.count} {i > 1 ? 'villas' : 'rooms'}</dd></div></dl></div>))}</div>
          <div className="thumbs">{r.img.map((m, i) => <button key={m[0]} aria-label={`Show photo: ${m[1]}`} aria-pressed={view[1] === i} onClick={() => show(view[0], i)} {...rest(() => show(view[0], i))}><img src={`/img/${m[0]}.webp`} alt="" loading="lazy" /></button>)}</div>
          <div className="row"><button className="btn" onClick={() => ask({ room: r.id })}>Book this {view[0] > 1 ? 'villa' : 'room'}</button><button className="btn line" onClick={() => setDlg(true)}>What’s in the room</button></div>
        </div>
      </div>
      <Dialog open={dlg} onClose={() => setDlg(false)} title="In every room"><ul className="ticks">{FACILITIES.map((f) => <li key={f}>{f}</li>)}</ul></Dialog>
    </section>
  );
}

'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PLACES } from '@/lib/data';
import { ask, calm, rest } from '@/lib/bus';

const X = (m) => 7 + (m / 30) * 80; // distance along the water is to scale by minutes
export default function Around() {
  const [cur, setCur] = useState(0); const sea = useRef(null), stone = useRef(null), api = useRef({});
  useEffect(() => {
    let d = null; const el = stone.current, a = api.current; const wide = () => innerWidth >= 900;
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const ring = (i) => gsap.fromTo(sea.current.querySelectorAll('.ring')[i], { scale: 0.2, opacity: 1 }, { scale: 1, opacity: 0, duration: 1.3, ease: 'power2.out' });
    a.skim = (to) => {
      if (a.tl?.isActive()) return; if (calm()) { setCur(to); return; }
      const tl = (a.tl = gsap.timeline()); tl.set(el, { x: 0, y: 0, rotation: 0, opacity: 1 });
      if (!wide()) { // phones: the stone hops down the list
        const stops = sea.current.querySelectorAll('.stop');
        for (let i = 0; i <= to; i++) tl.to(el, { y: stops[i].offsetTop + 30 - el.offsetTop, duration: 0.5, ease: 'sine.in' }).to(el, { keyframes: { x: [0, 34, 0] }, duration: 0.5, ease: 'none' }, '<').add(() => { ring(i); setCur(i); });
        tl.to(el, { opacity: 0, duration: 0.3 }, '+=.4').set(el, { x: 0, y: 0 }).to(el, { opacity: 1, duration: 0.4 }); return;
      }
      const W = sea.current.clientWidth; let from = 7;
      for (let i = 0; i <= to; i++) {
        const x = X(PLACES[i][0]), t = 0.34 + (x - from) / 90, h = 36 + (x - from) * 2.6;
        tl.to(el, { x: ((x - 7) / 100) * W, rotation: 200 * (i + 1), duration: t, ease: 'none' }).to(el, { y: -h, duration: t / 2, ease: 'sine.out' }, '<').to(el, { y: 0, duration: t / 2, ease: 'sine.in' }, `<${t / 2}`).add(() => { ring(i); setCur(i); }); from = x;
      }
      tl.to(el, { y: 22, opacity: 0, duration: 0.35, ease: 'power1.in' }).set(el, { x: 0, y: 0, rotation: 0 }, '+=.5').to(el, { opacity: 1, duration: 0.4 });
    };
    const down = (e) => { if (a.tl?.isActive()) return; d = { x: e.clientX, y: e.clientY, t: performance.now() }; el.setPointerCapture(e.pointerId); };
    const move = (e) => { if (d) gsap.set(el, { x: gsap.utils.clamp(-40, 120, e.clientX - d.x), y: gsap.utils.clamp(-60, 20, e.clientY - d.y) }); };
    const up = (e) => { if (!d) return; const v = Math.hypot(e.clientX - d.x, e.clientY - d.y) / Math.max(40, performance.now() - d.t); d = null; a.skim(v > 1.1 ? 3 : v > 0.6 ? 2 : v > 0.25 ? 1 : v > 0.05 ? 0 : 3); };
    const stop = () => { d = null; gsap.to(el, { x: 0, y: 0, duration: 0.3 }); };
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', stop);
    return () => { a.tl?.kill(); el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', stop); };
  }, []);
  return (
    <section id="around" className="around">
      <img className="around-bg" src="/img/sail.webp" alt="A sailing boat at sunset off Lovina" loading="lazy" />
      <div className="around-copy">
        <h2 data-chars>Skim a stone, see how far</h2>
        <div className="swap">{PLACES.map((p, i) => <p key={i} className={i === cur ? 'on' : ''} aria-hidden={i !== cur}>{p[2]}</p>)}</div>
        <p className="small">The hotel arranges tours, taxis and car rental. Ngurah Rai Airport is about 3 hours away by road.</p>
        <div className="row"><button className="btn light" onClick={() => api.current.skim(3)}>Throw the stone</button><button className="btn ghost" onClick={() => ask({ topic: 'Tour or transfer' })}>Arrange a trip</button></div>
      </div>
      <div className="skim" ref={sea}>
        <button className="pebble" ref={stone} aria-label="Throw the stone" onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && api.current.skim(3)} /><span className="start">Hotel</span>
        {PLACES.map((p, i) => <button key={i} className="stop" style={{ '--x': `${X(p[0])}%` }} aria-pressed={i === cur} onClick={() => api.current.skim(i)} {...rest(() => !api.current.tl?.isActive() && setCur(i))}><i className="ring" aria-hidden="true" /><b>{p[0]} min</b>{p[1].map((n) => <span key={n}>{n}</span>)}</button>)}
      </div>
    </section>
  );
}

'use client';
import { useEffect, useState } from 'react';
import { NAV } from '@/lib/data';
import { goTo } from '@/lib/bus';
export default function Header() {
  const [open, setOpen] = useState(false); const [solid, setSolid] = useState(false); const [hide, setHide] = useState(false); const [on, setOn] = useState('');
  useEffect(() => {
    let raf; const run = () => { raf = 0; setSolid(scrollY > innerHeight * 0.75);
      const b = document.getElementById('book'); setHide(b && b.getBoundingClientRect().top < 60);
      let cur = ''; for (const [id] of NAV) { const r = document.getElementById(id)?.getBoundingClientRect(); if (r && r.top < innerHeight * 0.4 && r.bottom > innerHeight * 0.4) cur = id; } setOn(cur); };
    const f = () => { raf ||= requestAnimationFrame(run); }; addEventListener('scroll', f, { passive: true }); run();
    const k = (e) => e.key === 'Escape' && setOpen(false); addEventListener('keydown', k);
    return () => { removeEventListener('scroll', f); removeEventListener('keydown', k); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => { open ? window.__lenis?.stop() : window.__lenis?.start(); }, [open]);
  const go = (e, id) => { e.preventDefault(); setOpen(false); window.__lenis?.start(); goTo(id); };
  return (<header className={`head ${solid || open ? 'solid' : ''} ${hide && !open ? 'hide' : ''}`}>
    <a href="#top" className="brand" onClick={(e) => go(e, 'top')}><img src="/img/logo.webp" alt="" width="52" height="52" /><span>Puri Saron Baruna Beach</span></a>
    <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    <nav id="nav" className={open ? 'open' : ''} aria-label="Main">
      {NAV.map(([id, t]) => <a key={id} href={`#${id}`} aria-current={on === id ? 'true' : undefined} onClick={(e) => go(e, id)}>{t}</a>)}
      <a href="#book" className="btn" onClick={(e) => go(e, 'book')}>Book a stay</a></nav>
  </header>);
}

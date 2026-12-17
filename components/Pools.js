'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { POOLS } from '@/lib/data';
import { calm, rest } from '@/lib/bus';

export default function Pools() {
  const [cur, setCur] = useState(0); const [prev, setPrev] = useState(0); const now = useRef(0), row = useRef(null);
  const step = (i) => {
    if (now.current === i) return; setPrev(now.current); now.current = i; setCur(i); if (calm()) return;
    const b = row.current.children[i];
    gsap.timeline().to(b.firstChild, { y: 12, scale: 0.96, duration: 0.16, ease: 'power2.out' }).to(b.firstChild, { y: 0, scale: 1, duration: 0.7, ease: 'elastic.out(1,.5)' });
    gsap.fromTo(b.lastChild, { scale: 0.85, opacity: 0.9 }, { scale: 1.35, opacity: 0, duration: 0.9, ease: 'power2.out' });
  };
  const key = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = (now.current + d + 5) % 5; step(n); row.current.children[n].focus({ preventScroll: true }); };
  return (
    <section id="pools" className="pools">
      <img className="pools-water" src="/img/water.webp" alt="" loading="lazy" />
      <div className="pools-top">
        <div className="pools-copy">
          <h2 data-chars>Three pools beside the sea</h2>
          <p data-words>One large pool for adults and two smaller ones for children, set in a wide tropical garden. Step across the stones to look around.</p>
          <div className="swap">{POOLS.map((p, i) => <p key={p[0]} className={`pool-line ${i === cur ? 'on' : ''}`} aria-hidden={i !== cur}>{p[2]}</p>)}</div>
          <blockquote>“There are three nice pools here. I would be happy to come again.” <cite>AmySri18, translated from Indonesian</cite></blockquote>
        </div>
        <div className="pools-photo" data-stone>
          <img src={`/img/${POOLS[prev][0]}.webp`} alt="" />
          <img key={cur} className="rise" style={{ '--x': `${10 + cur * 20}%` }} src={`/img/${POOLS[cur][0]}.webp`} alt={`${POOLS[cur][1]} at the hotel`} />
        </div>
      </div>
      <div className="stones" ref={row} role="group" aria-label="Look around the pools" onKeyDown={key}>
        {POOLS.map((p, i) => <button key={p[0]} aria-pressed={i === cur} onClick={() => step(i)} {...rest(() => step(i))}><span>{p[1]}</span><i aria-hidden="true" /></button>)}
      </div>
    </section>
  );
}

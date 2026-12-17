'use client';
import { useState } from 'react';
import { CARDS } from '@/lib/data';
import { ask } from '@/lib/bus';

export default function Eat() {
  const [on, setOn] = useState(-1);
  return (
    <section id="eat" className="eat"><div className="eat-in">
      <div className="eat-head"><h2 data-chars>Long dinners, slow massages</h2><p data-words>“The food is good, and the staff helped with everything I wanted.” Ahmad S, translated from Indonesian</p></div>
      <div className="cards">{CARDS.map((c, i) => (
        <article key={c.id} className={`card ${on === i ? 'on' : ''}`} onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(i)} onPointerLeave={(e) => e.pointerType === 'mouse' && setOn(-1)} onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOn(-1)}>
          <div className="flip">
            <button className="face front" tabIndex={on === i ? -1 : 0} aria-label={`${c.title}. Turn the card for details`} onClick={() => setOn(i)}><img src={`/img/${c.img}.webp`} alt={c.alt} loading="lazy" /><span><b>{c.title}</b>{c.front}</span></button>
            <div className="face back" inert={on !== i}><h3>{c.title}</h3><dl>{c.rows.map((r) => <div key={r[0]}><dt>{r[0]}</dt><dd>{r[1]}</dd></div>)}</dl><p>{c.note}</p><button className="btn light" onClick={() => ask({ topic: c.id })}>{c.cta}</button></div>
          </div>
        </article>))}</div>
    </div></section>
  );
}

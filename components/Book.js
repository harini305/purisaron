'use client';
import { useEffect, useState } from 'react';
import { EMAIL, NAV, ROOMS, TERMS } from '@/lib/data';
import { goTo } from '@/lib/bus';
import Dialog from './Dialog';

const TOPICS = ['A stay', 'Dolphin tour', 'Restaurant', 'Spa', 'Meeting or event', 'Tour or transfer'];
export default function Book() {
  const [f, setF] = useState({ topic: 'A stay', room: 'Not sure yet', from: '', to: '', guests: '2', name: '', email: '', note: '' });
  const [dlg, setDlg] = useState(false); const [msg, setMsg] = useState(''); const [today, setToday] = useState('');
  useEffect(() => {
    setToday(new Date().toLocaleDateString('en-CA'));
    const h = (e) => setF((s) => ({ ...s, ...(e.detail.room ? { topic: 'A stay' } : {}), ...e.detail }));
    addEventListener('ask', h); return () => removeEventListener('ask', h);
  }, []);
  const b = (n) => ({ name: n, id: `f-${n}`, value: f[n], onChange: (e) => setF({ ...f, [n]: e.target.value }) });
  const send = (e) => {
    e.preventDefault(); if (f.from && f.to && f.to <= f.from) { setMsg('Check-out needs to be after check-in.'); document.getElementById('f-to').focus(); return; }
    const t = `Topic: ${f.topic}\nRoom: ${f.room}\nCheck-in: ${f.from || 'Not set'}\nCheck-out: ${f.to || 'Not set'}\nGuests: ${f.guests}\nName: ${f.name}\nEmail: ${f.email}\n\n${f.note}`;
    setMsg('Your email app should open with this message, ready to send.'); window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`${f.topic}: ${f.name}`)}&body=${encodeURIComponent(t)}`;
  };
  return (
    <section id="book" className="book">
      <div className="book-in">
        <div className="book-copy">
          <h2 data-chars>Plan your stay</h2><p data-words>Send your dates and ask the hotel for the final price and availability.</p>
          <dl><div><dt>Phone</dt><dd><a href="tel:+6236241745">+62 362 41745</a></dd></div><div><dt>Email</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div><div><dt>Address</dt><dd>Desa Pemaron, Buleleng, Bali 81119</dd></div><div><dt>Open</dt><dd>Every day, 8.00 to 22.00</dd></div></dl>
          <iframe title="Map showing Puri Saron Baruna Beach Lovina" loading="lazy" src="https://maps.google.com/maps?q=-8.133634,115.056723&z=14&output=embed" />
        </div>
        <form onSubmit={send}>
          <label>I’m asking about<select {...b('topic')}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select></label>
          <label>Room<select {...b('room')}><option>Not sure yet</option>{ROOMS.map((r) => <option key={r.id}>{r.id}</option>)}</select></label>
          <label>Check-in<input type="date" min={today} {...b('from')} /></label><label>Check-out<input type="date" min={f.from || today} {...b('to')} /></label>
          <label>Name<input required autoComplete="name" {...b('name')} /></label><label>Email<input required type="email" autoComplete="email" {...b('email')} /></label>
          <label>Guests<input type="number" min="1" max="100" inputMode="numeric" {...b('guests')} /></label><label>Anything else?<input {...b('note')} /></label>
          <div className="row wide"><button className="btn light">Write the email</button><button type="button" className="btn ghost" onClick={() => setDlg(true)}>Rates and terms</button></div>
          <p className="wide msg" role="status">{msg}</p>
        </form>
      </div>
      <Dialog open={dlg} onClose={() => setDlg(false)} title="Rates and terms"><dl className="terms">{TERMS.map((t) => <div key={t[0]}><dt>{t[0]}</dt><dd>{t[1]}</dd></div>)}</dl><p>Prices come from the hotel’s published rates and can change. Ask the hotel to confirm the final price.</p></Dialog>
      <footer><a href="#top" onClick={(e) => { e.preventDefault(); goTo('top'); }}>Puri Saron Baruna Beach Lovina</a><nav aria-label="Footer">{NAV.map(([id, t]) => <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); goTo(id); }}>{t}</a>)}</nav></footer>
    </section>
  );
}

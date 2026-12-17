'use client';
import { useEffect, useRef } from 'react';
export default function Dialog({ open, onClose, title, children }) {
  const r = useRef(null);
  useEffect(() => { const d = r.current; if (open && !d.open) { d.showModal(); window.__lenis?.stop(); } if (!open && d.open) d.close(); }, [open]);
  return (
    <dialog ref={r} data-lenis-prevent aria-label={title} onClose={() => { window.__lenis?.start(); onClose(); }} onClick={(e) => e.target === r.current && r.current.close()}>
      <div className="dlg"><h3>{title}</h3>{children}<button type="button" className="btn" onClick={() => r.current.close()}>Close</button></div>
    </dialog>
  );
}

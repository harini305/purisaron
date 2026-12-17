// Small helpers shared by the sections.
export const ask = (detail) => { window.dispatchEvent(new CustomEvent('ask', { detail })); goTo('book'); };
export const goTo = (id) => {
  const el = document.getElementById(id); if (!el) return;
  const head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head')) || 84;
  const y = Math.round(el.getBoundingClientRect().top + window.scrollY - (id === 'book' && innerWidth >= 900 ? 0 : id === 'top' ? 0 : head));
  if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.3, force: true }); else window.scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
};
export const calm = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
// A mouse resting on an option selects it after a short pause.
export const rest = (fn) => { let t; return { onPointerMove: (e) => { if (e.pointerType !== 'mouse' || t) return; t = setTimeout(fn, 140); }, onPointerLeave: () => { clearTimeout(t); t = null; } }; };

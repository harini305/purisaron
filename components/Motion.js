'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

// Natural page scroll, softened by Lenis. Every section has its own scroll animation. No snapping.
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText); window.scrollTo(0, 0);
    const mm = gsap.matchMedia(); let dead = false;
    mm.add({ ok: '(prefers-reduced-motion:no-preference)', wide: '(min-width:900px) and (prefers-reduced-motion:no-preference)' }, (ctx) => {
      const { ok, wide } = ctx.conditions; if (!ok) return; const off = [];
      if (matchMedia('(pointer:fine)').matches) {
        const l = (window.__lenis = new Lenis({ lerp: 0.1, smoothWheel: true })); l.on('scroll', ScrollTrigger.update);
        const t = (s) => l.raf(s * 1000); gsap.ticker.add(t); gsap.ticker.lagSmoothing(0);
        off.push(() => { gsap.ticker.remove(t); l.destroy(); window.__lenis = null; });
      }
      const scrub = (trigger, start, end) => ({ trigger, start, end, scrub: 0.6, invalidateOnRefresh: true });

      // Hero: the photo draws back while the sea slides over it
      gsap.timeline({ scrollTrigger: scrub('.hero', 'top top', 'bottom top') }).to('.hero-media', { yPercent: 22, scale: 0.9, borderRadius: '0 0 45% 8%', ease: 'none', duration: 1 }, 0).to('.hero-copy', { y: -110, opacity: 0, ease: 'none', duration: 0.5 }, 0);
      // Dolphins: sea and photo sit at different depths
      gsap.fromTo('.dol-sea', { yPercent: -7, scale: 1.16 }, { yPercent: 4, scale: 1.1, ease: 'none', scrollTrigger: scrub('.dol', 'top bottom', 'bottom top') });
      gsap.fromTo('.dol-photo', { rotation: 9, xPercent: 24, scale: 0.8 }, { rotation: 0, xPercent: 0, scale: 1, ease: 'none', scrollTrigger: scrub('.dol', 'top 85%', 'top 12%') });
      // Rooms: the photo is stitched in, row by row
      gsap.fromTo('[data-stitch]', { '--w': '1.5px', '--p': '8%' }, { '--w': '17px', '--p': '135%', ease: 'none', scrollTrigger: scrub('.rooms', 'top 92%', 'top 14%') });
      // Pools: the photo grows out of a stepping stone, and the stones surface in turn
      gsap.fromTo('[data-stone]', { clipPath: 'ellipse(17% 13% at 50% 84%)' }, { clipPath: 'ellipse(76% 76% at 50% 50%)', ease: 'none', scrollTrigger: scrub('.pools', 'top 80%', 'top 12%') });
      gsap.fromTo('.pools-water', { yPercent: 14 }, { yPercent: -2, ease: 'none', scrollTrigger: scrub('.pools', 'top bottom', 'top 10%') });
      gsap.from('.stones button', { y: 90, rotation: (i) => (i % 2 ? 9 : -9), opacity: 0, stagger: 0.09, duration: 0.9, ease: 'back.out(1.5)', scrollTrigger: { trigger: '.stones', start: 'top 94%' } });
      // Eat: three cards fan out of one stack, then the table sinks under the sunset
      if (wide) {
        gsap.fromTo('.card', { xPercent: (i) => (1 - i) * 82, y: 130, rotation: (i) => (i - 1) * 11 }, { xPercent: 0, y: 0, rotation: 0, ease: 'none', stagger: 0.04, scrollTrigger: scrub('.eat', 'top 75%', 'top 13%') });
        gsap.to('.eat-in', { yPercent: 26, scale: 0.92, ease: 'none', scrollTrigger: scrub('.around', 'top bottom', 'top 84px') });
      } else gsap.utils.toArray('.card').forEach((c, i) => gsap.from(c, { x: i % 2 ? 70 : -70, rotation: i % 2 ? 5 : -5, ease: 'none', scrollTrigger: scrub(c, 'top 100%', 'top 65%') }));
      // Around: the sunset settles as you arrive, and the stops drop onto the water
      gsap.fromTo('.around-bg', { scale: 1.3, yPercent: -9 }, { scale: 1.04, yPercent: 0, ease: 'none', scrollTrigger: scrub('.around', 'top bottom', 'bottom bottom') });
      gsap.from('.stop', { y: -60, opacity: 0, stagger: 0.12, duration: 0.7, ease: 'bounce.out', clearProps: 'transform', scrollTrigger: { trigger: '.skim', start: 'top 88%' } });
      gsap.from('.book form', { y: 90, ease: 'none', scrollTrigger: scrub('.book', 'top 90%', 'top 25%') });

      document.fonts.ready.then(() => {
        if (dead) return;
        ctx.add(() => {
          const moves = [{ yPercent: 70, rotation: 14 }, { scale: 0.2 }, { yPercent: -60 }, { x: 34, rotation: -10 }, { yPercent: 90, scaleY: 0.3 }, { x: -24 }];
          gsap.utils.toArray('[data-chars]').forEach((h, n) => { const s = SplitText.create(h, { type: 'words,chars' }); gsap.from(s.chars, { ...moves[n % 6], opacity: 0, duration: 0.75, stagger: n % 2 ? { each: 0.02, from: 'center' } : 0.022, ease: 'back.out(1.6)', scrollTrigger: { trigger: h, start: 'top 86%' }, onComplete: () => s.revert() }); });
          gsap.utils.toArray('[data-words]').forEach((p) => { const s = SplitText.create(p, { type: 'words' }); gsap.from(s.words, { y: 18, opacity: 0, duration: 0.6, stagger: 0.014, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 88%' }, onComplete: () => s.revert() }); });
          ScrollTrigger.refresh();
        });
      });
      return () => off.forEach((f) => f());
    });
    const l = () => ScrollTrigger.refresh(); addEventListener('load', l);
    return () => { dead = true; removeEventListener('load', l); mm.revert(); };
  }, []);
  return null;
}

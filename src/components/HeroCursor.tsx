import { useRef, type RefObject } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';

/**
 * Cursor contextual do hero (só em mouse/trackpad).
 * Lê o texto de `data-cursor` do elemento sob o ponteiro — sem estado React por frame.
 */
export default function HeroCursor({ scope }: { scope: RefObject<HTMLElement | null> }) {
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      const el = dot.current;
      if (!root || !el || !window.matchMedia('(pointer: fine)').matches || prefersReducedMotion()) return;

      gsap.set(el, { autoAlpha: 0, scale: 0.3 });
      const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' });

      const onMove = (e: PointerEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
        const t = (e.target as Element).closest('[data-cursor]');
        const text = t ? t.getAttribute('data-cursor') ?? '' : 'Arraste';
        if (label.current && label.current.textContent !== text) {
          label.current.textContent = text;
          gsap.to(el, { scale: text ? 1 : 0.3, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
        }
      };
      const onEnter = (e: PointerEvent) => {
        gsap.set(el, { x: e.clientX, y: e.clientY });
        gsap.to(el, { autoAlpha: 1, scale: 1, duration: 0.35 });
      };
      const onLeave = () => gsap.to(el, { autoAlpha: 0, scale: 0.3, duration: 0.3 });

      root.addEventListener('pointermove', onMove);
      root.addEventListener('pointerenter', onEnter);
      root.addEventListener('pointerleave', onLeave);
      return () => {
        root.removeEventListener('pointermove', onMove);
        root.removeEventListener('pointerenter', onEnter);
        root.removeEventListener('pointerleave', onLeave);
      };
    },
    { scope },
  );

  return (
    <div
      ref={dot}
      aria-hidden
      className="pointer-events-none invisible fixed left-0 top-0 z-[55] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider whitespace-nowrap text-ink"
    >
      <span ref={label}>Arraste</span>
    </div>
  );
}
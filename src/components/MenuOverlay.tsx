import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap.ts';
import Logo from './Logo.tsx';

const items = [
  { href: '#top', label: 'Início' },
  { href: '#colecao', label: 'Coleção' },
  { href: '#detalhes', label: 'Detalhes' },
  { href: '#materiais', label: 'Materiais' },
  { href: '#cultura', label: 'Cultura' },
  { href: '#historia', label: 'História' },
  { href: '#loja', label: 'Loja' },
  { href: '#lojas', label: 'Lojas' },
];

export default function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  // timeline criada uma vez; abrir = play, fechar = reverse (nunca conflita)
  useGSAP(
    () => {
      const fast = prefersReducedMotion();
      gsap.set(root.current, { autoAlpha: 0 });
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: 'alto.out' } })
        .set(root.current, { autoAlpha: 1 })
        .fromTo(root.current, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: fast ? 0.01 : 0.9, ease: 'alto.move' })
        .from('[data-menu-link]', { yPercent: 110, duration: fast ? 0.01 : 0.9, stagger: 0.045 }, fast ? 0 : 0.35)
        .from('[data-menu-meta]', { autoAlpha: 0, y: 12, duration: 0.5, stagger: 0.05 }, fast ? 0 : 0.6);
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (!tl.current) return;
      if (open) tl.current.timeScale(1).play();
      else tl.current.timeScale(1.6).reverse();
    },
    { dependencies: [open] },
  );

  return (
    <div ref={root} aria-hidden={!open} className="invisible fixed inset-0 z-[60] flex flex-col bg-paper text-ink">
      <div className="flex items-center justify-between px-5 py-4 md:px-8 lg:px-[2.7%] lg:py-[1.6%]">
        <Logo inverted />
        <button onClick={onClose} data-menu-meta className="font-mono text-xs tracking-widest hover:opacity-60">
          FECHAR ✕
        </button>
      </div>
      <nav className="flex flex-1 flex-col justify-center px-5 md:px-8 lg:px-[2.7%]">
        {items.map((i, k) => (
          <a key={i.href} href={i.href} onClick={onClose} className="group flex items-baseline gap-4 overflow-hidden">
            <span data-menu-link className="flex items-baseline gap-4">
              <span className="font-mono text-[11px] text-ink/40">/{String(k + 1).padStart(2, '0')}</span>
              <span className="text-[clamp(2.2rem,7vh,6rem)] font-bold leading-[1.02] tracking-tighter transition-transform duration-500 group-hover:translate-x-3 group-hover:italic">
                {i.label}
              </span>
            </span>
          </a>
        ))}
      </nav>
      <div className="flex flex-wrap justify-between gap-4 px-5 pb-6 font-mono text-xs md:px-8 lg:px-[2.7%]">
        <span data-menu-meta>INSTAGRAM · TIKTOK · STRAVA</span>
        <span data-menu-meta>SAC 0800 000 0000</span>
      </div>
    </div>
  );
}
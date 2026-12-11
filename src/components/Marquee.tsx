import { useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion } from '../lib/gsap.ts';

const items = ['Frete grátis acima de R$ 499', 'Troca em até 30 dias', 'Feito para o asfalto', 'Nova coleção Inverno 26'];

/** Faixa infinita que acelera com a velocidade do scroll e inverte com a direção. */
export default function Marquee() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const loop = gsap.to(track.current, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(self.getVelocity()) / 400);
          gsap.to(loop, { timeScale: self.direction * boost, duration: 0.2, overwrite: true });
          gsap.to(loop, { timeScale: self.direction, duration: 1.2, delay: 0.2, ease: 'power2.out' });
        },
      });
    },
    { scope: root },
  );

  const row = [...items, ...items];
  return (
    <div ref={root} className="overflow-hidden border-y border-white/10 py-4">
      <div ref={track} className="flex w-max gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-widest text-white/70">
        {row.map((t, i) => (
          <span key={i} className="flex gap-10">
            <span>{t}</span>
            <span>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
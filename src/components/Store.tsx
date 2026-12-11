import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap.ts';
import { stores } from '../data.ts';
import { pad } from '../utils.ts';
import { Heading, Label } from './Ui.tsx';

export default function Stores() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>('[data-store]').forEach((li) => {
        gsap
          .timeline({ scrollTrigger: { trigger: li, start: 'top 90%', once: true } })
          .from(li.querySelector('[data-rule]'), { scaleX: 0, transformOrigin: 'left center', duration: 1.2, ease: 'alto.move' })
          .from(li.querySelectorAll('[data-line]'), { yPercent: 110, duration: 0.9, stagger: 0.06 }, 0.2);
      });
    },
    { scope: root },
  );

  return (
    <section id="lojas" ref={root} className="px-5 py-24 md:px-8 md:py-32 lg:px-[2.7%]">
      <Label>Lojas</Label>
      <Heading className="mt-3 text-[clamp(2.5rem,6vw,5.5rem)] font-semibold uppercase leading-[0.9] tracking-tight">Onde pisar</Heading>
      <ul className="mt-12">
        {stores.map((s, i) => (
          <li
            key={s.city}
            data-store
            className="group relative grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 py-6 md:grid-cols-[4rem_1fr_1fr_auto] md:items-center"
          >
            <span data-rule className="absolute inset-x-0 top-0 h-px bg-white/20" />
            <span className="overflow-hidden font-mono text-[11px] text-white/50">
              <span data-line className="block">/{pad(i + 1)}</span>
            </span>
            <span className="overflow-hidden">
              <h3 data-line className="text-2xl font-semibold uppercase tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">
                {s.city}
              </h3>
            </span>
            <span className="col-start-2 overflow-hidden md:col-start-auto">
              <p data-line className="text-sm text-white/70">{s.address}</p>
            </span>
            <span className="col-start-2 overflow-hidden md:col-start-auto">
              <p data-line className="font-mono text-[11px] uppercase text-white/50">{s.hours}</p>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
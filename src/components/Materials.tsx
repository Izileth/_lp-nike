import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap.ts';
import { materials } from '../data.ts';
import { pad } from '../utils.ts';
import { Heading, Label } from './Ui.tsx';

/**
 * 03 — Materiais.
 * Desktop: galeria horizontal guiada pelo scroll (pin) com parallax das fotos dentro dos cards.
 * Tablet/celular: rolagem horizontal nativa com snap — sem sequestrar o scroll.
 */
export default function Materials() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MQ.desktop} and ${MQ.motion}`, () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const scroll = gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>('[data-mat-img]').forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -10 },
            { xPercent: 10, ease: 'none', scrollTrigger: { trigger: img.parentElement, containerAnimation: scroll, start: 'left right', end: 'right left', scrub: true } },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="materiais" ref={root} className="overflow-hidden border-t border-white/10 py-24 lg:flex lg:h-[100svh] lg:items-center lg:py-0">
      <div
        ref={track}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:px-8 lg:snap-none lg:gap-6 lg:overflow-visible lg:px-[2.7%]"
      >
        <div className="flex w-[78vw] shrink-0 snap-start flex-col justify-end pb-2 md:w-[44vw] lg:w-[30vw]">
          <Label>03 — Materiais</Label>
          <Heading className="mt-3 text-[clamp(2.5rem,6vw,5.5rem)] font-semibold uppercase leading-[0.9] tracking-tight">Do que é feito</Heading>
          <p className="mt-5 max-w-xs text-sm text-white/70">72% dos materiais de cada par vêm de fontes recicladas ou renováveis.</p>
        </div>

        {materials.map((m, i) => (
          <article key={m.name} className="w-[78vw] shrink-0 snap-start md:w-[44vw] lg:w-[34vw]">
            <div className="aspect-[4/5] overflow-hidden bg-neutral-800 lg:aspect-auto lg:h-[62svh]">
              <img data-mat-img src={m.image} alt={m.name} loading="lazy" className="h-full w-[120%] max-w-none -translate-x-[8%] object-cover" />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <div className="overflow-hidden">
                <h3 className="text-2xl font-semibold uppercase tracking-tight md:text-3xl">
                  {m.name}
                </h3>
              </div>
              <span className="font-mono text-[11px] text-white/50">/{pad(i + 1)}</span>
            </div>
            <p className="mt-1 text-sm text-white/70">{m.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
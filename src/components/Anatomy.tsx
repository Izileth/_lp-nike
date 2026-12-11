import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap.ts';
import { anatomy } from '../data.ts';
import { pad } from '../utils.ts';
import { Heading, Label } from './Ui.tsx';

/**
 * 02 — Detalhes do produto.
 * Desktop: composição fixa (pin) — a câmera passeia pela foto e cada parte do tênis entra em foco.
 * Tablet/celular: sem pin, lista simples com revelações.
 */
export default function Anatomy() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MQ.desktop} and ${MQ.motion}`, () => {
        const parts = gsap.utils.toArray<HTMLElement>('[data-part]');
        gsap.set(parts.slice(1), { autoAlpha: 0, yPercent: 30 });

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: {
            trigger: pin.current,
            start: 'top top',
            end: `+=${parts.length * 90}%`,
            pin: true,
            scrub: 0.8,
            snap: { snapTo: 'labelsDirectional', duration: 0.6, ease: 'power2.inOut' },
            onUpdate: (self) => {
              const n = Math.min(parts.length, Math.floor(self.progress * parts.length) + 1);
              if (num.current && num.current.textContent !== pad(n)) num.current.textContent = pad(n);
            },
          },
        });

        tl.addLabel('p0').fromTo(img.current, { scale: 1.05 }, { scale: 1.25, transformOrigin: anatomy.parts[0].origin, duration: 1 }, 0);
        parts.forEach((part, i) => {
          if (i === 0) return;
          const at = i * 1.2;
          tl.to(parts[i - 1], { autoAlpha: 0, yPercent: -30, duration: 0.5 }, at - 0.5)
            .to(part, { autoAlpha: 1, yPercent: 0, duration: 0.6 }, at - 0.2)
            .to(img.current, { scale: 1.25 + i * 0.12, transformOrigin: anatomy.parts[i].origin, duration: 1.1 }, at - 0.5)
            .addLabel(`p${i}`, at + 0.4);
        });
        tl.fromTo(bar.current, { scaleX: 1 / parts.length }, { scaleX: 1, ease: 'none', duration: tl.duration() }, 0);
      });
    },
    { scope: root },
  );

  return (
    <section id="detalhes" ref={root} className="border-t border-white/10">
      <div ref={pin} className="grid min-h-[100svh] gap-10 px-5 py-24 md:px-8 lg:grid-cols-12 lg:items-center lg:gap-6 lg:px-[2.7%] lg:py-0">
        <div className="lg:col-span-4">
          <Label>02 — Detalhes do produto</Label>
          <Heading className="mt-3 text-[clamp(2.5rem,6vw,5.5rem)] font-semibold uppercase leading-[0.9] tracking-tight">{anatomy.model}</Heading>

          <div className="relative mt-10 lg:mt-16 lg:h-44">
            {anatomy.parts.map((p, i) => (
              <div key={p.title} data-part className="border-t border-white/20 py-5 lg:absolute lg:inset-x-0 lg:top-0 lg:border-0 lg:py-0">
                <p className="font-mono text-[11px] text-white/50">/{pad(i + 1)}</p>
                <h3 className="mt-1 text-2xl font-semibold uppercase tracking-tight md:text-3xl">{p.title}</h3>
                <p className="mt-2 max-w-sm text-sm text-white/70 md:text-base">{p.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 hidden items-center gap-3 font-mono text-[10px] lg:flex">
            <span ref={num}>01</span>
            <span className="block h-px w-24 bg-white/20">
              <span ref={bar} className="block h-full origin-left bg-white" />
            </span>
            <span>{pad(anatomy.parts.length)}</span>
          </div>
        </div>

        <div className="overflow-hidden bg-neutral-900 lg:col-span-7 lg:col-start-6 lg:h-[78svh]">
          <img ref={img} src={anatomy.image} alt={`Detalhes do tênis ${anatomy.model}`} loading="lazy" className="aspect-[4/5] h-full w-full object-cover md:aspect-[16/10] lg:aspect-auto" />
        </div>
      </div>
    </section>
  );
}
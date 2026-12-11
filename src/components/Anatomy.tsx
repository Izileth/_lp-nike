import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap.ts';
import { anatomy } from '../data.ts';
import { pad } from '../utils.ts';
import { Heading, Label } from './Ui.tsx';

/**
 * Converte um ponto focal em porcentagem (ex.: '65% 90%') em zoom + pan relativo ao centro,
 * mantendo transformOrigin fixo em '50% 50%' para evitar saltos e garantir cobertura total do container.
 */
function cameraPose(origin: string, scale: number) {
  const [ox = 50, oy = 50] = origin.split(/\s+/).map((v) => Math.min(100, Math.max(0, parseFloat(v) || 50)));
  const zoom = scale - 1;
  return {
    scale,
    xPercent: -zoom * (ox - 50),
    yPercent: -zoom * (oy - 50),
  };
}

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
        if (!parts.length || !img.current) return;

        const poses = anatomy.parts.map((p, i) => cameraPose(p.origin, 1.18 + i * 0.16));
        let lastStep = 1;

        gsap.set(parts[0], { autoAlpha: 1, yPercent: 0 });
        gsap.set(parts.slice(1), { autoAlpha: 0, yPercent: 24 });
        gsap.set(img.current, { transformOrigin: '50% 50%', force3D: true, ...poses[0] });

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: {
            trigger: pin.current,
            start: 'top top',
            end: `+=${Math.max(1, parts.length - 1) * 110}%`,
            pin: true,
            anticipatePin: 1,
            scrub: 0.6,
            snap: { snapTo: 'labelsDirectional', duration: 0.5, ease: 'power2.inOut' },
            onUpdate: (self) => {
              const step = Math.min(parts.length, Math.round(self.progress * (parts.length - 1)) + 1);
              if (step !== lastStep) {
                lastStep = step;
                if (num.current) num.current.textContent = pad(step);
              }
            },
          },
        });

        tl.addLabel('p0', 0);

        for (let i = 1; i < parts.length; i++) {
          const prev = i - 1;
          // Tweens da câmera sequenciais ([prev, i]) evitam conflito no mesmo elemento
          tl.to(img.current, { ...poses[i], duration: 1, ease: 'power1.inOut' }, prev)
            .to(parts[prev], { autoAlpha: 0, yPercent: -24, duration: 0.4 }, prev + 0.15)
            .to(parts[i], { autoAlpha: 1, yPercent: 0, duration: 0.45 }, prev + 0.45)
            .addLabel(`p${i}`, i);
        }

        if (bar.current && tl.duration() > 0) {
          tl.fromTo(bar.current, { scaleX: 1 / parts.length }, { scaleX: 1, ease: 'none', duration: tl.duration() }, 0);
        }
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
              <span ref={bar} className="block h-full origin-left bg-white will-change-transform" />
            </span>
            <span>{pad(anatomy.parts.length)}</span>
          </div>
        </div>

        <div className="overflow-hidden bg-neutral-900 lg:col-span-7 lg:col-start-6 lg:h-[78svh]">
          <img
            ref={img}
            src={anatomy.image}
            alt={`Detalhes do tênis ${anatomy.model}`}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] h-full w-full object-cover will-change-transform md:aspect-[16/10] lg:aspect-auto"
          />
        </div>
      </div>
    </section>
  );
}
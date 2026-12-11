import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap.ts';
import { culture } from '../data.ts';
import { Label, RevealImage } from './Ui.tsx';

/**
 * 04 — Cultura.
 * Duas linhas de tipografia gigante cortadas pela tela, deslizando em sentidos opostos,
 * com fotos em camadas que se movem em velocidades diferentes.
 */
export default function Culture() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ desktop: MQ.desktop, motion: MQ.motion }, (c) => {
        const { desktop, motion } = c.conditions as { desktop: boolean; motion: boolean };
        if (!motion) return;
        const st = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true };
        gsap.fromTo('[data-row="a"]', { xPercent: 0 }, { xPercent: -28, ease: 'none', scrollTrigger: st });
        gsap.fromTo('[data-row="b"]', { xPercent: -28 }, { xPercent: 0, ease: 'none', scrollTrigger: st });
        if (!desktop) return; // parallax em camadas só no desktop
        gsap.utils.toArray<HTMLElement>('[data-depth]').forEach((el) => {
          const d = Number(el.dataset.depth);
          gsap.fromTo(el, { yPercent: d * 0.6 }, { yPercent: -d, ease: 'none', scrollTrigger: st });
        });
      });
    },
    { scope: root },
  );

  const row = 'whitespace-nowrap text-[clamp(4rem,15vw,15rem)] font-semibold uppercase leading-[0.86] tracking-[-0.02em]';

  return (
    <section id="cultura" ref={root} className="relative overflow-hidden border-t border-white/10 py-24 md:py-36">
      <div className="px-5 md:px-8 lg:px-[2.7%]">
        <Label>04 — Cultura</Label>
      </div>

      <div className="relative mt-10">
        <p data-row="a" className={row}>
          Feito para o asfalto — Feito para o asfalto —
        </p>

        <div className="relative z-10 mx-5 my-6 grid grid-cols-12 gap-3 md:mx-8 md:my-0 md:h-[70svh] lg:mx-[2.7%]">
          <div data-depth="10" className="col-span-7 md:absolute md:left-[6%] md:top-[-12%] md:w-[34%]">
            <RevealImage src={culture.images[0]} alt="Tênis na rua" className="aspect-[3/4]" />
          </div>
          <div data-depth="30" className="col-span-5 mt-16 md:absolute md:left-[46%] md:top-[18%] md:mt-0 md:w-[22%]">
            <RevealImage src={culture.images[1]} alt="Detalhe do solado" className="aspect-[3/4]" from="right" />
          </div>
          <div data-depth="55" className="col-span-8 col-start-3 md:absolute md:right-[5%] md:top-[-4%] md:w-[24%]">
            <RevealImage src={culture.images[2]} alt="Tênis em movimento" className="aspect-square" from="left" />
          </div>
        </div>

        <p data-row="b" className={`${row} text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.55)]`}>
          Pista · Rua · Skate · Pista · Rua · Skate ·
        </p>
      </div>

      <p className="mx-5 mt-12 max-w-md text-sm text-white/70 md:mx-8 lg:mx-[2.7%] md:text-base">
        A gente testa tudo onde o tênis vai viver: calçada molhada, rampa de skate, treino às 5h da manhã.
      </p>
    </section>
  );
}
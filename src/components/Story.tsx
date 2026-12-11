import { useRef } from 'react';
import { useGSAP } from '../lib/gsap.ts';
import { countUp, scrubWords } from '../motion/scroll.ts';
import { Label } from './Ui.tsx';

const stats = [
  { value: '2014', label: 'Fundada em São Paulo', count: false },
  { value: '72%', label: 'Materiais reciclados por par', count: true },
  { value: '1.2M', label: 'Quilômetros testados', count: true },
];

/** 05 — História: o texto acende palavra por palavra e os números contam. */
export default function Story() {
  const root = useRef<HTMLElement>(null);
  const text = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      scrubWords(text.current!);
      root.current!.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
    },
    { scope: root },
  );

  return (
    <section id="historia" ref={root} className="border-t border-white/10 px-5 py-24 md:px-8 md:py-32 lg:px-[2.7%] lg:py-40">
      <Label>05 — História</Label>
      <h2 ref={text} className="mt-6 max-w-6xl text-[clamp(2rem,5.4vw,5.5rem)] font-semibold leading-[1.02] tracking-tight">
        Desenhamos tênis para quem mede a cidade em passos. Menos ruído, mais solado — cada modelo nasce na pista e termina na rua.
      </h2>
      <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
        {stats.map((s) => (
          <div key={s.label} className="border-t border-white/20 pt-5">
            <p className="text-5xl font-semibold tracking-tight tabular-nums lg:text-6xl" {...(s.count ? { 'data-count': '', 'data-value': s.value } : {})}>
              {s.value}
            </p>
            <p className="mt-2 font-mono text-xs uppercase text-white/60">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
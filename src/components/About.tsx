import Reveal from './Reveal.tsx';

const stats = [
  { value: '2014', label: 'Fundada em São Paulo' },
  { value: '72%', label: 'Materiais reciclados por par' },
  { value: '1.2M', label: 'Quilômetros testados' },
];

export default function About() {
  return (
    <section id="sobre" className="px-5 py-24 md:px-8 md:py-32 lg:px-[2.7%] lg:py-40">
      <Reveal as="p" className="font-mono text-[11px] uppercase tracking-widest text-white/50">
        /01 — Sobre nós
      </Reveal>
      <Reveal as="h2" className="mt-6 max-w-6xl text-[clamp(2rem,5.4vw,5.5rem)] font-semibold leading-[1.02] tracking-tight">
        Desenhamos tênis para quem mede a cidade em passos. Menos ruído, mais solado — cada modelo nasce na pista e termina na rua.
      </Reveal>
      <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
        {stats.map((s) => (
          <Reveal key={s.label} className="border-t border-white/20 pt-5">
            <p className="text-5xl font-semibold tracking-tight lg:text-6xl">{s.value}</p>
            <p className="mt-2 font-mono text-xs uppercase text-white/60">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
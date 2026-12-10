import Reveal from './Reveal.tsx';

const IMAGE = 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=2000&q=80';

export default function Feature() {
  return (
    <section className="relative h-[80svh] min-h-[480px] overflow-hidden">
      <img src={IMAGE} alt="Tênis em detalhe" loading="lazy" className="absolute inset-0 h-full w-full object-cover brightness-[.55]" />
      <div className="relative flex h-full flex-col justify-end px-5 pb-12 md:px-8 lg:px-[2.7%] lg:pb-16">
        <Reveal as="p" className="font-mono text-[11px] uppercase tracking-widest text-white/70">
          Laboratório
        </Reveal>
        <Reveal as="h2" className="mt-4 max-w-4xl text-[clamp(2.5rem,7vw,7rem)] font-semibold uppercase leading-[0.92] tracking-tight">
          Espuma de 3ª geração
        </Reveal>
        <Reveal as="p" className="mt-5 max-w-md text-sm text-white/80 md:text-base">
          Retorno de energia de 87% com 18% menos peso. Testado por corredores de rua durante 14 meses.
        </Reveal>
      </div>
    </section>
  );
}
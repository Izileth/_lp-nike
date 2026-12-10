import { stores } from '../data.ts';
import { pad } from '../utils.ts';
import Reveal from './Reveal.tsx';

export default function Stores() {
  return (
    <section id="lojas" className="px-5 py-24 md:px-8 md:py-32 lg:px-[2.7%]">
      <Reveal as="p" className="font-mono text-[11px] uppercase tracking-widest text-white/50">
        /04 — Lojas
      </Reveal>
      <Reveal as="h2" className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">
        Onde pisar
      </Reveal>
      <ul className="mt-12 border-t border-white/20">
        {stores.map((s, i) => (
          <Reveal
            as="li"
            key={s.city}
            className="group grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 border-b border-white/20 py-6 md:grid-cols-[4rem_1fr_1fr_auto] md:items-center"
          >
            <span className="font-mono text-[11px] text-white/50">/{pad(i + 1)}</span>
            <h3 className="text-2xl font-semibold uppercase tracking-tight transition group-hover:translate-x-2 md:text-4xl">{s.city}</h3>
            <p className="col-start-2 text-sm text-white/70 md:col-start-auto">{s.address}</p>
            <p className="col-start-2 font-mono text-[11px] uppercase text-white/50 md:col-start-auto">{s.hours}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
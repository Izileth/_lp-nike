import { collections, type Category } from '../data.ts';
import { pad } from '../utils.ts';
import Reveal from './Reveal.tsx';

export default function Collections({ onSelect }: { onSelect: (c: Category) => void }) {
  return (
    <section id="colecoes" className="px-5 pb-24 md:px-8 md:pb-32 lg:px-[2.7%]">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <Reveal as="p" className="font-mono text-[11px] uppercase tracking-widest text-white/50">
            /02 — Coleções
          </Reveal>
          <Reveal as="h2" className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">
            Linhas
          </Reveal>
        </div>
        <a href="#produtos" className="hidden font-mono text-xs uppercase underline-offset-4 hover:underline md:block">
          Ver tudo →
        </a>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {collections.map((c, i) => (
          <Reveal
            key={c.name}
            className={`group relative aspect-[4/5] overflow-hidden bg-neutral-800 ${
              i === 2 ? 'md:col-span-2 md:aspect-[2/1] lg:col-span-1 lg:aspect-[4/5]' : ''
            }`}
          >
            <a href="#produtos" onClick={() => onSelect(c.name)} className="block h-full">
              <img
                src={c.image}
                alt={`Coleção ${c.name}`}
                loading="lazy"
                className="h-full w-full object-cover brightness-75 transition duration-700 group-hover:scale-105 group-hover:brightness-90"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <p className="font-mono text-[10px] uppercase text-white/70">/{pad(i + 1)}</p>
                  <h3 className="text-3xl font-semibold uppercase tracking-tight md:text-4xl">{c.name}</h3>
                  <p className="mt-1 text-sm text-white/80">{c.desc}</p>
                </div>
                <span className="rounded-full bg-white px-2.5 py-[3px] text-[10px] font-medium uppercase text-ink">Ver</span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
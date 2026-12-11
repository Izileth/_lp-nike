import { collections, type Category } from '../data.ts';
import { pad } from '../utils.ts';
import { Heading, Label, RevealImage } from './Ui.tsx';

/** 01 — Coleção */
export default function Collections({ onSelect }: { onSelect: (c: Category) => void }) {
  return (
    <section id="colecao" className="px-5 py-24 md:px-8 md:py-32 lg:px-[2.7%]">
      <div className="mb-12 flex items-end justify-between gap-6">
        <div>
          <Label>01 — Coleção</Label>
          <Heading className="mt-3 text-[clamp(2.5rem,7vw,6.5rem)] font-semibold uppercase leading-[0.9] tracking-tight">Inverno 26</Heading>
        </div>
        <a href="#loja" className="hidden font-mono text-xs uppercase underline-offset-4 hover:underline md:block">
          Ver tudo →
        </a>
      </div>

      {/* grid assimétrico: alturas e deslocamentos diferentes, como numa página de revista */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        {collections.map((c, i) => (
          <a
            key={c.name}
            href="#loja"
            onClick={() => onSelect(c.name)}
            className={`group relative block ${
              ['lg:col-span-5 aspect-[4/5]', 'lg:col-span-4 lg:mt-32 aspect-[4/5]', 'md:col-span-2 lg:col-span-3 lg:mt-12 aspect-[4/5] md:aspect-[2/1] lg:aspect-[3/4]'][i]
            }`}
          >
            <RevealImage
              src={c.image}
              alt={`Coleção ${c.name}`}
              className="absolute inset-0"
              imgClassName="brightness-75 transition-[filter] duration-700 group-hover:brightness-95"
              from={i === 1 ? 'right' : 'bottom'}
              parallax={8}
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
              <div>
                <p className="font-mono text-[10px] uppercase text-white/70">/{pad(i + 1)}</p>
                <h3 className="text-3xl font-semibold uppercase tracking-tight transition-transform duration-500 group-hover:-translate-y-1 md:text-4xl">{c.name}</h3>
                <p className="mt-1 text-sm text-white/80">{c.desc}</p>
              </div>
              <span className="rounded-full bg-white px-2.5 py-[3px] text-[10px] font-medium uppercase text-ink">Ver</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
import { useState } from 'react';
import { products, type Category, type Product } from '../data.ts';
import { brl } from '../utils.ts';
import Reveal from './Reveal.tsx';

export type Filter = 'Todos' | Category;
const FILTERS: Filter[] = ['Todos', 'Corrida', 'Lifestyle', 'Skate'];

interface Props {
  filter: Filter;
  onFilter: (f: Filter) => void;
  onAdd: () => void;
}

export default function Products({ filter, onFilter, onAdd }: Props) {
  const list = filter === 'Todos' ? products : products.filter((p) => p.category === filter);

  return (
    <section id="produtos" className="bg-paper px-5 py-24 text-ink md:px-8 md:py-32 lg:px-[2.7%]">
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <Reveal as="p" className="font-mono text-[11px] uppercase tracking-widest text-ink/50">
            /03 — Produtos
          </Reveal>
          <Reveal as="h2" className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">
            Loja
          </Reveal>
        </div>
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => onFilter(f)}
              className={`shrink-0 rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase transition ${
                f === filter ? 'border-ink bg-ink text-white' : 'border-ink/30 hover:border-ink'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-4 lg:grid-cols-4">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
}

function ProductCard({ product: p, onAdd }: { product: Product; onAdd: () => void }) {
  const [added, setAdded] = useState(false);

  const add = () => {
    onAdd();
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="group">
      <div className="relative aspect-square overflow-hidden bg-neutral-200">
        <img
          src={p.image}
          alt={`Tênis ${p.name}`}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        {p.tag && <span className="absolute left-2 top-2 bg-white px-1.5 py-0.5 font-mono text-[10px] uppercase">{p.tag}</span>}
        <button
          onClick={add}
          className="absolute inset-x-2 bottom-2 rounded-full bg-ink py-2 text-[11px] font-medium uppercase text-white transition md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
        >
          {added ? 'Adicionado ✓' : 'Adicionar à sacola'}
        </button>
      </div>
      <div className="mt-3 flex justify-between gap-2 text-sm">
        <div>
          <h3 className="font-semibold uppercase">{p.name}</h3>
          <p className="font-mono text-[11px] uppercase text-ink/60">
            {p.category} · {p.color}
          </p>
        </div>
        <p className="whitespace-nowrap font-medium">{brl(p.price)}</p>
      </div>
    </article>
  );
}
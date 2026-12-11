import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, useGSAP, Flip, prefersReducedMotion } from '../lib/gsap.ts';
import { products, type Category, type Product } from '../data.ts';
import { brl } from '../utils.ts';
import { Heading, Label } from './Ui.tsx';

export type Filter = 'Todos' | Category;
const FILTERS: Filter[] = ['Todos', 'Corrida', 'Lifestyle', 'Skate'];

interface Props {
  filter: Filter;
  onFilter: (f: Filter) => void;
  onAdd: () => void;
}

/** Loja: ao trocar o filtro, o grid se reorganiza com Flip (os cards deslizam para o novo lugar). */
export default function Products({ filter, onFilter, onAdd }: Props) {
  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const btns = useRef<Record<string, HTMLButtonElement | null>>({});

  const visible = (p: Product) => filter === 'Todos' || p.category === filter;

  // captura o estado ANTES de qualquer mudança de filtro (venha da loja ou das coleções)
  const lastFilter = useRef(filter);
  if (lastFilter.current !== filter && grid.current && !flipState.current) {
    flipState.current = Flip.getState(grid.current.querySelectorAll('[data-card]'));
  }
  lastFilter.current = filter;

  useLayoutEffect(() => {
    // pílula preta desliza até o filtro ativo
    const b = btns.current[filter];
    if (b && pill.current) {
      gsap.to(pill.current, { x: b.offsetLeft, width: b.offsetWidth, duration: prefersReducedMotion() ? 0 : 0.6, ease: 'alto.move' });
    }
    const state = flipState.current;
    flipState.current = null;
    if (!state || prefersReducedMotion()) return;
    Flip.from(state, {
      duration: 0.8,
      ease: 'alto.move',
      absolute: true,
      stagger: 0.03,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.9, yPercent: 8 }, { autoAlpha: 1, scale: 1, yPercent: 0, duration: 0.7, delay: 0.2 }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.9, duration: 0.4, ease: 'alto.in' }),
    });
  }, [filter]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('[data-card]', {
        yPercent: 12,
        autoAlpha: 0,
        duration: 1,
        stagger: { each: 0.06, grid: 'auto', from: 'start' },
        scrollTrigger: { trigger: grid.current, start: 'top 85%', once: true },
      });
    },
    { scope: root },
  );

  return (
    <section id="loja" ref={root} className="bg-paper px-5 py-24 text-ink md:px-8 md:py-32 lg:px-[2.7%]">
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <Label dark>Loja</Label>
          <Heading className="mt-3 text-[clamp(2.5rem,6vw,5.5rem)] font-semibold uppercase leading-[0.9] tracking-tight">Produtos</Heading>
        </div>
        <div className="no-scrollbar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
          <div className="relative flex gap-2">
            <span ref={pill} aria-hidden className="absolute inset-y-0 left-0 rounded-full bg-ink" />
            {FILTERS.map((f) => (
              <button
                key={f}
                ref={(el) => {
                  btns.current[f] = el;
                }}
                onClick={() => onFilter(f)}
                aria-pressed={f === filter}
                className={`relative shrink-0 rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase transition-colors duration-300 ${
                  f === filter ? 'border-ink text-white' : 'border-ink/30 hover:border-ink'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div ref={grid} className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-4 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={onAdd} hidden={!visible(p)} />
        ))}
      </div>
    </section>
  );
}

function ProductCard({ product: p, onAdd, hidden }: { product: Product; onAdd: () => void; hidden: boolean }) {
  const [added, setAdded] = useState(false);

  const add = () => {
    onAdd();
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article data-card data-flip-id={`p-${p.id}`} className={`group ${hidden ? 'hidden' : ''}`}>
      <div className="relative aspect-square overflow-hidden bg-neutral-200">
        <img src={p.image} alt={`Tênis ${p.name}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
        {p.tag && <span className="absolute left-2 top-2 bg-white px-1.5 py-0.5 font-mono text-[10px] uppercase">{p.tag}</span>}
        <button
          onClick={add}
          className="absolute inset-x-2 bottom-2 rounded-full bg-ink py-2 text-[11px] font-medium uppercase text-white transition duration-500 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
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
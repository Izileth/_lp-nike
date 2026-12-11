import { useRef, useState } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap.ts';
import { productOf, type Model } from '../data.ts';
import { brl } from '../utils.ts';

const SIZES = [37, 38, 39, 40, 41, 42, 43, 44];

interface Props {
  model: Model;
  open: boolean;
  onClose: () => void;
  onAdd: () => void;
}

/** Painel de detalhe do produto aberto a partir do carrossel ("Ver produto" ou clique no produto central). */
export default function ProductDrawer({ model, open, onClose, onAdd }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [size, setSize] = useState<number | null>(null);
  const [added, setAdded] = useState(false);
  const p = productOf(model);

  useGSAP(
    () => {
      const d = prefersReducedMotion() ? 0.01 : 1;
      gsap.set(root.current, { autoAlpha: 0 });
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: 'alto.out' } })
        .set(root.current, { autoAlpha: 1 })
        .fromTo('[data-d="veil"]', { opacity: 0 }, { opacity: 1, duration: 0.5 * d }, 0)
        .fromTo('[data-d="panel"]', { xPercent: 100 }, { xPercent: 0, duration: 0.9 * d, ease: 'alto.move' }, 0)
        .fromTo('[data-d="img"]', { clipPath: 'inset(0% 0% 100% 0%)', scale: 1.3 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.1 * d }, 0.35 * d)
        .from('[data-d="line"]', { yPercent: 110, duration: 0.8 * d, stagger: 0.05 }, 0.5 * d)
        .from('[data-d="item"]', { autoAlpha: 0, y: 16, duration: 0.6 * d, stagger: 0.03 }, 0.65 * d);
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (!tl.current) return;
      if (open) {
        setSize(null);
        setAdded(false);
        tl.current.timeScale(1).play(0);
      } else tl.current.timeScale(1.8).reverse();
    },
    { dependencies: [open] },
  );

  const add = () => {
    if (!size) return;
    onAdd();
    setAdded(true);
  };

  return (
    <div ref={root} className="invisible fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label={`Produto ${p.name}`} aria-hidden={!open}>
      <div data-d="veil" onClick={onClose} className="absolute inset-0 bg-black/60" />
      <aside data-d="panel" className="absolute inset-y-0 right-0 flex w-full flex-col overflow-y-auto bg-paper text-ink md:w-[min(560px,90vw)]">
        <div className="flex items-center justify-between px-5 py-4 md:px-8">
          <span className="font-mono text-[11px] uppercase text-ink/50">{p.category}</span>
          <button onClick={onClose} className="font-mono text-xs tracking-widest hover:opacity-60">
            FECHAR ✕
          </button>
        </div>
        <div data-d="img" className="mx-5 aspect-[4/3] overflow-hidden bg-neutral-300 md:mx-8">
          <img src={model.image} alt={`Tênis ${p.name}`} className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-1 flex-col px-5 pb-8 pt-6 md:px-8">
          <div className="overflow-hidden">
            <h2 data-d="line" className="text-5xl font-semibold uppercase leading-[0.95] tracking-tight md:text-6xl">
              {p.name}
            </h2>
          </div>
          <div className="mt-2 flex justify-between overflow-hidden font-mono text-xs uppercase">
            <span data-d="line">{p.color}</span>
            <span data-d="line">{brl(p.price)}</span>
          </div>

          <p data-d="item" className="mt-8 font-mono text-[11px] uppercase text-ink/50">
            Tamanho (BR)
          </p>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {SIZES.map((s) => (
              <button
                key={s}
                data-d="item"
                onClick={() => setSize(s)}
                aria-pressed={size === s}
                className={`border py-2.5 font-mono text-xs transition-colors ${size === s ? 'border-ink bg-ink text-white' : 'border-ink/25 hover:border-ink'}`}
              >
                {s}
              </button>
            ))}
          </div>

          <button
            data-d="item"
            onClick={add}
            disabled={!size}
            className="mt-6 rounded-full bg-ink py-3.5 text-xs font-medium uppercase tracking-wide text-white transition-opacity disabled:opacity-30"
          >
            {added ? 'Adicionado à sacola ✓' : size ? `Adicionar à sacola — ${size}` : 'Escolha um tamanho'}
          </button>
          <p data-d="item" className="mt-4 font-mono text-[10px] uppercase text-ink/50">
            Frete grátis acima de R$ 499 · Troca em até 30 dias
          </p>
        </div>
      </aside>
    </div>
  );
}
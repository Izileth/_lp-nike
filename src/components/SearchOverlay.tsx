import { useEffect, useMemo, useRef, useState } from 'react';
import { products } from '../data.ts';
import { brl } from '../utils.ts';

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('');
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 100);
  }, [open]);

  const hits = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    return products.filter((p) => `${p.name} ${p.category} ${p.color}`.toLowerCase().includes(t));
  }, [q]);

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-[60] bg-ink/95 backdrop-blur transition-opacity duration-300 ${
        open ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <div className="mx-auto mt-28 w-full max-w-3xl px-5">
        <div className="flex items-center gap-4 border-b border-white/40 pb-3">
          <input
            ref={input}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar modelo, cor, coleção…"
            className="w-full bg-transparent text-2xl outline-none placeholder:text-white/40 md:text-4xl"
          />
          <button onClick={onClose} className="font-mono text-xs tracking-widest hover:opacity-60">
            ESC
          </button>
        </div>
        <ul className="mt-6 space-y-2 font-mono text-sm">
          {q.trim() && hits.length === 0 && <li className="text-white/50">Nenhum resultado.</li>}
          {hits.map((p) => (
            <li key={p.id}>
              <a
                href="#produtos"
                onClick={onClose}
                className="flex justify-between border-b border-white/10 py-2 hover:opacity-60"
              >
                <span>
                  {p.name} — {p.color}
                </span>
                <span>{brl(p.price)}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
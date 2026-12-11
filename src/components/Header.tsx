import { useEffect, useState } from 'react';
import Logo from './Logo.tsx';

const links = [
  { href: '#colecao', label: 'COLEÇÃO' },
  { href: '#materiais', label: 'MATERIAIS' },
  { href: '#loja', label: 'PRODUTOS' },
  { href: '#lojas', label: 'LOJAS' },
];
const langs = ['PT', 'EN', 'ES'];

interface Props {
  bag: number;
  onMenu: () => void;
  onSearch: () => void;
}

export default function Header({ bag, onMenu, onSearch }: Props) {
  const [solid, setSolid] = useState(false);
  const [lang, setLang] = useState('PT');
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!langOpen) return;
    const close = () => setLangOpen(false);
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [langOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 transition-colors duration-500 md:px-8 lg:px-[2.7%] lg:py-[1.6%] ${
        solid ? 'bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur' : ''
      }`}
    >
      <a href="#top" aria-label="Alto Passo — início" className="block overflow-hidden">
        <span data-intro="logo" className="block">
          <Logo />
        </span>
      </a>

      <nav className="flex items-center gap-5 text-[13px] font-medium tracking-wide lg:gap-8">
        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.href} data-intro="nav">
              <a href={l.href} className="group relative block overflow-hidden">
                <span className="block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full">{l.label}</span>
                <span aria-hidden className="absolute inset-0 translate-y-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0">
                  {l.label}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div data-intro="nav" className="relative hidden sm:block">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLangOpen((o) => !o);
            }}
            className="flex items-center gap-1 hover:opacity-60"
            aria-haspopup="true"
            aria-expanded={langOpen}
          >
            {lang}
            <span className="text-[8px]">▼</span>
          </button>
          {langOpen && (
            <ul className="absolute right-0 top-7 min-w-16 bg-white py-1 text-ink">
              {langs.map((l) => (
                <li key={l}>
                  <button onClick={() => setLang(l)} className="block w-full px-3 py-1 text-left hover:bg-black/10">
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <button data-intro="nav" onClick={onSearch} aria-label="Buscar" className="hover:opacity-60">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </button>

        <a data-intro="nav" href="#loja" aria-label={`Sacola, ${bag} itens`} className="relative hover:opacity-60">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M5 8h14l-1 13H6L5 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          {bag > 0 && (
            <span className="absolute -right-2 -top-2 h-4 min-w-4 rounded-full bg-white px-1 text-center font-mono text-[10px] leading-4 text-ink">
              {bag}
            </span>
          )}
        </a>

        <button data-intro="nav" onClick={onMenu} aria-label="Abrir menu" className="group flex flex-col items-end gap-[4px]">
          <span className="block h-px w-[18px] bg-current" />
          <span className="block h-px w-[18px] bg-current transition-[width] duration-300 group-hover:w-3" />
          <span className="block h-px w-[18px] bg-current" />
        </button>
      </nav>
    </header>
  );
}
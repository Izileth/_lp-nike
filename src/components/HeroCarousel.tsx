import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { models } from '../data.ts';
import { useBreakpoint, type Breakpoint } from '../hooks/useBreakpoint.ts';
import { pad } from '../utils.ts';

/** Geometria de cada posição, em % da área do hero */
interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
  opacity: number;
  z: number;
}
type Layout = Record<number, Box>;

const off = (left: number, top: number, width: number, height: number): Box => ({ left, top, width, height, opacity: 0, z: 0 });

const LAYOUTS: Record<Breakpoint, Layout> = {
  // medidas tiradas da referência (735 × 430)
  desktop: {
    0: { left: 33.5, top: 15.1, width: 33.7, height: 72.8, opacity: 1, z: 30 },
    [-1]: { left: 17.1, top: 25.1, width: 26, height: 52.8, opacity: 1, z: 10 },
    1: { left: 57.4, top: 25.1, width: 26, height: 52.8, opacity: 1, z: 10 },
    [-2]: { left: 4.5, top: 42.6, width: 15.6, height: 18.4, opacity: 1, z: 20 },
    2: { left: 79.9, top: 42.6, width: 15.6, height: 18.4, opacity: 1, z: 20 },
    [-3]: off(-20, 42.6, 15.6, 18.4),
    3: off(104, 42.6, 15.6, 18.4),
  },
  tablet: {
    0: { left: 25, top: 16, width: 50, height: 64, opacity: 1, z: 30 },
    [-1]: { left: 5, top: 26, width: 32, height: 44, opacity: 1, z: 10 },
    1: { left: 63, top: 26, width: 32, height: 44, opacity: 1, z: 10 },
    [-2]: off(-40, 30, 32, 36),
    2: off(108, 30, 32, 36),
    [-3]: off(-40, 30, 32, 36),
    3: off(108, 30, 32, 36),
  },
  mobile: {
    0: { left: 11, top: 17, width: 78, height: 56, opacity: 1, z: 30 },
    [-1]: { left: -30, top: 27, width: 44, height: 36, opacity: 1, z: 10 },
    1: { left: 86, top: 27, width: 44, height: 36, opacity: 1, z: 10 },
    [-2]: off(-60, 30, 44, 30),
    2: off(110, 30, 44, 30),
    [-3]: off(-60, 30, 44, 30),
    3: off(110, 30, 44, 30),
  },
};

const TOTAL = models.length;
const AUTOPLAY_MS = 6000;

/** posição relativa circular entre -3 e 3 */
function offsetOf(i: number, current: number) {
  let d = i - current;
  const half = Math.floor(TOTAL / 2);
  if (d > half) d -= TOTAL;
  if (d < -half) d += TOTAL;
  return Math.max(-3, Math.min(3, d));
}

export default function HeroCarousel({ start = 3 }: { start?: number }) {
  const [index, setIndex] = useState(start);
  const [paused, setPaused] = useState(false);
  const [broken, setBroken] = useState<Record<number, boolean>>({});
  const bp = useBreakpoint();
  const layout = LAYOUTS[bp];

  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const dragX = useRef<number | null>(null);

  const go = useCallback((i: number) => setIndex(((i % TOTAL) + TOTAL) % TOTAL), []);
  const prev = (index - 1 + TOTAL) % TOTAL;
  const next = (index + 1) % TOTAL;

  // autoplay (reinicia a cada troca)
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [index, paused, go]);

  // setas do teclado quando o hero está visível
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const r = heroRef.current?.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return;
      if (e.key === 'ArrowLeft') go(index - 1);
      if (e.key === 'ArrowRight') go(index + 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, go]);

  // ajusta o tamanho do título para nomes longos não estourarem a tela
  useLayoutEffect(() => {
    const fit = () => {
      const el = titleRef.current;
      const hero = heroRef.current;
      if (!el || !hero) return;
      el.style.fontSize = '';
      const max = hero.clientWidth * (window.innerWidth >= 1024 ? 0.8 : 0.92);
      if (el.scrollWidth > max) {
        const size = parseFloat(getComputedStyle(el).fontSize);
        el.style.fontSize = `${(size * max) / el.scrollWidth}px`;
      }
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [index]);

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-roledescription="carrossel"
      aria-label="Modelos em destaque"
      className="relative h-[100svh] min-h-[560px] w-full touch-pan-y select-none overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={(e) => (dragX.current = e.clientX)}
      onPointerUp={(e) => {
        if (dragX.current === null) return;
        const dx = e.clientX - dragX.current;
        dragX.current = null;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      {/* Slides */}
      {models.map((m, i) => {
        const b = layout[offsetOf(i, index)];
        const active = i === index;
        return (
          <div
            key={m.name}
            aria-hidden={!active}
            onClick={() => !active && go(i)}
            className={`slide absolute cursor-pointer overflow-hidden bg-neutral-800 ${
              broken[i] ? 'bg-gradient-to-br from-neutral-700 to-neutral-900' : ''
            }`}
            style={{
              left: `${b.left}%`,
              top: `${b.top}%`,
              width: `${b.width}%`,
              height: `${b.height}%`,
              opacity: b.opacity,
              zIndex: b.z,
            }}
          >
            {!broken[i] && (
              <img
                src={m.image}
                alt={`Tênis ${m.name}`}
                draggable={false}
                onError={() => setBroken((s) => ({ ...s, [i]: true }))}
                className={`h-full w-full object-cover transition-[filter] duration-700 ${active ? '' : 'brightness-[.8]'}`}
              />
            )}
          </div>
        );
      })}

      {/* Título gigante */}
      <h1
        key={index}
        ref={titleRef}
        className="fade-in pointer-events-none absolute left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center text-[clamp(3rem,15vw,7rem)] font-semibold uppercase leading-none tracking-[-0.01em] md:text-[clamp(5rem,12vw,10rem)] lg:text-[clamp(6rem,11.6vw,13rem)]"
      >
        {models[index].name}
      </h1>

      {/* Ver produto */}
      <a
        href="#produtos"
        className="absolute left-1/2 top-[62%] z-40 -translate-x-1/2 rounded-full bg-white px-2.5 py-[3px] text-[10px] font-medium uppercase tracking-wide text-ink transition hover:bg-ink hover:text-white md:top-[60%] md:text-[11px] lg:top-[63.8%]"
      >
        Ver produto
      </a>

      {/* Anterior / próximo */}
      <button
        onClick={() => go(index - 1)}
        aria-label="Anterior"
        className="absolute bottom-[22%] left-5 z-40 flex items-center gap-2 text-[11px] font-bold uppercase md:bottom-auto md:left-[3%] md:top-[61.5%]"
      >
        <svg width="12" height="10" viewBox="0 0 12 10" fill="none" stroke="currentColor">
          <path d="M5 1 1 5l4 4M1 5h11" />
        </svg>
        {models[prev].name}
      </button>
      <button
        onClick={() => go(index + 1)}
        aria-label="Próximo"
        className="absolute bottom-[22%] right-5 z-40 flex items-center gap-2 text-[11px] font-bold uppercase md:bottom-auto md:right-[3%] md:top-[61.5%]"
      >
        {models[next].name}
        <svg width="12" height="10" viewBox="0 0 12 10" fill="none" stroke="currentColor">
          <path d="m7 1 4 4-4 4M11 5H0" />
        </svg>
      </button>

      {/* Números "/03" e "/05" */}
      <span className="pointer-events-none absolute left-[18.3%] top-[61.6%] z-40 hidden font-mono text-[10px] lg:block">
        /{pad(prev + 1)}
      </span>
      <span className="pointer-events-none absolute left-[80.2%] top-[61.6%] z-40 hidden font-mono text-[10px] lg:block">
        /{pad(next + 1)}
      </span>

      {/* Lista de modelos */}
      <ul className="absolute left-[68%] top-[75%] z-40 hidden font-mono text-[10px] uppercase leading-[1.35] tracking-wide lg:block">
        {models.map((m, i) => (
          <li key={m.name}>
            <button
              onClick={() => go(i)}
              className={`text-left uppercase hover:text-white ${i === index ? 'font-semibold text-white' : 'text-white/80'}`}
            >
              {m.name}
            </button>
          </li>
        ))}
      </ul>

      {/* Contador */}
      <p className="absolute bottom-[8%] left-1/2 z-40 -translate-x-1/2 font-mono text-[10px] tracking-wider md:bottom-auto md:top-[89.6%]">
        {pad(index + 1)}/{pad(TOTAL)}
      </p>
    </section>
  );
}
import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, Observer, ScrollTrigger, MQ, prefersReducedMotion } from '../lib/gsap.ts';
import { models, productOf } from '../data.ts';
import { brl, pad } from '../utils.ts';
import { useBreakpoint } from '../hooks/useBreakpoint.ts';
import { LAYOUTS, directionOf, offsetOf, slotStyle, wrap } from '../motion/layout.ts';
import { applyLayout, buildSlidesTransition, type SlideParts } from '../motion/transition.ts';
import type { CarouselState } from '../hooks/useCarouselState.ts';
import { fitTitle, splitTitle, swapText, titleIn, titleOut, type Dir } from '../motion/text.ts';
import { introBrand, introReveal } from '../motion/intro.ts';
import HeroCursor from './HeroCursor.tsx';
import type { SplitText } from 'gsap/SplitText';

const TOTAL = models.length;
const AUTOPLAY_S = 7;

const metaOf = (i: number) => {
  const p = productOf(models[i]);
  return { category: `${p.category} · ${p.color}`, price: brl(p.price) };
};

/** espera a foto do produto de destino estar decodificada (com limite de tempo) */
const ensureImage = (img: HTMLImageElement | null, timeout = 600) =>
  img && !img.complete
    ? Promise.race([img.decode().catch(() => undefined), new Promise((r) => setTimeout(r, timeout))])
    : Promise.resolve();

/** pré-carrega fotos vizinhas para a próxima navegação */
const preload = (i: number) => {
  const im = new Image();
  im.src = models[wrap(i, TOTAL)].image;
};

interface Props {
  carousel: CarouselState;
  paused: boolean;
  onOpenProduct: () => void;
}

export default function Hero({ carousel, paused, onOpenProduct }: Props) {
  const { index, go, next, prev, start } = carousel;
  const bp = useBreakpoint();
  const [withIntro] = useState(() => !prefersReducedMotion());
  const [broken, setBroken] = useState<Record<number, boolean>>({});

  /* ---------- refs de DOM ---------- */
  const root = useRef<HTMLElement>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const titleWrap = useRef<HTMLDivElement>(null);
  const titles = useRef<(HTMLDivElement | null)[]>([]);
  const hud = useRef<HTMLDivElement>(null);
  const slideEls = useRef<(HTMLDivElement | null)[]>([]);
  const imgEls = useRef<(HTMLImageElement | null)[]>([]);
  const shadeEls = useRef<(HTMLDivElement | null)[]>([]);
  const listItems = useRef<(HTMLLIElement | null)[]>([]);
  const marker = useRef<HTMLSpanElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const cta = useRef<HTMLButtonElement>(null);
  const prevBtn = useRef<HTMLButtonElement>(null);
  const nextBtn = useRef<HTMLButtonElement>(null);
  const txt = {
    counter: useRef<HTMLSpanElement>(null),
    prevLabel: useRef<HTMLSpanElement>(null),
    nextLabel: useRef<HTMLSpanElement>(null),
    prevNum: useRef<HTMLSpanElement>(null),
    nextNum: useRef<HTMLSpanElement>(null),
    category: useRef<HTMLSpanElement>(null),
    price: useRef<HTMLSpanElement>(null),
  };

  /* ---------- estado de APRESENTAÇÃO (não é estado React) ---------- */
  const shown = useRef(start); // produto que a animação está mostrando
  const target = useRef(index); // produto escolhido (espelho do estado)
  const busy = useRef(false); // transição em andamento
  const ready = useRef(false); // intro terminou
  const front = useRef(0); // qual camada de título está visível
  const splits = useRef<(SplitText | null)[]>([null, null]);
  const layout = useRef(LAYOUTS[bp]);
  const autoplay = useRef<gsap.core.Tween | null>(null);
  const pauseReasons = useRef(new Set<string>());
  const dragged = useRef(false);
  const api = useRef({ run: () => {}, setPause: (_r: string, _on: boolean) => {}, refit: () => {} });

  target.current = index;
  layout.current = LAYOUTS[bp];

  // texto inicial — depois disso quem atualiza esses nós é o GSAP
  const initial = useRef({
    name: models[start].name,
    prev: models[wrap(start - 1, TOTAL)].name,
    next: models[wrap(start + 1, TOTAL)].name,
    prevNum: `/${pad(wrap(start - 1, TOTAL) + 1)}`,
    nextNum: `/${pad(wrap(start + 1, TOTAL) + 1)}`,
    ...metaOf(start),
  }).current;

  const slides = (): SlideParts[] =>
    slideEls.current.map((el, i) => ({ el: el!, img: (imgEls.current[i] ?? shadeEls.current[i])!, shade: shadeEls.current[i]! }));

  const titleMax = () => (root.current?.clientWidth ?? window.innerWidth) * (window.innerWidth >= 1024 ? 0.8 : 0.92);

  /* =================================================================
     Montagem: composição, intro, autoplay, gestos, scroll
     ================================================================= */
  useGSAP(
    (_ctx, contextSafe) => {
      const safe = contextSafe!;
      let alive = true;
      const reduced = prefersReducedMotion();
      document.documentElement.style.setProperty('--bg', models[start].tone);

      applyLayout(slides(), start, layout.current);
      gsap.set(marker.current, { y: listItems.current[start]?.offsetTop ?? 0 });
      gsap.set(titles.current[1], { autoAlpha: 0 });
      markActive(start);
      updateSlideAttrs(start);

      /* ----- título ----- */
      const prepareFront = () => {
        const el = titles.current[front.current]!;
        splits.current[front.current]?.revert();
        fitTitle(el, titleMax());
        splits.current[front.current] = splitTitle(el);
      };

      /* ----- autoplay com barra de progresso ----- */
      const startAutoplay = safe(() => {
        autoplay.current?.kill();
        if (reduced) return;
        autoplay.current = gsap.fromTo(
          progress.current,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: AUTOPLAY_S, ease: 'none', onComplete: () => go(target.current + 1) },
        );
        if (pauseReasons.current.size) autoplay.current.pause();
      });
      const stopAutoplay = safe(() => {
        autoplay.current?.kill();
        autoplay.current = null;
        gsap.to(progress.current, { scaleX: 0, transformOrigin: 'right center', duration: 0.5, ease: 'alto.in' });
      });
      const setPause = (reason: string, on: boolean) => {
        if (on) pauseReasons.current.add(reason);
        else pauseReasons.current.delete(reason);
        const t = autoplay.current;
        if (!t) return;
        if (pauseReasons.current.size) t.pause();
        else t.resume();
      };

      /* ----- transição coordenada ----- */
      const play = safe((from: number, to: number, dir: Dir, chained: boolean) => {
        const back = 1 - front.current;
        const backEl = titles.current[back]!;
        const frontEl = titles.current[front.current]!;
        const motion = window.innerWidth < 768 ? 'lite' : 'full';

        // prepara a camada de título que vai entrar
        splits.current[back]?.revert();
        backEl.textContent = models[to].name;
        fitTitle(backEl, titleMax());
        const inSplit = splitTitle(backEl);
        splits.current[back] = inSplit;
        gsap.set(backEl, { autoAlpha: 1 });
        gsap.set(inSplit.chars, { yPercent: 112 * dir });

        const p = wrap(to - 1, TOTAL);
        const n = wrap(to + 1, TOTAL);
        const meta = metaOf(to);

        const tl = gsap.timeline({
          onComplete: () => {
            gsap.set(frontEl, { autoAlpha: 0 });
            front.current = back;
            shown.current = to;
            busy.current = false;
            applyLayout(slides(), to, layout.current); // garante a posição final exata
            updateSlideAttrs(to);
            run(true);
          },
        });

        tl.add(buildSlidesTransition({ slides: slides(), from, to, dir, layout: layout.current, motion }), 0)
          .add(titleOut(splits.current[front.current]!, dir), 0.02)
          .add(titleIn(inSplit, dir), 0.48)
          .to(document.documentElement, { '--bg': models[to].tone, duration: 1.4, ease: 'power2.inOut' }, 0)
          .add(swapText(txt.prevLabel.current!, models[p].name, dir), 0.15)
          .add(swapText(txt.nextLabel.current!, models[n].name, dir), 0.2)
          .add(swapText(txt.prevNum.current!, `/${pad(p + 1)}`, dir), 0.25)
          .add(swapText(txt.nextNum.current!, `/${pad(n + 1)}`, dir), 0.3)
          .add(swapText(txt.category.current!, meta.category, dir), 0.3)
          .add(swapText(txt.price.current!, meta.price, dir), 0.36)
          .add(swapText(txt.counter.current!, pad(to + 1), dir), 0.4)
          .to(marker.current, { y: listItems.current[to]?.offsetTop ?? 0, duration: 0.9, ease: 'alto.move' }, 0.1)
          .call(() => markActive(to), [], 0.45)
          .fromTo(cta.current, { scale: 1 }, { keyframes: { scale: [1, 0.86, 1] }, duration: 0.7, ease: 'power2.inOut' }, 0.35);

        // navegação rápida: transições enfileiradas rodam mais rápido
        if (chained) tl.timeScale(1.9);
      });

      /** persegue o índice do estado; nunca roda duas transições ao mesmo tempo */
      const run = (chained = false) => {
        if (!alive || !ready.current || busy.current) return;
        const from = shown.current;
        const to = target.current;
        if (from === to) {
          startAutoplay();
          return;
        }
        busy.current = true;
        stopAutoplay();
        const dir = directionOf(from, to, TOTAL);
        [to - 2, to - 1, to + 1, to + 2].forEach(preload);

        if (reduced) {
          // sem movimento: troca direta
          const s = splits.current[front.current];
          s?.revert();
          const el = titles.current[front.current]!;
          el.textContent = models[to].name;
          fitTitle(el, titleMax());
          applyLayout(slides(), to, layout.current);
          const meta = metaOf(to);
          txt.prevLabel.current!.textContent = models[wrap(to - 1, TOTAL)].name;
          txt.nextLabel.current!.textContent = models[wrap(to + 1, TOTAL)].name;
          txt.prevNum.current!.textContent = `/${pad(wrap(to - 1, TOTAL) + 1)}`;
          txt.nextNum.current!.textContent = `/${pad(wrap(to + 1, TOTAL) + 1)}`;
          txt.category.current!.textContent = meta.category;
          txt.price.current!.textContent = meta.price;
          txt.counter.current!.textContent = pad(to + 1);
          document.documentElement.style.setProperty('--bg', models[to].tone);
          gsap.set(marker.current, { y: listItems.current[to]?.offsetTop ?? 0 });
          markActive(to);
          updateSlideAttrs(to);
          shown.current = to;
          busy.current = false;
          return;
        }

        ensureImage(imgEls.current[to]).then(() => {
          if (alive) play(from, to, dir, chained);
        });
      };

      const refit = () => {
        if (busy.current || !ready.current) return;
        prepareFront();
        applyLayout(slides(), shown.current, layout.current);
        gsap.set(marker.current, { y: listItems.current[shown.current]?.offsetTop ?? 0 });
      };

      api.current = { run: () => run(false), setPause, refit };

      /* ----- intro ----- */
      const finishIntro = () => {
        ready.current = true;
        run();
      };

      if (!withIntro || !curtain.current) {
        document.fonts.ready.then(() => {
          if (!alive) return;
          prepareFront();
          finishIntro();
        });
      } else {
        const brand = introBrand(curtain.current);
        const assets = Promise.all([
          document.fonts.ready,
          ensureImage(imgEls.current[start], 2500),
          new Promise((r) => setTimeout(r, 1300)),
        ]);
        assets.then(
          safe(() => {
            if (!alive) return;
            prepareFront();
            const s = slides();
            const by = (o: number) => s.filter((_, i) => offsetOf(i, start, TOTAL) === o).map((x) => x.el);
            const center = s[start];
            const reveal = introReveal({
              curtain: curtain.current!,
              brandChars: brand.split.chars,
              counter: brand.counter,
              count: brand.count,
              logo: document.querySelector('[data-intro="logo"]'),
              nav: gsap.utils.toArray('[data-intro="nav"]'),
              far: { left: by(-2), right: by(2) },
              near: { left: by(-1), right: by(1) },
              center: center.el,
              centerImg: center.img,
              titleChars: splits.current[front.current]!.chars,
              meta: gsap.utils.toArray('[data-intro="meta"]', root.current),
              list: listItems.current.filter(Boolean) as Element[],
              arrows: { prev: prevBtn.current!, next: nextBtn.current! },
              cta: cta.current!,
              progress: progress.current!.parentElement!,
              compact: window.innerWidth < 768,
            });
            reveal.eventCallback('onComplete', finishIntro);
          }),
        );
      }

      /* ----- gestos: arrastar / swipe ----- */
      let fired = false;
      Observer.create({
        target: root.current,
        type: 'touch,pointer',
        dragMinimum: 8,
        tolerance: 50,
        onPress: () => {
          fired = false;
          dragged.current = false;
        },
        onDragStart: () => {
          dragged.current = true;
        },
        onLeft: () => {
          if (!fired && dragged.current) {
            fired = true;
            next();
          }
        },
        onRight: () => {
          if (!fired && dragged.current) {
            fired = true;
            prev();
          }
        },
      });

      /* ----- pausa automática: fora da tela / aba oculta ----- */
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom top',
        onToggle: (self) => setPause('offscreen', !self.isActive),
      });
      const onVis = () => setPause('tab', document.hidden);
      document.addEventListener('visibilitychange', onVis);

      /* ----- scroll: a composição se afasta e o título invade a tela ----- */
      const mm = gsap.matchMedia();
      mm.add({ desktop: MQ.desktop, motion: MQ.motion }, (c) => {
        const { desktop, motion } = c.conditions as { desktop: boolean; motion: boolean };
        if (!motion) return;
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
          .to(stage.current, { yPercent: desktop ? 14 : 8, scale: 0.94, ease: 'none' }, 0)
          .to(titleWrap.current, { yPercent: desktop ? 38 : 18, scale: desktop ? 1.45 : 1.12, ease: 'none' }, 0)
          .to(hud.current, { yPercent: -30, autoAlpha: 0, ease: 'none' }, 0);
      });

      return () => {
        alive = false;
        document.removeEventListener('visibilitychange', onVis);
      };
    },
    { scope: root },
  );

  /* ---------- estado → animação ---------- */
  useEffect(() => {
    api.current.run();
  }, [index]);

  useEffect(() => {
    api.current.setPause('external', paused);
  }, [paused]);

  // breakpoint mudou: recompõe sem animar
  useEffect(() => {
    api.current.refit();
  }, [bp]);

  useEffect(() => {
    let t = 0;
    const onResize = () => {
      clearTimeout(t);
      t = window.setTimeout(() => api.current.refit(), 150);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // teclado (quando o hero está visível)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const r = root.current?.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return;
      if ((e.target as HTMLElement).closest('input, textarea')) return;
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  /* ---------- helpers de apresentação (DOM direto) ---------- */
  function markActive(i: number) {
    listItems.current.forEach((li, k) => li?.toggleAttribute('data-active', k === i));
  }
  function updateSlideAttrs(current: number) {
    slideEls.current.forEach((el, i) => {
      if (!el) return;
      const o = offsetOf(i, current, TOTAL);
      el.setAttribute('data-cursor', o === 0 ? 'Ver produto' : o < 0 ? `← ${models[i].name}` : `${models[i].name} →`);
      el.setAttribute('aria-hidden', String(Math.abs(o) > 2));
    });
  }

  const onSlideClick = (i: number) => {
    if (dragged.current) return;
    if (i === index) onOpenProduct();
    else go(i);
  };

  const titleClass =
    'title-layer absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center font-semibold uppercase leading-[1.08] tracking-[-0.01em] text-[clamp(3rem,15vw,7rem)] md:text-[clamp(5rem,12vw,10rem)] lg:text-[clamp(6rem,11.6vw,13rem)]';

  return (
    <section
      ref={root}
      id="top"
      aria-roledescription="carrossel"
      aria-label="Modelos em destaque"
      className="relative h-[100svh] min-h-[560px] w-full touch-pan-y select-none overflow-hidden"
      onPointerEnter={(e) => e.pointerType === 'mouse' && api.current.setPause('hover', true)}
      onPointerLeave={() => api.current.setPause('hover', false)}
    >
      {/* Cortina da intro */}
      {withIntro && (
        <div ref={curtain} className="fixed inset-0 z-[80] flex flex-col justify-end bg-ink px-5 pb-6 md:px-8 lg:px-[2.7%]">
          <div className="flex items-end justify-between font-mono text-[11px] uppercase text-white/60">
            <span>Inverno 26</span>
            <span data-curtain-count>000</span>
          </div>
          <p data-curtain-brand className="mt-3 whitespace-nowrap text-[17.5vw] font-extrabold leading-[0.82] tracking-tighter">
            ALTO PASSO
          </p>
        </div>
      )}

      {/* Composição fotográfica */}
      <div ref={stage} className="absolute inset-0 will-change-transform">
        {models.map((m, i) => {
          const o = offsetOf(i, start, TOTAL);
          return (
            <div
              key={m.name}
              ref={(el) => {
                slideEls.current[i] = el;
              }}
              onClick={() => onSlideClick(i)}
              style={slotStyle(LAYOUTS[bp][o])}
              className={`group absolute cursor-pointer overflow-hidden bg-neutral-900 ${
                broken[i] ? 'bg-gradient-to-br from-neutral-700 to-neutral-900' : ''
              }`}
            >
              <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                {!broken[i] && (
                  <img
                    ref={(el) => {
                      imgEls.current[i] = el;
                    }}
                    src={m.image}
                    alt={`Tênis ${m.name}`}
                    draggable={false}
                    loading={Math.abs(o) <= 2 ? 'eager' : 'lazy'}
                    fetchPriority={o === 0 ? 'high' : 'auto'}
                    onError={() => setBroken((s) => ({ ...s, [i]: true }))}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <div
                ref={(el) => {
                  shadeEls.current[i] = el;
                }}
                className="pointer-events-none absolute inset-0 bg-black"
              />
            </div>
          );
        })}
      </div>

      {/* Tipografia monumental: duas camadas que se alternam */}
      <h1 className="sr-only">Alto Passo — {models[index].name}</h1>
      <div ref={titleWrap} aria-hidden className="pointer-events-none absolute inset-0 z-50">
        <div
          ref={(el) => {
            titles.current[0] = el;
          }}
          className={titleClass}
        >
          {initial.name}
        </div>
        <div
          ref={(el) => {
            titles.current[1] = el;
          }}
          className={titleClass}
        />
      </div>

      {/* Camada de informação */}
      <div ref={hud} className="pointer-events-none absolute inset-0 z-50 [&_button]:pointer-events-auto">
        {/* ver produto */}
        <button
          ref={cta}
          onClick={onOpenProduct}
          data-cursor=""
          className="absolute left-1/2 top-[62%] -translate-x-1/2 rounded-full bg-white px-2.5 py-[3px] text-[10px] font-medium uppercase tracking-wide text-ink transition-colors hover:bg-ink hover:text-white md:top-[60%] md:text-[11px] lg:top-[63.8%]"
        >
          Ver produto
        </button>

        {/* anterior / próximo */}
        <button
          ref={prevBtn}
          onClick={prev}
          data-cursor=""
          aria-label="Modelo anterior"
          className="group absolute bottom-[22%] left-5 flex items-center gap-2 text-[11px] font-bold uppercase md:bottom-auto md:left-[3%] md:top-[61.5%]"
        >
          <svg width="12" height="10" viewBox="0 0 12 10" fill="none" stroke="currentColor" className="transition-transform group-hover:-translate-x-1">
            <path d="M5 1 1 5l4 4M1 5h11" />
          </svg>
          <span className="inline-block overflow-hidden">
            <span ref={txt.prevLabel} className="inline-block">
              {initial.prev}
            </span>
          </span>
        </button>
        <button
          ref={nextBtn}
          onClick={next}
          data-cursor=""
          aria-label="Próximo modelo"
          className="group absolute bottom-[22%] right-5 flex items-center gap-2 text-[11px] font-bold uppercase md:bottom-auto md:right-[3%] md:top-[61.5%]"
        >
          <span className="inline-block overflow-hidden">
            <span ref={txt.nextLabel} className="inline-block">
              {initial.next}
            </span>
          </span>
          <svg width="12" height="10" viewBox="0 0 12 10" fill="none" stroke="currentColor" className="transition-transform group-hover:translate-x-1">
            <path d="m7 1 4 4-4 4M11 5H0" />
          </svg>
        </button>

        {/* "/03" e "/05" */}
        <span className="absolute left-[18.3%] top-[61.6%] hidden overflow-hidden font-mono text-[10px] lg:block">
          <span ref={txt.prevNum} data-intro="meta" className="block">
            {initial.prevNum}
          </span>
        </span>
        <span className="absolute left-[80.2%] top-[61.6%] hidden overflow-hidden font-mono text-[10px] lg:block">
          <span ref={txt.nextNum} data-intro="meta" className="block">
            {initial.nextNum}
          </span>
        </span>

        {/* lista de modelos */}
        <ul className="absolute left-[68%] top-[75%] hidden font-mono text-[10px] uppercase leading-[1.35] tracking-wide lg:block">
          <span ref={marker} aria-hidden className="absolute -left-3 top-[0.45em] block size-1 bg-white" />
          {models.map((m, i) => (
            <li
              key={m.name}
              ref={(el) => {
                listItems.current[i] = el;
              }}
              className="group/li"
            >
              <button
                onClick={() => go(i)}
                aria-current={i === index ? 'true' : undefined}
                data-cursor=""
                className="text-left uppercase text-white/70 transition-colors hover:text-white group-data-[active]/li:font-semibold group-data-[active]/li:text-white"
              >
                {m.name}
              </button>
            </li>
          ))}
        </ul>

        {/* metadados do produto */}
        <p className="absolute bottom-[8%] left-5 overflow-hidden font-mono text-[10px] uppercase md:bottom-auto md:left-[3%] md:top-[89.6%]">
          <span ref={txt.category} data-intro="meta" className="block">
            {initial.category}
          </span>
        </p>
        <p className="absolute bottom-[8%] right-5 overflow-hidden font-mono text-[10px] uppercase md:bottom-auto md:right-[3%] md:top-[89.6%]">
          <span ref={txt.price} data-intro="meta" className="block">
            {initial.price}
          </span>
        </p>

        {/* contador + progresso */}
        <div className="absolute bottom-[8%] left-1/2 flex -translate-x-1/2 flex-col items-center md:bottom-auto md:top-[89.6%]">
          <p className="flex overflow-hidden font-mono text-[10px] tracking-wider">
            <span ref={txt.counter} data-intro="meta" className="block">
              {pad(start + 1)}
            </span>
            <span data-intro="meta" className="block">
              /{pad(TOTAL)}
            </span>
          </p>
          <span className="mt-1.5 block h-px w-10 bg-white/25">
            <span ref={progress} className="block h-full origin-left scale-x-0 bg-white" />
          </span>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {models[index].name}, {index + 1} de {TOTAL}
      </p>

      <HeroCursor scope={root} />
    </section>
  );
}
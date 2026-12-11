import { gsap, SplitText } from '../lib/gsap.ts';

const OPEN = 'inset(0% 0% 0% 0%)';

/** Parte 1: a cortina com a marca aparece enquanto fontes e a foto principal carregam. */
export function introBrand(curtain: HTMLElement) {
  const brand = curtain.querySelector<HTMLElement>('[data-curtain-brand]')!;
  const count = curtain.querySelector<HTMLElement>('[data-curtain-count]')!;
  const split = SplitText.create(brand, { type: 'chars', mask: 'chars' });
  const n = { v: 0 };

  const tl = gsap.timeline();
  tl.from(split.chars, { yPercent: 110, duration: 1.1, stagger: 0.035, ease: 'alto.out' }, 0.1).to(
    n,
    {
      v: 72,
      duration: 1.3,
      ease: 'power2.inOut',
      onUpdate: () => {
        count.textContent = String(Math.round(n.v)).padStart(3, '0');
      },
    },
    0,
  );
  return { tl, split, counter: n, count };
}

export interface IntroTargets {
  curtain: HTMLElement;
  brandChars: Element[];
  counter: { v: number };
  count: HTMLElement;
  logo: Element | null;
  nav: Element[];
  far: { left: HTMLElement[]; right: HTMLElement[] };
  near: { left: HTMLElement[]; right: HTMLElement[] };
  center: HTMLElement;
  centerImg: HTMLElement;
  titleChars: Element[];
  meta: Element[];
  list: Element[];
  arrows: { prev: Element; next: Element };
  cta: Element;
  progress: Element;
  compact: boolean; // celular: menos deslocamento
}

/**
 * Parte 2: sequência de abertura.
 * fundo → identidade → navegação → fotos secundárias (de direções diferentes)
 * → máscara do produto central → foto principal → tipografia monumental → metadados.
 */
export function introReveal(t: IntroTargets) {
  const far = t.compact ? 12 : 28; // vw
  const tl = gsap.timeline({ defaults: { ease: 'alto.out' } });

  tl.to(t.counter, {
    v: 100,
    duration: 0.45,
    ease: 'power2.out',
    onUpdate: () => {
      t.count.textContent = String(Math.round(t.counter.v)).padStart(3, '0');
    },
  })
    .to(t.brandChars, { yPercent: -110, duration: 0.6, stagger: 0.02, ease: 'alto.in' }, 0.25)
    .to(t.count, { autoAlpha: 0, duration: 0.3 }, 0.4)
    .addLabel('open', 0.75)
    // a cortina sobe e revela o fundo preto
    .to(t.curtain, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'alto.move' }, 'open')
    .set(t.curtain, { display: 'none' })

    // identidade e navegação
    .from(t.logo, { yPercent: -140, duration: 1, ease: 'alto.out' }, 'open+=0.55')
    .from(t.nav, { yPercent: -160, autoAlpha: 0, duration: 0.9, stagger: 0.05 }, 'open+=0.65')

    // fotos secundárias: as de fora vêm das laterais, as do meio de baixo e de cima
    .from(t.far.left, { x: `-${far}vw`, clipPath: 'inset(0% 0% 0% 100%)', duration: 1.5 }, 'open+=0.5')
    .from(t.far.right, { x: `${far}vw`, clipPath: 'inset(0% 100% 0% 0%)', duration: 1.5 }, 'open+=0.5')
    .from(t.near.left, { yPercent: 35, clipPath: 'inset(100% 0% 0% 0%)', duration: 1.5 }, 'open+=0.65')
    .from(t.near.right, { yPercent: -35, clipPath: 'inset(0% 0% 100% 0%)', duration: 1.5 }, 'open+=0.65')

    // produto central: máscara abre do meio para fora + contra-zoom da foto
    .fromTo(t.center, { clipPath: 'inset(50% 0% 50% 0%)' }, { clipPath: OPEN, duration: 1.4, ease: 'alto.move' }, 'open+=0.8')
    .fromTo(t.centerImg, { scale: 1.6 }, { scale: 1, duration: 2.2 }, 'open+=0.8')

    // tipografia monumental
    .from(t.titleChars, { yPercent: 112, rotate: 6, duration: 1.3, stagger: { amount: 0.3 } }, 'open+=1.45')

    // metadados e controles
    .from(t.meta, { yPercent: 110, duration: 0.9, stagger: 0.04 }, 'open+=1.8')
    .from(t.list, { xPercent: -12, autoAlpha: 0, duration: 0.8, stagger: 0.04 }, 'open+=1.85')
    .from(t.arrows.prev, { x: -24, autoAlpha: 0, duration: 0.9 }, 'open+=1.9')
    .from(t.arrows.next, { x: 24, autoAlpha: 0, duration: 0.9 }, 'open+=1.9')
    .from(t.cta, { scale: 0.4, autoAlpha: 0, duration: 0.8, ease: 'back.out(2)' }, 'open+=2')
    .from(t.progress, { scaleX: 0, duration: 0.6 }, 'open+=2.1');

  return tl;
}
import { gsap, SplitText } from '../lib/gsap.ts';

export type Dir = 1 | -1;

/**
 * Troca o texto de um elemento dentro de uma máscara (o pai precisa ter overflow-hidden).
 * O texto antigo sai na direção da navegação e o novo entra pelo lado oposto.
 */
export function swapText(el: HTMLElement, text: string, dir: Dir, duration = 0.32): gsap.core.Timeline {
  const tl = gsap.timeline();
  if (el.textContent === text) return tl;
  return tl
    .to(el, { yPercent: -110 * dir, duration, ease: 'alto.in' })
    .call(() => {
      el.textContent = text;
    })
    .fromTo(el, { yPercent: 110 * dir }, { yPercent: 0, duration: duration * 1.6, ease: 'alto.out' });
}

/** Ajusta o font-size para o título caber no espaço (nomes longos encolhem, curtos ficam monumentais). */
export function fitTitle(el: HTMLElement, maxWidth: number) {
  el.style.fontSize = '';
  const w = el.scrollWidth;
  if (w > maxWidth) {
    const size = parseFloat(getComputedStyle(el).fontSize);
    el.style.fontSize = `${(size * maxWidth) / w}px`;
  }
}

/** Divide o título em caracteres mascarados por linha. */
export function splitTitle(el: HTMLElement) {
  return SplitText.create(el, { type: 'lines,chars', mask: 'lines', linesClass: 'title-line' });
}

/** Saída do título: caracteres escapam pela máscara na direção da navegação. */
export function titleOut(split: SplitText, dir: Dir) {
  return gsap.to(split.chars, {
    yPercent: -112 * dir,
    rotate: -4 * dir,
    duration: 0.5,
    ease: 'alto.in',
    stagger: { amount: 0.16, from: dir > 0 ? 'start' : 'end' },
  });
}

/** Entrada do título: caracteres sobem por trás da máscara com leve rotação. */
export function titleIn(split: SplitText, dir: Dir) {
  return gsap.fromTo(
    split.chars,
    { yPercent: 112 * dir, rotate: 6 * dir },
    {
      yPercent: 0,
      rotate: 0,
      duration: 1,
      ease: 'alto.out',
      stagger: { amount: 0.24, from: dir > 0 ? 'start' : 'end' },
    },
  );
}
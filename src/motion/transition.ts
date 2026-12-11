import { gsap } from '../lib/gsap.ts';
import type { Dir } from '../motion/text.ts';
import { offsetOf, type Layout, type Slot } from './layout.ts';

export interface SlideParts {
  el: HTMLElement; // posição/tamanho/clip/rotação
  img: HTMLElement; // zoom e deslocamento interno
  shade: HTMLElement; // escurecimento dos slides secundários
}

export type Motion = 'full' | 'lite';

const OPEN = 'inset(0% 0% 0% 0%)';
const rect = (s: Slot) => ({ left: `${s.left}%`, top: `${s.top}%`, width: `${s.width}%`, height: `${s.height}%` });

/** Aplica a composição sem animação (montagem, resize, troca de breakpoint). */
export function applyLayout(slides: SlideParts[], current: number, layout: Layout) {
  const total = slides.length;
  slides.forEach(({ el, img, shade }, i) => {
    const o = offsetOf(i, current, total);
    const s = layout[o];
    gsap.set(el, { ...rect(s), opacity: s.opacity, zIndex: s.z, rotation: 0, clipPath: OPEN });
    gsap.set(img, { scale: o === 0 ? 1 : 1.12, xPercent: 0 });
    gsap.set(shade, { opacity: o === 0 ? 0 : 0.28 });
  });
}

/**
 * Transição espacial: TODA a composição se reorganiza de uma vez.
 * - o produto central sai para o lado e escurece;
 * - o vizinho entra no centro, crescendo, com contra-zoom e deslocamento interno da foto;
 * - os secundários se reorganizam em cascata a partir do centro;
 * - quem precisa atravessar a tela não cruza o centro: fecha por máscara, troca de lado e reabre.
 */
export function buildSlidesTransition(p: {
  slides: SlideParts[];
  from: number;
  to: number;
  dir: Dir;
  layout: Layout;
  motion: Motion;
}): gsap.core.Timeline {
  const { slides, from, to, dir, layout, motion } = p;
  const total = slides.length;
  const tl = gsap.timeline({ defaults: { ease: 'alto.move' } });
  const MOVE = 1.15;

  slides.forEach(({ el, img, shade }, i) => {
    const o0 = offsetOf(i, from, total);
    const o1 = offsetOf(i, to, total);
    const s1 = layout[o1];
    if (o0 === o1) return;

    // cascata: o que está perto do centro se move primeiro
    const delay = Math.min(Math.abs(o0), Math.abs(o1)) * 0.06;
    const crosses = o0 !== 0 && o1 !== 0 && Math.sign(o0) !== Math.sign(o1);

    if (crosses) {
      const bothHidden = Math.abs(o0) === 3 && Math.abs(o1) === 3;
      if (bothHidden) {
        tl.set(el, { ...rect(s1), opacity: 0, zIndex: 0 }, 0);
        return;
      }
      // fecha para fora, teleporta, reabre do lado oposto
      const closeTo = o0 < 0 ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)';
      const openFrom = o1 < 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)';
      tl.to(el, { clipPath: closeTo, duration: 0.5, ease: 'alto.in' }, delay)
        .set(el, { ...rect(s1), zIndex: s1.z, opacity: s1.opacity }, delay + 0.5)
        .fromTo(el, { clipPath: openFrom }, { clipPath: OPEN, duration: 0.8, ease: 'alto.out' }, delay + 0.55)
        .fromTo(img, { scale: 1.3 }, { scale: 1.12, duration: 1, ease: 'alto.out' }, delay + 0.55);
      return;
    }

    // z-index: quem chega ao centro sobe na hora; quem sai do centro fica por cima até o fim
    if (o1 === 0) tl.set(el, { zIndex: 40 }, 0);
    else if (o0 === 0) tl.set(el, { zIndex: 35 }, 0);

    // saindo/entrando da área visível: máscara horizontal
    const entering = s1.opacity > 0 && layout[o0].opacity === 0;
    const leaving = s1.opacity === 0 && layout[o0].opacity > 0;
    if (entering) {
      const from = o1 < 0 ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)';
      tl.fromTo(el, { clipPath: from, opacity: 1 }, { clipPath: OPEN, duration: MOVE, ease: 'alto.out' }, delay + 0.1);
    }
    if (leaving) {
      const to = o0 < 0 ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)';
      tl.to(el, { clipPath: to, duration: 0.6, ease: 'alto.in' }, delay);
    }

    tl.to(el, { ...rect(s1), duration: MOVE }, delay);
    if (!entering && !leaving) tl.to(el, { opacity: s1.opacity, duration: MOVE }, delay);
    tl.set(el, { zIndex: s1.z, opacity: s1.opacity, clipPath: OPEN }, delay + MOVE);

    // leve rotação durante o deslocamento: dá peso físico ao movimento
    if (motion === 'full') {
      tl.to(el, { rotation: -dir * 1.6, duration: MOVE / 2, ease: 'sine.inOut', yoyo: true, repeat: 1 }, delay);
    }

    if (o1 === 0) {
      // produto que chega ao centro
      tl.fromTo(img, { scale: 1.32, xPercent: dir * (motion === 'full' ? 10 : 5) }, { scale: 1, xPercent: 0, duration: MOVE + 0.35, ease: 'alto.out' }, delay);
      tl.to(shade, { opacity: 0, duration: MOVE * 0.8 }, delay);
    } else if (o0 === 0) {
      // produto que deixa o centro
      tl.to(img, { scale: 1.12, duration: MOVE }, delay);
      tl.to(img, { keyframes: { xPercent: [0, -dir * 6, 0], easeEach: 'sine.inOut' }, duration: MOVE, ease: 'none' }, delay);
      tl.to(shade, { opacity: 0.28, duration: MOVE }, delay);
    }
  });

  return tl;
}
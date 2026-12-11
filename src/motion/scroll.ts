/**
 * Utilitários de animação ligados ao scroll.
 * Todos respeitam prefers-reduced-motion: sem movimento, o conteúdo já aparece pronto.
 */
import { gsap, ScrollTrigger, SplitText, prefersReducedMotion } from '../lib/gsap.ts';

/** Título que sobe linha a linha por trás de uma máscara. */
export function revealLines(el: HTMLElement, opts: { start?: string; delay?: number } = {}) {
  if (prefersReducedMotion()) return;
  SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'title-line',
    autoSplit: true, // refaz a divisão quando a largura/fonte muda
    onSplit: (self) =>
      gsap.from(self.lines, {
        yPercent: 105,
        duration: 1.1,
        stagger: 0.09,
        delay: opts.delay ?? 0,
        scrollTrigger: { trigger: el, start: opts.start ?? 'top 88%', once: true },
      }),
  });
}

/** Imagem revelada por máscara (clip-path) com zoom contrário, e parallax interno opcional. */
export function revealImage(wrap: HTMLElement, img: HTMLElement, opts: { from?: 'bottom' | 'left' | 'right'; parallax?: number } = {}) {
  if (prefersReducedMotion()) return;
  const clip = {
    bottom: 'inset(100% 0% 0% 0%)',
    left: 'inset(0% 100% 0% 0%)',
    right: 'inset(0% 0% 0% 100%)',
  }[opts.from ?? 'bottom'];

  gsap
    .timeline({ scrollTrigger: { trigger: wrap, start: 'top 85%', once: true } })
    .fromTo(wrap, { clipPath: clip }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'alto.move' })
    .fromTo(img, { scale: 1.35 }, { scale: 1, duration: 1.8, ease: 'alto.out' }, 0);

  if (opts.parallax) {
    gsap.fromTo(
      wrap.firstElementChild ?? img,
      { yPercent: -opts.parallax },
      { yPercent: opts.parallax, ease: 'none', scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  }
}

/** Elemento pequeno (metadado, botão) que sobe com o scroll. */
export function rise(targets: gsap.TweenTarget, trigger: Element, stagger = 0.08) {
  if (prefersReducedMotion()) return;
  gsap.from(targets, {
    y: 36,
    autoAlpha: 0,
    duration: 1,
    stagger,
    scrollTrigger: { trigger, start: 'top 88%', once: true },
  });
}

/** Texto que "acende" palavra por palavra conforme o scroll avança. */
export function scrubWords(el: HTMLElement) {
  if (prefersReducedMotion()) return;
  SplitText.create(el, {
    type: 'words',
    autoSplit: true,
    onSplit: (self) =>
      gsap.fromTo(
        self.words,
        { opacity: 0.14 },
        { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } },
      ),
  });
}

/** Número que conta até o valor final quando entra na tela. */
export function countUp(el: HTMLElement) {
  const raw = el.dataset.value ?? el.textContent ?? '';
  const match = raw.match(/^([\d.,]+)(.*)$/);
  if (!match || prefersReducedMotion()) return;
  const [, num, suffix] = match;
  const decimals = num.includes('.') ? num.split('.')[1].length : 0;
  const target = parseFloat(num);
  const obj = { v: 0 };
  gsap.to(obj, {
    v: target,
    duration: 1.8,
    ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    onUpdate: () => {
      el.textContent = obj.v.toFixed(decimals) + suffix;
    },
  });
}

export const refreshScroll = () => ScrollTrigger.refresh();
/**
 * Ponto único de configuração do GSAP.
 * Todos os componentes importam daqui — assim os plugins são registrados uma vez só.
 */
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Flip } from 'gsap/Flip';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { Observer } from 'gsap/Observer';

gsap.registerPlugin(useGSAP, Flip, SplitText, ScrollTrigger, CustomEase, Observer);

/* Curvas da marca ------------------------------------------------------- */
// movimento espacial (slides trocando de lugar): aceleração e frenagem longas
CustomEase.create('alto.move', '0.77,0,0.18,1');
// entradas: sai rápido e assenta devagar
CustomEase.create('alto.out', '0.16,1,0.3,1');
// saídas: começa devagar e acelera para fora
CustomEase.create('alto.in', '0.7,0,0.84,0');

gsap.defaults({ ease: 'alto.out', duration: 0.9 });

/* Media queries compartilhadas (iguais aos breakpoints do Tailwind) ----- */
export const MQ = {
  desktop: '(min-width: 1024px)',
  tablet: '(min-width: 768px) and (max-width: 1023px)',
  mobile: '(max-width: 767px)',
  motion: '(prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
} as const;

export const prefersReducedMotion = () => window.matchMedia(MQ.reduce).matches;

export { gsap, useGSAP, Flip, SplitText, ScrollTrigger, Observer };
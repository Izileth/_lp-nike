import { useCallback, useState } from 'react';
import { wrap } from '../motion/layout';

/**
 * Estado do carrossel = fonte da verdade sobre QUAL produto está selecionado.
 * A camada de animação (Hero) só observa esse índice e o persegue —
 * a conclusão de uma animação nunca decide sozinha qual é o produto.
 */
export function useCarouselState(total: number, start = 0) {
  const [index, setIndex] = useState(start);

  const go = useCallback((i: number) => setIndex(wrap(i, total)), [total]);
  const next = useCallback(() => setIndex((i) => wrap(i + 1, total)), [total]);
  const prev = useCallback(() => setIndex((i) => wrap(i - 1, total)), [total]);

  return { index, go, next, prev, total, start };
}

export type CarouselState = ReturnType<typeof useCarouselState>;
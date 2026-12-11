import { useRef, type ElementType, type ReactNode } from 'react';
import { useGSAP } from '../lib/gsap.ts';
import { revealImage, revealLines, rise } from '../motion/scroll.ts';

/** "/01 — Coleção" */
export function Label({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(() => rise(ref.current, ref.current!), { scope: ref });
  return (
    <p ref={ref} className={`font-mono text-[11px] uppercase tracking-widest ${dark ? 'text-ink/50' : 'text-white/50'}`}>
      {children}
    </p>
  );
}

/** Título com revelação linha a linha por máscara. */
export function Heading({ as: Tag = 'h2', className = '', children }: { as?: ElementType; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => revealLines(ref.current!), { scope: ref });
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/** Foto com revelação por clip-path, contra-zoom e parallax interno opcional. */
export function RevealImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  from = 'bottom',
  parallax = 0,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  from?: 'bottom' | 'left' | 'right';
  parallax?: number;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  useGSAP(() => revealImage(wrap.current!, img.current!, { from, parallax }), { scope: wrap });
  return (
    <div ref={wrap} className={`overflow-hidden bg-neutral-800 ${className}`}>
      <div className={`h-full w-full ${parallax ? 'scale-[1.2]' : ''}`}>
        <img ref={img} src={src} alt={alt} loading="lazy" className={`h-full w-full object-cover ${imgClassName}`} />
      </div>
    </div>
  );
}
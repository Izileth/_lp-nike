import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';

interface Props {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/** Faz o elemento surgir suavemente quando entra na tela */
export default function Reveal({ as: Tag = 'div', className = '', children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${visible ? 'is-in' : ''} ${className}`}>
      {children}
    </Tag>
  );
}
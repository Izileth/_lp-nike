import { useRef } from 'react';
import { gsap, useGSAP, SplitText, prefersReducedMotion } from '../lib/gsap.ts';

const columns = [
  { title: 'Loja', links: [['Corrida', '#loja'], ['Lifestyle', '#loja'], ['Skate', '#loja']] },
  { title: 'Ajuda', links: [['Trocas', '#'], ['Guia de tamanhos', '#'], ['Rastreio', '#']] },
  { title: 'Marca', links: [['História', '#historia'], ['Lojas', '#lojas'], ['Carreiras', '#']] },
  { title: 'Social', links: [['Instagram', '#'], ['TikTok', '#'], ['Strava', '#']] },
];

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const word = useRef<HTMLParagraphElement>(null);

  // a marca "levanta" do chão conforme o rodapé entra
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const split = SplitText.create(word.current!, { type: 'chars', mask: 'chars' });
      gsap.fromTo(
        split.chars,
        { yPercent: 100 },
        { yPercent: 0, ease: 'none', stagger: 0.05, scrollTrigger: { trigger: word.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 } },
      );
    },
    { scope: root },
  );

  return (
    <footer ref={root} className="overflow-hidden border-t border-white/10 px-5 pb-8 pt-16 md:px-8 lg:px-[2.7%]">
      <div className="grid grid-cols-2 gap-10 font-mono text-xs uppercase md:grid-cols-4">
        {columns.map((c) => (
          <div key={c.title} className="space-y-2">
            <p className="text-white/50">{c.title}</p>
            {c.links.map(([label, href]) => (
              <a key={label} href={href} className="block hover:opacity-60">
                {label}
              </a>
            ))}
          </div>
        ))}
      </div>
      <p ref={word} aria-label="Alto Passo" className="mt-20 whitespace-nowrap text-[16.5vw] font-extrabold leading-[0.8] tracking-tighter">
        ALTO PASSO
      </p>
      <div className="mt-6 flex flex-wrap justify-between gap-3 font-mono text-[10px] uppercase text-white/50">
        <span>© {new Date().getFullYear()} Alto Passo Calçados Ltda.</span>
        <span>Privacidade · Termos</span>
      </div>
    </footer>
  );
}
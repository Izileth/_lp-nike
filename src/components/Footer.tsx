const columns = [
  { title: 'Loja', links: [['Corrida', '#produtos'], ['Lifestyle', '#produtos'], ['Skate', '#produtos']] },
  { title: 'Ajuda', links: [['Trocas', '#'], ['Guia de tamanhos', '#'], ['Rastreio', '#']] },
  { title: 'Marca', links: [['Sobre nós', '#sobre'], ['Lojas', '#lojas'], ['Carreiras', '#']] },
  { title: 'Social', links: [['Instagram', '#'], ['TikTok', '#'], ['Strava', '#']] },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 pb-8 pt-16 md:px-8 lg:px-[2.7%]">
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
      <p className="mt-20 whitespace-nowrap text-[16.5vw] font-extrabold leading-[0.8] tracking-tighter">ALTO PASSO</p>
      <div className="mt-6 flex flex-wrap justify-between gap-3 font-mono text-[10px] uppercase text-white/50">
        <span>© {new Date().getFullYear()} Alto Passo Calçados Ltda.</span>
        <span>Privacidade · Termos</span>
      </div>
    </footer>
  );
}
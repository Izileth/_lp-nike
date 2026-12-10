const items = ['Frete grátis acima de R$ 499', 'Troca em até 30 dias', 'Feito para o asfalto', 'Nova coleção Inverno 26'];

export default function Marquee() {
  // a lista é duplicada para o loop ficar contínuo
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-white/10 py-4">
      <div className="marquee flex w-max gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-widest text-white/70">
        {row.map((t, i) => (
          <span key={i} className="flex gap-10">
            <span>{t}</span>
            <span>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
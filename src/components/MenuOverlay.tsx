import Logo from './Logo.tsx';

const items = [
  { href: '#top', label: 'Início' },
  { href: '#sobre', label: 'Sobre nós' },
  { href: '#colecoes', label: 'Coleções' },
  { href: '#produtos', label: 'Produtos' },
  { href: '#lojas', label: 'Lojas' },
];

export default function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-[60] flex flex-col bg-paper text-ink transition-opacity duration-500 ${
        open ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <div className="flex items-center justify-between px-5 py-4 md:px-8 lg:px-[2.7%] lg:py-[1.6%]">
        <Logo inverted />
        <button onClick={onClose} className="font-mono text-xs tracking-widest hover:opacity-60">
          FECHAR ✕
        </button>
      </div>
      <nav className="flex flex-1 flex-col justify-center gap-1 px-5 md:px-8 lg:px-[2.7%]">
        {items.map((i) => (
          <a
            key={i.href}
            href={i.href}
            onClick={onClose}
            className="text-5xl font-bold tracking-tighter hover:italic md:text-7xl lg:text-8xl"
          >
            {i.label}
          </a>
        ))}
      </nav>
      <div className="flex flex-wrap justify-between gap-4 px-5 pb-6 font-mono text-xs md:px-8 lg:px-[2.7%]">
        <span>INSTAGRAM · TIKTOK · STRAVA</span>
        <span>SAC 0800 000 0000</span>
      </div>
    </div>
  );
}
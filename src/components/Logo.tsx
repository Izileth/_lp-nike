export default function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span
      className={`block px-1.5 py-1 text-[11px] font-extrabold leading-[0.95] tracking-tight md:text-[13px] ${
        inverted ? 'bg-ink text-white' : 'bg-white text-ink'
      }`}
    >
      ALTO
      <br />
      PASSO
    </span>
  );
}
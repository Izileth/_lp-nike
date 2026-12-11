import { useState, type FormEvent } from 'react';
import { Heading } from './Ui.tsx';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setEmail('');
    setSent(true);
  };

  return (
    <section className="border-t border-white/10 px-5 py-20 md:px-8 lg:px-[2.7%]">
      <div className="grid gap-8 md:grid-cols-2 md:items-end">
        <Heading className="text-3xl font-semibold tracking-tight md:text-5xl">Lançamentos antes de todo mundo.</Heading>
        <form onSubmit={submit} className="flex border-b border-white/40 focus-within:border-white">
          <label htmlFor="nl-email" className="sr-only">
            E-mail
          </label>
          <input
            id="nl-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            className="w-full bg-transparent py-3 outline-none placeholder:text-white/40"
          />
          <button className="whitespace-nowrap font-mono text-xs uppercase tracking-widest hover:opacity-60">Assinar →</button>
        </form>
      </div>
      <p aria-live="polite" className="mt-4 font-mono text-xs text-white/70">
        {sent ? 'Pronto! Você está na lista.' : ''}
      </p>
    </section>
  );
}
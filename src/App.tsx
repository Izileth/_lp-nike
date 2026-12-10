import { useEffect, useState } from 'react';
import Header from './components/Header.tsx';
import MenuOverlay from './components/MenuOverlay.tsx';
import SearchOverlay from './components/SearchOverlay.tsx';
import HeroCarousel from './components/HeroCarousel.tsx';
import Marquee from './components/Marquee.tsx';
import About from './components/About.tsx';
import Collections from './components/Collections.tsx';
import Products, { type Filter } from './components/Products.tsx';
import Feature from './components/Feature.tsx';
import Stores from './components/Store.tsx';
import Newsletter from './components/Newsletter.tsx';
import Footer from './components/Footer.tsx';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bag, setBag] = useState(0);
  const [filter, setFilter] = useState<Filter>('Todos');

  // trava o scroll com overlay aberto + ESC fecha
  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, searchOpen]);

  return (
    <>
      <Header bag={bag} onMenu={() => setMenuOpen(true)} onSearch={() => setSearchOpen(true)} />
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />

      <main id="top">
        <HeroCarousel />
        <Marquee />
        <About />
        <Collections onSelect={setFilter} />
        <Products filter={filter} onFilter={setFilter} onAdd={() => setBag((b) => b + 1)} />
        <Feature />
        <Stores />
        <Newsletter />
      </main>

      <Footer />
    </>
  );
}
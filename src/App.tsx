import { useEffect, useState } from 'react';
import { ScrollTrigger } from './lib/gsap.ts';
import { models } from './data.ts';
import { useCarouselState } from './hooks/useCarouselState.ts';
import Header from './components/Header.tsx';
import MenuOverlay from './components/MenuOverlay.tsx';
import SearchOverlay from './components/SearchOverlay.tsx';
import Hero from './components/Hero.tsx';
import Marquee from './components/Marquee.tsx';
import Collections from './components/Collections.tsx';
import Anatomy from './components/Anatomy.tsx';
import Materials from './components/Materials.tsx';
import Culture from './components/Culture.tsx';
import Story from './components/Story.tsx';
import Products, { type Filter } from './components/Products.tsx';
import Stores from './components/Store.tsx';
import Newsletter from './components/Newsletter.tsx';
import Footer from './components/Footer.tsx';
import ProductDrawer from './components/ProductDrawer.tsx';

export default function App() {
  const carousel = useCarouselState(models.length, 3);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [bag, setBag] = useState(0);
  const [filter, setFilter] = useState<Filter>('Todos');

  const overlay = menuOpen || searchOpen || productOpen;

  // trava o scroll com overlay aberto + ESC fecha
  useEffect(() => {
    document.body.style.overflow = overlay ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSearchOpen(false);
        setProductOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [overlay]);

  // recalcula posições de scroll quando imagens e fontes terminam de carregar
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts.ready.then(refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);

  return (
    <>
      <Header bag={bag} onMenu={() => setMenuOpen(true)} onSearch={() => setSearchOpen(true)} />
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <ProductDrawer model={models[carousel.index]} open={productOpen} onClose={() => setProductOpen(false)} onAdd={() => setBag((b) => b + 1)} />

      <main>
        <Hero carousel={carousel} paused={overlay} onOpenProduct={() => setProductOpen(true)} />
        <Marquee />
        <Collections onSelect={setFilter} />
        <Anatomy />
        <Materials />
        <Culture />
        <Story />
        <Products filter={filter} onFilter={setFilter} onAdd={() => setBag((b) => b + 1)} />
        <Stores />
        <Newsletter />
      </main>

      <Footer />
    </>
  );
}
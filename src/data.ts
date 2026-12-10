// ============================================================
// DADOS DO SITE
// Para trocar as imagens, substitua as URLs em `image`.
// Pode usar arquivos locais em /public, ex.: image: '/img/vertice.jpg'
// ============================================================

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export interface Model {
  name: string;
  image: string;
}

export type Category = 'Corrida' | 'Lifestyle' | 'Skate';

export interface Product {
  id: number;
  name: string;
  category: Category;
  color: string;
  price: number;
  image: string;
  tag?: string;
}

export interface Collection {
  name: Category;
  desc: string;
  image: string;
}

export interface Store {
  city: string;
  address: string;
  hours: string;
}

/** Modelos do carrossel principal (7, como na referência) */
export const models: Model[] = [
  { name: 'Nimbo', image: u('1542291026-7eec264c27ff') },
  { name: 'Pista Noturna', image: u('1549298916-b41d501d3772') },
  { name: 'Arranque', image: u('1606107557195-0e29a4b5b4aa') },
  { name: 'Vértice', image: u('1600185365483-26d7a4cc7519') },
  { name: 'Meridiano', image: u('1595950653106-6c9ebd614d3a') },
  { name: 'Zinco', image: u('1460353581641-37baddab0fa2') },
  { name: 'Contrapeso', image: u('1491553895911-0055eca6402d') },
];

export const collections: Collection[] = [
  { name: 'Corrida', desc: 'Amortecimento para longas distâncias', image: u('1608231387042-66d1773070a5', 1000) },
  { name: 'Lifestyle', desc: 'Silhuetas clássicas, materiais novos', image: u('1600269452121-4f2416e55c28', 1000) },
  { name: 'Skate', desc: 'Solado vulcanizado, lona reforçada', image: u('1525966222134-fcfa99b8ae77', 1000) },
];

export const products: Product[] = [
  { id: 1, name: 'Nimbo', category: 'Corrida', color: 'Vermelho', price: 799, image: u('1542291026-7eec264c27ff', 800), tag: 'Novo' },
  { id: 2, name: 'Pista Noturna', category: 'Corrida', color: 'Grafite', price: 899, image: u('1549298916-b41d501d3772', 800) },
  { id: 3, name: 'Arranque', category: 'Corrida', color: 'Branco', price: 699, image: u('1606107557195-0e29a4b5b4aa', 800) },
  { id: 4, name: 'Vértice', category: 'Lifestyle', color: 'Areia', price: 649, image: u('1600185365483-26d7a4cc7519', 800), tag: 'Mais vendido' },
  { id: 5, name: 'Meridiano', category: 'Lifestyle', color: 'Off-white', price: 589, image: u('1595950653106-6c9ebd614d3a', 800) },
  { id: 6, name: 'Zinco', category: 'Lifestyle', color: 'Multicolor', price: 749, image: u('1460353581641-37baddab0fa2', 800) },
  { id: 7, name: 'Contrapeso', category: 'Skate', color: 'Preto', price: 459, image: u('1525966222134-fcfa99b8ae77', 800) },
  { id: 8, name: 'Calçada', category: 'Skate', color: 'Cru', price: 429, image: u('1514989940723-e8e51635b782', 800), tag: 'Novo' },
];

export const stores: Store[] = [
  { city: 'São Paulo', address: 'Rua Oscar Freire, 1120 — Jardins', hours: 'Seg–Sáb 10h–21h' },
  { city: 'Rio de Janeiro', address: 'Rua Visconde de Pirajá, 414 — Ipanema', hours: 'Seg–Sáb 10h–20h' },
  { city: 'Fortaleza', address: 'Av. Dom Luís, 500 — Aldeota', hours: 'Seg–Sáb 10h–22h' },
  { city: 'Belo Horizonte', address: 'Rua Fernandes Tourinho, 315 — Savassi', hours: 'Seg–Sáb 10h–20h' },
  { city: 'Porto Alegre', address: 'Rua Padre Chagas, 230 — Moinhos', hours: 'Seg–Sáb 10h–20h' },
];
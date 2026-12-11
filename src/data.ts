// ============================================================
// DADOS DO SITE
// Para trocar as imagens, substitua as URLs em `image`.
// Pode usar arquivos locais em /public, ex.: image: '/img/vertice.jpg'
// ============================================================

export const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const u = unsplash;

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

export interface Model {
  name: string;
  image: string;
  /** produto da loja correspondente (para preço, cor e categoria) */
  productId: number;
  /** cor de fundo da página quando o modelo está em destaque (sutil) */
  tone: string;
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

export const products: Product[] = [
  { id: 1, name: 'Nimbo', category: 'Corrida', color: 'Vermelho', price: 799, image: u('1542291026-7eec264c27ff', 900), tag: 'Novo' },
  { id: 2, name: 'Pista Noturna', category: 'Corrida', color: 'Grafite', price: 899, image: u('1549298916-b41d501d3772', 900) },
  { id: 3, name: 'Arranque', category: 'Corrida', color: 'Branco', price: 699, image: u('1606107557195-0e29a4b5b4aa', 900) },
  { id: 4, name: 'Vértice', category: 'Lifestyle', color: 'Areia', price: 649, image: u('1600185365483-26d7a4cc7519', 900), tag: 'Mais vendido' },
  { id: 5, name: 'Meridiano', category: 'Lifestyle', color: 'Off-white', price: 589, image: u('1595950653106-6c9ebd614d3a', 900) },
  { id: 6, name: 'Zinco', category: 'Lifestyle', color: 'Multicolor', price: 749, image: u('1460353581641-37baddab0fa2', 900) },
  { id: 7, name: 'Contrapeso', category: 'Skate', color: 'Preto', price: 459, image: u('1525966222134-fcfa99b8ae77', 900) },
  { id: 8, name: 'Calçada', category: 'Skate', color: 'Cru', price: 429, image: u('1514989940723-e8e51635b782', 900), tag: 'Novo' },
];

/** Modelos do carrossel principal (7, como na referência) */
export const models: Model[] = [
  { name: 'Nimbo', productId: 1, tone: '#1a1211', image: u('1542291026-7eec264c27ff') },
  { name: 'Pista Noturna', productId: 2, tone: '#0f1217', image: u('1549298916-b41d501d3772') },
  { name: 'Arranque', productId: 3, tone: '#121212', image: u('1606107557195-0e29a4b5b4aa') },
  { name: 'Vértice', productId: 4, tone: '#17140f', image: u('1600185365483-26d7a4cc7519') },
  { name: 'Meridiano', productId: 5, tone: '#121212', image: u('1595950653106-6c9ebd614d3a') },
  { name: 'Zinco', productId: 6, tone: '#0f1413', image: u('1460353581641-37baddab0fa2') },
  { name: 'Contrapeso', productId: 7, tone: '#0d0d0d', image: u('1491553895911-0055eca6402d') },
];

export const productOf = (m: Model) => products.find((p) => p.id === m.productId)!;

export const collections: Collection[] = [
  { name: 'Corrida', desc: 'Amortecimento para longas distâncias', image: u('1608231387042-66d1773070a5', 1100) },
  { name: 'Lifestyle', desc: 'Silhuetas clássicas, materiais novos', image: u('1600269452121-4f2416e55c28', 1100) },
  { name: 'Skate', desc: 'Solado vulcanizado, lona reforçada', image: u('1525966222134-fcfa99b8ae77', 1100) },
];

/** 02 — Detalhes do produto (anatomia do modelo em destaque) */
export const anatomy = {
  model: 'Vértice',
  image: u('1600185365483-26d7a4cc7519', 1800),
  parts: [
    { title: 'Cabedal', text: 'Malha técnica com 72% de fios reciclados. Respira no calor, segura o pé na curva.', origin: '35% 30%' },
    { title: 'Entressola', text: 'Espuma de 3ª geração: 87% de retorno de energia e 18% menos peso.', origin: '55% 70%' },
    { title: 'Solado', text: 'Borracha com desenho de tração urbana, testado em 1,2 milhão de quilômetros.', origin: '65% 90%' },
  ],
};

/** 03 — Materiais */
export const materials = [
  { name: 'Malha reciclada', text: 'Fios de garrafas PET recuperadas.', image: u('1556906781-9a412961c28c', 1200) },
  { name: 'Borracha natural', text: 'Solados com látex de origem certificada.', image: u('1552346154-21d32810aba3', 1200) },
  { name: 'Espuma biobaseada', text: 'Entressola com cana-de-açúcar na fórmula.', image: u('1608231387042-66d1773070a5', 1200) },
  { name: 'Lona orgânica', text: 'Algodão sem pesticidas na linha Skate.', image: u('1525966222134-fcfa99b8ae77', 1200) },
];

/** 04 — Cultura */
export const culture = {
  images: [u('1491553895911-0055eca6402d', 1200), u('1514989940723-e8e51635b782', 1000), u('1460353581641-37baddab0fa2', 1000)],
};

export const stores: Store[] = [
  { city: 'São Paulo', address: 'Rua Oscar Freire, 1120 — Jardins', hours: 'Seg–Sáb 10h–21h' },
  { city: 'Rio de Janeiro', address: 'Rua Visconde de Pirajá, 414 — Ipanema', hours: 'Seg–Sáb 10h–20h' },
  { city: 'Fortaleza', address: 'Av. Dom Luís, 500 — Aldeota', hours: 'Seg–Sáb 10h–22h' },
  { city: 'Belo Horizonte', address: 'Rua Fernandes Tourinho, 315 — Savassi', hours: 'Seg–Sáb 10h–20h' },
  { city: 'Porto Alegre', address: 'Rua Padre Chagas, 230 — Moinhos', hours: 'Seg–Sáb 10h–20h' },
];
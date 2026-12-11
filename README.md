# Alto Passo — Landing Page

Landing page e vitrine editorial para a **Alto Passo**, marca de tênis urbanos desenhados para a cidade. O projeto apresenta uma experiência de página única focada em tipografia marcante, contraste entre tons escuros (`#121212`) e claro (`#f1f0ec`), carrossel interativo de modelos e catálogo filtrável por linha.

## Funcionalidades

- **Carrossel Hero Interativo (`HeroCarousel`)**: exibição circular de 7 modelos em destaque, com layout responsivo (`desktop`, `tablet`, `mobile`), autoplay de 6 segundos (respeitando `prefers-reduced-motion`), navegação por setas do teclado e suporte a arraste/swipe.
- **Cabeçalho, Menu e Busca (`Header`, `MenuOverlay`, `SearchOverlay`)**: barra fixa com transição ao rolar a página, menu em tela cheia, busca em tempo real por nome, cor ou categoria e contador de itens na sacola.
- **Faixa Contínua (`Marquee`)**: ticker horizontal com informações comerciais e sazonais.
- **Sobre a Marca (`About`)**: manifesto e indicadores institucionais (`/01 — Sobre nós`).
- **Coleções e Catálogo (`Collections`, `Products`)**: apresentação das linhas **Corrida**, **Lifestyle** e **Skate**, integrada aos filtros da loja (`/03 — Produtos`) e adição à sacola.
- **Destaque de Tecnologia (`Feature`)**: seção dedicada ao laboratório e à espuma de 3ª geração.
- **Lojas Físicas e Newsletter (`Store`, `Newsletter`, `Footer`)**: listagem de endereços e horários em cinco capitais brasileiras, cadastro de e-mail para lançamentos e rodapé institucional.

## Tecnologias

- [React](https://react.dev/) 19 + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) 8 (com React Compiler via `babel-plugin-react-compiler`)
- [Tailwind CSS](https://tailwindcss.com/) v4 (`@tailwindcss/vite`)
- Tipografia: `Inter Tight` e `IBM Plex Mono` (Google Fonts)
- Animações via CSS transitions/keyframes e `IntersectionObserver` (`Reveal`)
- [ESLint](https://eslint.org/) para padronização de código

## Estrutura do Projeto

```text
├── public/               # Favicons, ícones PWA e site.webmanifest
├── src/
│   ├── components/       # Seções da landing page e overlays de navegação/busca
│   ├── hooks/            # Hook de breakpoint responsivo (useBreakpoint.ts)
│   ├── App.tsx           # Composição das seções e estado global (menu, busca, filtro, sacola)
│   ├── data.ts           # Catálogo de modelos, coleções, produtos e lojas
│   ├── index.css         # Tema Tailwind, animações e utilitários CSS
│   ├── main.tsx          # Ponto de entrada da aplicação
│   └── utils.ts          # Formatação de moeda (BRL) e numeração
├── index.html            # Metadados, fontes e root HTML
└── package.json          # Dependências e scripts npm
```

## Como Executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão LTS recomendada)
- `npm`

### Instalação e desenvolvimento

```bash
npm install
npm run dev
```

### Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento do Vite |
| `npm run build` | Executa a checagem de tipos (`tsc -b`) e gera o build de produção |
| `npm run lint` | Executa o ESLint em todo o projeto |
| `npm run preview` | Sobe um servidor local para pré-visualizar o build gerado em `dist/` |

## Personalização de Conteúdo

Os dados exibidos na página — modelos do carrossel, coleções, produtos e endereços das lojas — estão centralizados em [`src/data.ts`](src/data.ts). Para substituir as imagens externas por arquivos locais, adicione os assets em `public/` e atualize os caminhos no respectivo objeto.

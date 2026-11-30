
# NEXUS ARCADE

Catálogo de jogos **somente front-end**, criado como projeto acadêmico. Não há backend, banco de dados, login, carrinho ou checkout: todos os jogos vêm de um arquivo mock local e as interações do usuário são guardadas no `localStorage`.

Os títulos, gêneros, plataformas, anos e desenvolvedoras do catálogo são reais. Notas, preços, requisitos e reviews são fictícios, criados apenas para o exercício. Os jogos citados pertencem aos seus respectivos donos.

A identidade visual é **neon gamer**: fundo em grade, cortes angulares, tipografia condensada e acentos ciano, lima e magenta. O tema escuro é o padrão e pode ser alternado no header.

## Como rodar

Pré-requisito: Node.js 18 ou superior.

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal (normalmente `http://localhost:5173`).

Para validar a versão de produção:

```bash
npm run build
npm run preview
```

## Funcionalidades

- **Home**: hero com jogo em destaque, seções “Em alta”, “Lançamentos” e “Clássicos”, atalhos por gênero e CTA para o quiz.
- **Catálogo**: 24 jogos com busca por texto, filtros de gênero, plataforma, faixa de preço e nota mínima, quatro ordenações, contador de resultados e estado vazio.
- **Detalhe do jogo**: capa e galeria local, ficha técnica, requisitos mínimos, barras dos quatro critérios, lista de reviews e formulário que publica avaliações na hora.
- **Lista de desejos**: favoritos com remoção individual e total estimado dos preços.
- **Comparador**: seleção de 2 ou 3 jogos e comparação lado a lado de preço, nota, ano, gêneros, plataformas e notas por critério.
- **Quiz “Qual jogo jogar hoje?”**: 4 perguntas sobre humor, tempo, estilo e companhia; recomenda 3 jogos do mock com base em tags e gêneros.
- **Sobre** (`/sobre`): apresentação do projeto, da dupla, das tecnologias e dos jogos favoritos.
- **Tema claro/escuro**, persistido no `localStorage`.
- **Acessibilidade básica**: navegação por teclado, foco visível, rótulos nos formulários, `alt` nas imagens, `aria-live` nos contadores, `aria-pressed` nos botões de estado e suporte a `prefers-reduced-motion`.
- **Skeletons** durante o carregamento simulado dos dados e transições suaves nos cards.

## Persistência (localStorage)

| Chave | Conteúdo |
| --- | --- |
| `nexus:theme` | `dark` ou `light` |
| `nexus:v2:favorites` | IDs dos jogos favoritados |
| `nexus:v2:compare` | IDs dos jogos no comparador (máximo 3) |
| `nexus:v2:reviews:<id>` | Reviews criadas pelo usuário para aquele jogo |

As chaves usam o prefixo `v2` porque o catálogo trocou os jogos fictícios por jogos reais. IDs antigos são ignorados em vez de apontar para o jogo errado. Para limpar tudo, use as ferramentas de desenvolvedor do navegador ou a opção “Limpar dados do site”.

## Estrutura de pastas

```txt
src/
├── main.jsx              # ponto de entrada do React
├── App.jsx               # providers e rotas
├── index.css             # variáveis de tema, componentes utilitários e animações
├── data/
│   └── games.js          # 24 jogos, reviews, gêneros e plataformas
├── hooks/
│   ├── useLocalStorage.js
│   ├── useTheme.jsx
│   ├── useFavorites.jsx
│   ├── useCompare.jsx
│   ├── useGames.jsx
│   ├── useFilters.js
│   └── useReviews.js
├── utils/
│   ├── artwork.js        # geração das capas/galerias em SVG
│   ├── format.js         # moeda, data e cor da nota
│   └── quiz.js           # perguntas e cálculo das recomendações
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── Layout.jsx
│   ├── GameCard.jsx
│   ├── FilterBar.jsx
│   ├── RatingBar.jsx
│   ├── ScoreBadge.jsx
│   ├── ReviewList.jsx
│   ├── ReviewForm.jsx
│   ├── Skeleton.jsx
│   ├── EmptyState.jsx
│   ├── SectionHeading.jsx
│   ├── GenreTile.jsx
│   └── CompareTray.jsx
└── pages/
    ├── Home.jsx
    ├── Catalog.jsx
    ├── GameDetail.jsx
    ├── Wishlist.jsx
    ├── Compare.jsx
    ├── Quiz.jsx
    ├── About.jsx
    └── NotFound.jsx
```

## Decisões de implementação

- As imagens são **SVGs gerados em memória** por `src/utils/artwork.js`. Cada jogo recebe uma paleta e quatro composições (capa + 3 imagens de galeria), então não existem links externos que possam quebrar.
- `src/hooks/useGames.jsx` simula uma requisição com `setTimeout` para que os skeletons sejam visíveis, sem introduzir uma biblioteca de dados.
- `useFavorites`, `useCompare` e `useTheme` usam Context API para compartilhar estado entre header, cards e páginas sem prop drilling.
- O mock é a única fonte de dados; reviews do usuário são mescladas às reviews originais em `useReviews`, sem alterar `games.js`.

## Melhorias futuras

- Paginação ou carregamento incremental no catálogo.
- Ordenação por popularidade e filtro por desenvolvedora/plataforma combinados.
- Gráfico comparativo com radar dos critérios.
- Exportar/importar a lista de desejos em JSON.
- Testes unitários dos hooks de filtro e do cálculo do quiz.


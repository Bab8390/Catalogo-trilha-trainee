# KeyMaster — catálogo interativo de jogos

O KeyMaster é um catálogo de chaves de jogos digitais, inspirado em marketplaces como a Eneba. O Simon Keymaster é o mascote. O front-end (React + Vite) consome a **API Simon Games** (Node + Express, dataset da Steam com 17.304 jogos) e mostra um grid com busca, filtros, ordenação e paginação.

## Como rodar

1. Suba a API (pasta `api` do projeto Simon Games), que roda em `http://localhost:3000`:
   ```bash
   cd api
   npm install
   npm run dev
   ```
2. Em outro terminal, nesta pasta:
   ```bash
   npm install
   npm run dev
   ```
3. Abra http://localhost:5173.

Para usar uma API em outro endereço, copie `.env.example` para `.env` e ajuste `VITE_API_URL`.

## Como o site usa a API

| Tela | Chamada |
| :--- | :--- |
| Home (maiores descontos) | `GET /games?sort=discount:desc&pag=1&pag-size=8` |
| Home (mais bem avaliados) | `GET /games?sort=metacritic_score:desc&pag=1&pag-size=4` |
| Catálogo | `GET /games` com os filtros abaixo, `pag` e `pag-size=12` |
| Detalhes do jogo | `GET /games/:id` |
| Jogos relacionados | `GET /games?genres=<gênero>&sort=recommendations:desc&pag-size=5` |

Filtros do catálogo (`src/api.js`, função `buildGamesQuery`):

| Interface | Parâmetro da API |
| :--- | :--- |
| Busca no cabeçalho | `name` |
| Plataforma (Windows, Mac, Linux) | `platforms` |
| Gênero | `genres` |
| Preço: grátis / abaixo de US$ 10, 30 ou 60 | `price_eq=0` / `price_lt` |
| Metacritic: 70, 80 ou 90 ou mais | `metacritic_score_gt` |
| Ordenar por | `sort=campo:asc` ou `campo:desc` |
| Paginação | `pag` e `pag-size` |

## Estrutura
- `src/api.js` acesso à API (`fetchGames`, `fetchGame`, `buildGamesQuery`).
- `src/format.js` formatação de preço, desconto e listas.
- `src/hooks/useGames.js` carrega uma página de jogos quando os filtros ou a página mudam, com estados loading, success e error.
- `src/hooks/useGame.js` carrega um jogo pelo id.
- `src/components/` Header, Filters, GameGrid, GameCard, Pagination, Catalog, Checkout, Footer, Home, Logo, GameDetail.

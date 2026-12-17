# Chave — catálogo interativo de jogos - KeyMaster

O KeyMaster é um catálogo de chaves de jogos digitais, foi inspirado no estilo de marketplaces, sendo o principal exemplo a plataforma Eneba. O Simon KeyMaster é o mascote. Ao abrir a página, o React busca os jogos na API local e mostra um grid com busca, filtros e ordenação.

## Como rodar
```bash
npm install
npm start        # sobe a API (porta 3001) e o Vite (porta 5173)
```
Abra http://localhost:5173. Para rodar separado: `npm run server` e, em outro terminal, `npm run dev`.

## Estrutura
- `server/` API Express: `GET /api/games` (search, platform, genre, sort) e `GET /api/filters`. Os dados ficam em `games.json`.
- `src/api.js` funções de acesso à API.
- `src/hooks/useGames.js` carrega os jogos ao abrir e quando os filtros mudam, com estados loading, success e error.
- `src/components/` Header, Filters, GameGrid, GameCard, Catalog, Checkout, Footer, Home, Logo, GameDetail.


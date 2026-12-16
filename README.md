# Chave — catálogo interativo de jogos (React + Vite + API local)

Catálogo de chaves de jogos digitais, foi inspirado no estilo de marketplaces, meu principal exemplo foi a plataforma Eneba. Ao abrir a página, o React busca os jogos na API local e mostra um grid com busca, filtros e ordenação. Os dados são de exemplo.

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
- `src/components/` Header, Filters, GameGrid, GameCard.

## Para trocar o negócio
Edite `server/games.json` e os textos em `src/App.jsx` e `src/components/`.

import http from 'node:http'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { loadGames, queryGames, HttpError } from './src/gamesService.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const csvPath = process.env.GAMES_CSV || path.join(here, 'data', 'games.csv')
const PORT = process.env.PORT || 3000

let games
try {
  console.log('Carregando', csvPath, '...')
  games = loadGames(csvPath)
} catch (err) {
  console.error('\nNão foi possível iniciar a API:\n' + err.message)
  process.exit(1)
}

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(body))
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  res.setHeader('Access-Control-Expose-Headers', 'X-Total-Count, X-Page, X-Page-Size, X-Total-Pages')
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end() }
  if (req.method !== 'GET') return send(res, 405, { error: 'Método não permitido.' })

  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`)
  const pathname = url.pathname.replace(/\/+$/, '') || '/'

  try {
    if (pathname === '/') {
      return send(res, 200, {
        message: 'Bem-vindo à API Simon Games',
        total_games: games.length,
        examples: [
          '/games',
          '/games?name=Portal',
          '/games?genres=RPG&price_lt=20&sort=metacritic_score:desc&pag=1&pag-size=12',
          '/games/1',
        ],
      })
    }

    if (pathname === '/games') {
      const { items, total, page, pageSize, totalPages } = queryGames(games, url.searchParams)
      res.setHeader('X-Total-Count', total)
      res.setHeader('X-Page', page)
      res.setHeader('X-Page-Size', pageSize)
      res.setHeader('X-Total-Pages', totalPages)
      return send(res, 200, items)
    }

    const match = pathname.match(/^\/games\/(\d+)$/)
    if (match) {
      const game = games[Number(match[1]) - 1]
      return game ? send(res, 200, game) : send(res, 404, { error: 'Jogo não encontrado.' })
    }

    return send(res, 404, { error: 'Rota não encontrada.' })
  } catch (err) {
    if (err instanceof HttpError) return send(res, err.status, { error: err.message })
    console.error(err)
    return send(res, 500, { error: 'Erro interno do servidor.' })
  }
})

server.on('error', (err) => {
  console.error(err.code === 'EADDRINUSE' ? `A porta ${PORT} já está em uso. Feche o outro programa ou use PORT=3001.` : err)
  process.exit(1)
})
server.listen(PORT, () => {
  console.log(`API Simon Games rodando em http://localhost:${PORT} (${games.length} jogos)`)
})

import express from 'express'
import cors from 'cors'
import { readFileSync } from 'node:fs'

const games = JSON.parse(readFileSync(new URL('./games.json', import.meta.url), 'utf-8'))
const app = express()
app.use(cors())

// GET /api/games?search=&platform=&genre=&sort=price-asc|price-desc|discount|title
app.get('/api/games', (req, res) => {
  const { search = '', platform = '', genre = '', sort = 'discount' } = req.query
  const term = String(search).trim().toLowerCase()
  const discount = (g) => 1 - g.price / g.oldPrice

  let list = games.filter(
    (g) =>
      (!term || g.title.toLowerCase().includes(term)) &&
      (!platform || g.platform === platform) &&
      (!genre || g.genre === genre)
  )

  const sorters = {
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    title: (a, b) => a.title.localeCompare(b.title),
    discount: (a, b) => discount(b) - discount(a),
  }
  list = [...list].sort(sorters[sort] || sorters.discount)

  // atraso pequeno para você ver o estado de carregamento durante o desenvolvimento
  setTimeout(() => res.json(list), 400)
})

// GET /api/filters -> opções para os filtros
app.get('/api/filters', (_req, res) => {
  res.json({
    platforms: [...new Set(games.map((g) => g.platform))].sort(),
    genres: [...new Set(games.map((g) => g.genre))].sort(),
  })
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`API rodando em http://localhost:${PORT}`))

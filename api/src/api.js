// Camada de acesso à API Simon Games (Node + Express, rota /games).
// Contrato: ver README da API (filtros de texto, _gt/_lt/_eq, sort=campo:asc|desc, pag e pag-size).
export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '')
export const PAGE_SIZE = 12

async function request(path, signal) {
  const res = await fetch(`${API_URL}${path}`, { signal })
  if (!res.ok) {
    let detail = ''
    try {
      detail = (await res.json()).error || ''
    } catch {
      // resposta sem JSON
    }
    const err = new Error(detail || `Falha ao carregar (${res.status})`)
    err.status = res.status
    throw err
  }
  return res
}

// Converte os filtros da interface nos parâmetros da API.
export function buildGamesQuery(filters = {}, pageSize = PAGE_SIZE) {
  const { search, platform, genre, price, score, sort, page = 1 } = filters
  const params = new URLSearchParams()
  if (search?.trim()) params.set('name', search.trim())
  if (platform) params.set('platforms', platform)
  if (genre) params.set('genres', genre)
  if (price === '0') params.set('price_eq', '0')
  else if (price) params.set('price_lt', price)
  if (score) params.set('metacritic_score_gt', String(Number(score) - 1))
  if (sort) params.set('sort', sort)
  params.set('pag', String(page))
  params.set('pag-size', String(pageSize))
  return params.toString()
}

// O array de jogos vem direto no JSON; os totais vêm nos headers X-*.
export async function fetchGames(filters, pageSize, signal) {
  const res = await request(`/games?${buildGamesQuery(filters, pageSize)}`, signal)
  const games = await res.json()
  const header = (name, fallback) => {
    const value = Number(res.headers.get(name))
    return Number.isFinite(value) && value > 0 ? value : fallback
  }
  return {
    games,
    total: header('X-Total-Count', games.length),
    page: header('X-Page', filters?.page || 1),
    totalPages: header('X-Total-Pages', 1),
  }
}

export async function fetchGame(id, signal) {
  const res = await request(`/games/${id}`, signal)
  return res.json()
}

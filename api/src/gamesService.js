import { readFileSync, existsSync } from 'node:fs'
import { parseCsv } from './csv.js'

const NUMERIC_OPS = ['gt', 'lt', 'eq']
const RESERVED = new Set(['sort', 'pag', 'pag-size'])

const toNumber = (v) => (v === '' || v == null || Number.isNaN(Number(v)) ? null : Number(v))
const toBool = (v) => String(v).trim().toLowerCase() === 'true'

// Converte uma linha do CSV no objeto devolvido pela API.
function normalize(row, id) {
  const year = (row['Release date'].match(/\d{4}/) || [null])[0]
  const windows = toBool(row.Windows)
  const mac = toBool(row.Mac)
  const linux = toBool(row.Linux)
  const metacritic = toNumber(row['Metacritic score'])
  return {
    id,
    app_id: toNumber(row.AppID),
    name: row.Name,
    release_date: row['Release date'],
    release_year: year ? Number(year) : null,
    estimated_owners: row['Estimated owners'],
    peak_ccu: toNumber(row['Peak CCU']),
    required_age: toNumber(row['Required age']),
    price: toNumber(row.Price),
    discount: toNumber(row.Discount),
    dlc_count: toNumber(row['DLC count']),
    about_the_game: row['About the game'],
    supported_languages: row['Supported languages'],
    header_image: row['Header image'],
    website: row.Website,
    windows,
    mac,
    linux,
    platforms: [windows && 'Windows', mac && 'Mac', linux && 'Linux'].filter(Boolean),
    metacritic_score: metacritic ? metacritic : null, // 0 = sem avaliação
    positive: toNumber(row.Positive),
    negative: toNumber(row.Negative),
    achievements: toNumber(row.Achievements),
    recommendations: toNumber(row.Recommendations),
    average_playtime_forever: toNumber(row['Average playtime forever']),
    developers: row.Developers,
    publishers: row.Publishers,
    categories: row.Categories,
    genres: row.Genres,
    tags: row.Tags,
    discount_label: undefined,
  }
}

export function loadGames(csvPath) {
  if (!existsSync(csvPath)) {
    throw new Error(`Arquivo não encontrado: ${csvPath}\nCopie o games.csv para a pasta api/data/ (api/data/games.csv).`)
  }
  const rows = parseCsv(readFileSync(csvPath, 'utf-8'))
  const header = rows.shift().map((h) => h.replace(/^\uFEFF/, '').trim())
  return rows
    .filter((r) => r.length === header.length)
    .map((r, i) => {
      const row = Object.fromEntries(header.map((h, idx) => [h, r[idx]]))
      const game = normalize(row, i + 1)
      delete game.discount_label
      return game
    })
}

class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

const textOf = (value) => (Array.isArray(value) ? value.join(',') : String(value ?? ''))

// Filtros (texto parcial sem diferenciar maiúsculas; numéricos _gt/_lt/_eq), ordenação e paginação.
export function queryGames(games, params) {
  let list = games

  for (const [key, value] of params) {
    if (RESERVED.has(key)) continue
    const m = key.match(/^(.+)_(gt|lt|eq)$/)
    if (m && NUMERIC_OPS.includes(m[2]) && typeof games[0]?.[m[1]] !== 'string') {
      const [, field, op] = m
      if (value.trim() === '' || Number.isNaN(Number(value))) {
        throw new HttpError(400, `Valor inválido para "${key}": envie um número.`)
      }
      const n = Number(value)
      list = list.filter((g) => {
        const v = g[field]
        if (typeof v !== 'number') return false
        return op === 'gt' ? v > n : op === 'lt' ? v < n : v === n
      })
    } else if (key in games[0] && value !== '') {
      const term = value.toLowerCase()
      list = list.filter((g) => textOf(g[key]).toLowerCase().includes(term))
    }
  }

  const sort = params.get('sort')
  if (sort) {
    const [field, dir = 'asc'] = sort.split(':')
    if (!(field in games[0])) throw new HttpError(400, `Campo de ordenação inválido: "${field}".`)
    if (!['asc', 'desc'].includes(dir)) throw new HttpError(400, 'Use sort=campo:asc ou sort=campo:desc.')
    const sign = dir === 'desc' ? -1 : 1
    list = [...list].sort((a, b) => {
      const x = a[field]
      const y = b[field]
      const xNull = x == null || x === ''
      const yNull = y == null || y === ''
      if (xNull || yNull) return xNull === yNull ? 0 : xNull ? 1 : -1 // null sempre no fim
      return (x > y ? 1 : x < y ? -1 : 0) * sign
    })
  }

  const parsePositive = (name, fallback) => {
    const raw = params.get(name)
    if (raw == null || raw === '') return fallback
    const n = Number(raw)
    if (!Number.isInteger(n) || n < 1) throw new HttpError(400, `"${name}" deve ser um inteiro maior que zero.`)
    return n
  }
  const page = parsePositive('pag', 1)
  const pageSize = parsePositive('pag-size', 20)
  const totalPages = Math.max(1, Math.ceil(list.length / pageSize))

  return {
    items: list.slice((page - 1) * pageSize, page * pageSize),
    total: list.length,
    page,
    pageSize,
    totalPages,
  }
}

export { HttpError }

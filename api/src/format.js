// Preços da API vêm em dólar (USD).
const usd = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'USD' })
const int = new Intl.NumberFormat('pt-BR')

export const formatPrice = (value) => usd.format(value)
export const formatInt = (value) => int.format(value)

// Texto do preço de um jogo: "Grátis", "US$ 9,99" ou "Sem preço" (price null).
export const priceLabel = (game) => (game.price == null ? 'Sem preço' : game.price === 0 ? 'Grátis' : usd.format(game.price))
export const hasPrice = (game) => game.price != null

// `price` já é o valor com desconto; `discount` é o percentual aplicado.
export const discountOf = (game) => {
  const d = Math.round(Number(game.discount) || 0)
  return Math.min(Math.max(d, 0), 100)
}
// Com 100% de desconto não há como recuperar o preço original, então não mostramos o preço riscado.
export const oldPriceOf = (game) => {
  const d = discountOf(game)
  return d > 0 && d < 100 && game.price > 0 ? game.price / (1 - d / 100) : null
}

// Campos de lista chegam como string separada por vírgula ("Action,Indie") ou como array.
export const asList = (value) => {
  if (Array.isArray(value)) return value
  if (typeof value !== 'string') return []
  return value.split(',').map((s) => s.trim()).filter(Boolean)
}

// Cor de fundo estável para a capa enquanto a imagem carrega (ou se falhar).
export const hueOf = (id) => (Number(id) * 47) % 360

export const stripHtml = (text = '') => String(text).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()

export const positivePct = (game) => {
  const total = (game.positive || 0) + (game.negative || 0)
  return total > 0 ? Math.round((game.positive / total) * 100) : null
}

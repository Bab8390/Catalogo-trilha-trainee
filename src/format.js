const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
export const formatPrice = (value) => brl.format(value)
export const discountOf = (game) => Math.round((1 - game.price / game.oldPrice) * 100)

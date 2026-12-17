import { useState } from 'react'
import { formatPrice, priceLabel, hasPrice, discountOf, oldPriceOf, asList, hueOf } from '../format.js'

export default function GameCard({ game, inCart, onAdd, index = 0 }) {
  const [imageFailed, setImageFailed] = useState(false)
  const showImage = game.header_image && !imageFailed
  const hue = hueOf(game.id)
  // Fundo em gradiente: aparece enquanto a imagem carrega e quando ela não existe ou falha.
  const cover = { background: `linear-gradient(135deg, hsl(${hue}, 70%, 35%), hsl(${hue}, 80%, 15%))` }
  const discount = discountOf(game)
  const oldPrice = oldPriceOf(game)
  const genres = asList(game.genres).slice(0, 2).join(', ')
  const meta = [genres, game.release_year].filter(Boolean).join(' · ')
  const platforms = asList(game.platforms).join(' · ')

  return (
    <article className="card" style={{ '--i': Math.min(index, 12) }}>
      <div className="cover" style={cover}>
        {showImage ? (
          <img src={game.header_image} alt={`Capa de ${game.name}`} loading="lazy" onError={() => setImageFailed(true)} />
        ) : (
          <span className="fallback-title">{game.name}</span>
        )}
        {discount > 0 && <span className="badge">-{discount}%</span>}
        {game.metacritic_score != null && <span className="score" title="Nota no Metacritic">{game.metacritic_score}</span>}
        {platforms && <span className="platform">{platforms}</span>}
      </div>
      <div className="info">
        <h2 className="name">
          <a className="card-link" href={`#/jogo/${game.id}`}>{game.name}</a>
        </h2>
        <p className="meta">{meta || 'Sem informações de gênero'}</p>
        <div className="prices">
          {oldPrice && <s>{formatPrice(oldPrice)}</s>}
          <strong>{priceLabel(game)}</strong>
        </div>
        <button className="btn" onClick={() => onAdd(game)} disabled={inCart || !hasPrice(game)}>
          {inCart ? 'No carrinho' : hasPrice(game) ? 'Adicionar ao carrinho' : 'Indisponível'}
        </button>
      </div>
    </article>
  )
}

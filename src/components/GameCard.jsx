import { useState } from 'react'
import { formatPrice, discountOf } from '../format.js'

export default function GameCard({ game, inCart, onAdd, index = 0 }) {
  const [imageFailed, setImageFailed] = useState(false)
  const showImage = game.image && !imageFailed
  // Fundo em gradiente: aparece enquanto a imagem carrega e quando ela não existe ou falha.
  const cover = { background: `linear-gradient(135deg, hsl(${game.hue}, 70%, 35%), hsl(${game.hue}, 80%, 15%))` }

  return (
    <article className="card" style={{ '--i': Math.min(index, 12) }}>
      <div className="cover" style={cover}>
        {showImage ? (
          <img src={game.image} alt={`Capa de ${game.title}`} loading="lazy" onError={() => setImageFailed(true)} />
        ) : (
          <span className="fallback-title">{game.title}</span>
        )}
        <span className="badge">-{discountOf(game)}%</span>
        <span className="platform">{game.platform}</span>
      </div>
      <div className="info">
        <h2 className="name">
          <a className="card-link" href={`#/jogo/${game.id}`}>{game.title}</a>
        </h2>
        <p className="meta">
          {game.genre} · {game.region}
        </p>
        <div className="prices">
          <s>{formatPrice(game.oldPrice)}</s>
          <strong>{formatPrice(game.price)}</strong>
        </div>
        <button className="btn" onClick={() => onAdd(game)} disabled={inCart}>
          {inCart ? 'No carrinho' : 'Adicionar ao carrinho'}
        </button>
      </div>
    </article>
  )
}

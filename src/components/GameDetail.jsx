import { useState } from 'react'
import { useGame } from '../hooks/useGame.js'
import { useGames } from '../hooks/useGames.js'
import { formatPrice, discountOf } from '../format.js'
import GameCard from './GameCard.jsx'

function Related({ game, cart, onAdd }) {
  const { games, status } = useGames({ search: '', platform: '', genre: game.genre, sort: 'discount' })
  const others = games.filter((g) => g.id !== game.id).slice(0, 4)
  if (status !== 'success' || others.length === 0) return null
  return (
    <section className="section">
      <h2 className="section-title">Mais jogos de {game.genre}</h2>
      <div className="grid">
        {others.map((g, i) => (
          <GameCard key={g.id} index={i} game={g} inCart={cart.some((c) => c.id === g.id)} onAdd={onAdd} />
        ))}
      </div>
    </section>
  )
}

export default function GameDetail({ id, cart, onAdd }) {
  const { game, status, retry } = useGame(id)
  const [imageFailed, setImageFailed] = useState(false)

  if (status === 'loading') return <div className="detail"><div className="skeleton detail-skel" aria-busy="true" /></div>
  if (status !== 'success') {
    return (
      <div className="state">
        <p>{status === 'notfound' ? 'Esse jogo não foi encontrado.' : 'Não foi possível carregar o jogo. Confira se o servidor está rodando.'}</p>
        {status === 'error' ? <button className="btn" onClick={retry}>Tentar de novo</button> : <a className="btn" href="#/catalogo">Voltar ao catálogo</a>}
      </div>
    )
  }

  const inCart = cart.some((g) => g.id === game.id)
  const cover = { background: `linear-gradient(135deg, hsl(${game.hue}, 70%, 35%), hsl(${game.hue}, 80%, 15%))` }
  const showImage = game.image && !imageFailed
  const buyNow = () => {
    onAdd(game)
    window.location.hash = '#/carrinho'
  }

  return (
    <>
      <a href="#/catalogo" className="link back">← Voltar ao catálogo</a>
      <div className="detail">
        <div className="detail-cover" style={cover}>
          {showImage ? (
            <img src={game.image} alt={`Capa de ${game.title}`} onError={() => setImageFailed(true)} />
          ) : (
            <span className="fallback-title">{game.title}</span>
          )}
        </div>
        <div className="detail-info">
          <span className="pill">{game.platform}</span>
          <h1>{game.title}</h1>
          <p className="detail-sub">{game.genre} · Região {game.region}</p>
          <div className="detail-price">
            <span className="badge-inline">-{discountOf(game)}%</span>
            <s>{formatPrice(game.oldPrice)}</s>
            <strong>{formatPrice(game.price)}</strong>
          </div>
          <p className="saving">Você economiza {formatPrice(game.oldPrice - game.price)}</p>
          <div className="detail-actions">
            <button className="btn btn-gold" onClick={buyNow}>Comprar agora</button>
            <button className="btn" onClick={() => onAdd(game)} disabled={inCart}>{inCart ? 'No carrinho' : 'Adicionar ao carrinho'}</button>
          </div>
          <h2 className="summary-title">Resumo</h2>
          <p className="summary-text">
            {game.title} é um jogo de {game.genre.toLowerCase()} para {game.platform}. Esta é uma chave digital válida na região {game.region}, enviada por e-mail após a confirmação do pagamento.
          </p>
          <dl className="facts">
            <div><dt>Plataforma</dt><dd>{game.platform}</dd></div>
            <div><dt>Gênero</dt><dd>{game.genre}</dd></div>
            <div><dt>Região</dt><dd>{game.region}</dd></div>
            <div><dt>Entrega</dt><dd>Chave digital por e-mail</dd></div>
          </dl>
        </div>
      </div>
      <Related game={game} cart={cart} onAdd={onAdd} />
    </>
  )
}

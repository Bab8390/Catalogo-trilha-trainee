import { useState } from 'react'
import { useGame } from '../hooks/useGame.js'
import { useGames } from '../hooks/useGames.js'
import { formatPrice, formatInt, priceLabel, hasPrice, discountOf, oldPriceOf, asList, hueOf, stripHtml, positivePct } from '../format.js'
import GameCard from './GameCard.jsx'

const SUMMARY_LIMIT = 600

function Related({ genre, gameId, cart, onAdd }) {
  // pede um jogo a mais para poder descartar o próprio jogo da lista
  const { games, status } = useGames({ genre, sort: 'recommendations:desc', page: 1 }, 5)
  const others = games.filter((g) => g.id !== gameId).slice(0, 4)
  if (status !== 'success' || others.length === 0) return null
  return (
    <section className="section">
      <h2 className="section-title">Mais jogos de {genre}</h2>
      <div className="grid">
        {others.map((g, i) => (
          <GameCard key={g.id} index={i} game={g} inCart={cart.some((c) => c.id === g.id)} onAdd={onAdd} />
        ))}
      </div>
    </section>
  )
}

function languagesText(value) {
  const list = asList(value)
  if (list.length === 0) return null
  return list.length > 6 ? `${list.slice(0, 6).join(', ')} e mais ${list.length - 6}` : list.join(', ')
}

// "20000000 - 50000000" -> "20.000.000 – 50.000.000"
function ownersText(value) {
  if (!value) return null
  return String(value).replace(/\d+/g, (n) => formatInt(Number(n))).replace(' - ', ' – ')
}

export default function GameDetail({ id, cart, onAdd }) {
  const { game, status, retry } = useGame(id)
  const [imageFailed, setImageFailed] = useState(false)
  const [expanded, setExpanded] = useState(false)

  if (status === 'loading') return <div className="detail"><div className="skeleton detail-skel" aria-busy="true" /></div>
  if (status !== 'success') {
    return (
      <div className="state">
        <p>{status === 'notfound' ? 'Esse jogo não foi encontrado.' : 'Não foi possível carregar o jogo. Confira se a API Simon Games está rodando (http://localhost:3000).'}</p>
        {status === 'error' ? <button className="btn" onClick={retry}>Tentar de novo</button> : <a className="btn" href="#/catalogo">Voltar ao catálogo</a>}
      </div>
    )
  }

  const inCart = cart.some((g) => g.id === game.id)
  const hue = hueOf(game.id)
  const cover = { background: `linear-gradient(135deg, hsl(${hue}, 70%, 35%), hsl(${hue}, 80%, 15%))` }
  const showImage = game.header_image && !imageFailed
  const genres = asList(game.genres)
  const tags = asList(game.tags).slice(0, 10)
  const platforms = asList(game.platforms)
  const discount = discountOf(game)
  const oldPrice = oldPriceOf(game)
  const available = hasPrice(game)
  const about = stripHtml(game.about_the_game)
  const longText = about.length > SUMMARY_LIMIT
  const summary = longText && !expanded ? `${about.slice(0, SUMMARY_LIMIT).trimEnd()}…` : about
  const positive = positivePct(game)
  const hours = game.average_playtime_forever > 0 ? Math.round(game.average_playtime_forever / 60) : null
  const buyNow = () => {
    onAdd(game)
    window.location.hash = '#/carrinho'
  }

  const facts = [
    ['Desenvolvedora', game.developers],
    ['Publicadora', game.publishers],
    ['Lançamento', game.release_date],
    ['Metacritic', game.metacritic_score != null ? `${game.metacritic_score} / 100` : null],
    ['Avaliações positivas', positive != null ? `${positive}% (${formatInt(game.positive + game.negative)} avaliações)` : null],
    ['Pico de jogadores', game.peak_ccu > 0 ? formatInt(game.peak_ccu) : null],
    ['Jogadores estimados', ownersText(game.estimated_owners)],
    ['Tempo médio de jogo', hours ? `${formatInt(hours)} h` : null],
    ['Conquistas', game.achievements > 0 ? formatInt(game.achievements) : null],
    ['DLCs', game.dlc_count > 0 ? formatInt(game.dlc_count) : null],
    ['Classificação etária', game.required_age > 0 ? `${game.required_age}+` : 'Livre'],
    ['Idiomas', languagesText(game.supported_languages)],
  ].filter(([, value]) => value)

  return (
    <>
      <a href="#/catalogo" className="link back">← Voltar ao catálogo</a>
      <div className="detail">
        <div className="detail-cover" style={cover}>
          {showImage ? (
            <img src={game.header_image} alt={`Capa de ${game.name}`} onError={() => setImageFailed(true)} />
          ) : (
            <span className="fallback-title">{game.name}</span>
          )}
        </div>
        <div className="detail-info">
          {platforms.length > 0 && <span className="pill">{platforms.join(' · ')}</span>}
          <h1>{game.name}</h1>
          <p className="detail-sub">{[genres.join(', '), game.release_year].filter(Boolean).join(' · ') || 'Jogo da Steam'}</p>
          <div className="detail-price">
            {discount > 0 && <span className="badge-inline">-{discount}%</span>}
            {oldPrice && <s>{formatPrice(oldPrice)}</s>}
            <strong>{priceLabel(game)}</strong>
          </div>
          {oldPrice ? <p className="saving">Você economiza {formatPrice(oldPrice - game.price)}</p> : <p className="saving none" />}
          <div className="detail-actions">
            <button className="btn btn-gold" onClick={buyNow} disabled={!available}>Comprar agora</button>
            <button className="btn" onClick={() => onAdd(game)} disabled={inCart || !available}>{inCart ? 'No carrinho' : 'Adicionar ao carrinho'}</button>
          </div>
          {about && (
            <>
              <h2 className="summary-title">Resumo</h2>
              <p className="summary-text">{summary}</p>
              {longText && (
                <button className="link readmore" onClick={() => setExpanded((v) => !v)}>
                  {expanded ? 'Ler menos' : 'Ler mais'}
                </button>
              )}
            </>
          )}
          {tags.length > 0 && (
            <ul className="tags" aria-label="Tags">
              {tags.map((t) => <li key={t}>{t}</li>)}
            </ul>
          )}
          <dl className="facts">
            {facts.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          {game.website && (
            <p><a className="link" href={game.website} target="_blank" rel="noreferrer noopener">Site oficial ↗</a></p>
          )}
        </div>
      </div>
      {genres[0] && <Related genre={genres[0]} gameId={game.id} cart={cart} onAdd={onAdd} />}
    </>
  )
}

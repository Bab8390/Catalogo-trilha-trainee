import GameCard from './GameCard.jsx'
import { PAGE_SIZE } from '../api.js'

export default function GameGrid({ games, status, error, onRetry, cart, onAdd, skeletons = PAGE_SIZE }) {
  if (status === 'error') {
    return (
      <div className="state">
        <p>Não foi possível carregar os jogos. Confira se a API Simon Games está rodando (http://localhost:3000).</p>
        {error && <small className="fine">{error}</small>}
        <button className="btn" onClick={onRetry}>
          Tentar de novo
        </button>
      </div>
    )
  }

  if (status === 'loading') {
    return (
      <div className="grid" aria-busy="true">
        {Array.from({ length: skeletons }, (_, i) => (
          <div key={i} className="card skeleton" />
        ))}
      </div>
    )
  }

  if (games.length === 0) {
    return <div className="state">Nenhum jogo encontrado. Limpe a busca ou troque os filtros.</div>
  }

  return (
    <div className="grid">
      {games.map((game, i) => (
        <GameCard key={game.id} index={i} game={game} inCart={cart.some((g) => g.id === game.id)} onAdd={onAdd} />
      ))}
    </div>
  )
}

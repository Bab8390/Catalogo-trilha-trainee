import GameCard from './GameCard.jsx'

export default function GameGrid({ games, status, onRetry, cart, onAdd }) {
  if (status === 'error') {
    return (
      <div className="state">
        <p>Não foi possível carregar os jogos. Confira se o servidor está rodando (npm run server).</p>
        <button className="btn" onClick={onRetry}>
          Tentar de novo
        </button>
      </div>
    )
  }

  if (status === 'loading') {
    return (
      <div className="grid" aria-busy="true">
        {Array.from({ length: 8 }, (_, i) => (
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

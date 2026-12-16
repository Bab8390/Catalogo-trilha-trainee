import { useGames } from '../hooks/useGames.js'
import Filters from './Filters.jsx'
import GameGrid from './GameGrid.jsx'

export default function Catalog({ filters, onChange, cart, onAdd }) {
  const { games, status, retry } = useGames(filters)
  return (
    <section className="section">
      <div className="section-head">
        <h1 className="title">Catálogo</h1>
        {status === 'success' && <span className="count">{games.length} {games.length === 1 ? 'jogo' : 'jogos'}</span>}
      </div>
      <Filters filters={filters} onChange={onChange} />
      <GameGrid games={games} status={status} onRetry={retry} cart={cart} onAdd={onAdd} />
    </section>
  )
}

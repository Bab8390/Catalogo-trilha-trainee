import { useGames } from '../hooks/useGames.js'
import { formatInt } from '../format.js'
import Filters from './Filters.jsx'
import GameGrid from './GameGrid.jsx'
import Pagination from './Pagination.jsx'

export default function Catalog({ filters, onChange, cart, onAdd }) {
  const { games, total, totalPages, status, error, retry } = useGames(filters)
  const goToPage = (page) => {
    onChange({ page })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="section">
      <div className="section-head">
        <h1 className="title">Catálogo</h1>
        {status === 'success' && <span className="count">{formatInt(total)} {total === 1 ? 'jogo' : 'jogos'}</span>}
      </div>
      <Filters filters={filters} onChange={onChange} />
      <GameGrid games={games} status={status} error={error} onRetry={retry} cart={cart} onAdd={onAdd} />
      {status === 'success' && <Pagination page={filters.page} totalPages={totalPages} onChange={goToPage} />}
    </section>
  )
}

import { useEffect, useState } from 'react'
import { fetchFilters } from '../api.js'

const SORTS = [
  { value: 'discount', label: 'Maior desconto' },
  { value: 'price-asc', label: 'Menor preço' },
  { value: 'price-desc', label: 'Maior preço' },
  { value: 'title', label: 'Nome (A–Z)' },
]

export default function Filters({ filters, onChange }) {
  const [options, setOptions] = useState({ platforms: [], genres: [] })

  useEffect(() => {
    const controller = new AbortController()
    fetchFilters(controller.signal).then(setOptions).catch(() => {})
    return () => controller.abort()
  }, [])

  return (
    <div className="filters">
      <div className="chips" role="group" aria-label="Plataforma">
        <button className={!filters.platform ? 'chip on' : 'chip'} onClick={() => onChange({ platform: '' })}>
          Todas
        </button>
        {options.platforms.map((p) => (
          <button key={p} className={filters.platform === p ? 'chip on' : 'chip'} onClick={() => onChange({ platform: p })}>
            {p}
          </button>
        ))}
      </div>
      <label className="select">
        Gênero
        <select value={filters.genre} onChange={(e) => onChange({ genre: e.target.value })}>
          <option value="">Todos</option>
          {options.genres.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
      </label>
      <label className="select">
        Ordenar por
        <select value={filters.sort} onChange={(e) => onChange({ sort: e.target.value })}>
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

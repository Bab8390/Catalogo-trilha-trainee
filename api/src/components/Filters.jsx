// Os valores abaixo seguem o que a API aceita (filtros de texto parciais e numéricos _lt/_gt/_eq).
const PLATFORMS = [
  { name: 'Windows', img: '/images/windows.png' },
  { name: 'Mac', img: '/images/mac.png' },
  { name: 'Linux', img: '/images/linux.png' },
]

// value = texto enviado à API (os gêneros da Steam estão em inglês); label = texto da interface.
const GENRES = [
  { value: 'Action', label: 'Ação' },
  { value: 'Adventure', label: 'Aventura' },
  { value: 'Casual', label: 'Casual' },
  { value: 'Indie', label: 'Indie' },
  { value: 'Massively Multiplayer', label: 'Multijogador massivo' },
  { value: 'Racing', label: 'Corrida' },
  { value: 'RPG', label: 'RPG' },
  { value: 'Simulation', label: 'Simulação' },
  { value: 'Sports', label: 'Esportes' },
  { value: 'Strategy', label: 'Estratégia' },
  { value: 'Free To Play', label: 'Free to play' },
  { value: 'Early Access', label: 'Acesso antecipado' },
]

const PRICES = [
  { value: '', label: 'Qualquer preço' },
  { value: '0', label: 'Somente grátis' },
  { value: '10', label: 'Abaixo de US$ 10' },
  { value: '30', label: 'Abaixo de US$ 30' },
  { value: '60', label: 'Abaixo de US$ 60' },
]

const SCORES = [
  { value: '', label: 'Qualquer nota' },
  { value: '70', label: '70 ou mais' },
  { value: '80', label: '80 ou mais' },
  { value: '90', label: '90 ou mais' },
]

export const SORTS = [
  { value: 'recommendations:desc', label: 'Mais populares' },
  { value: 'discount:desc', label: 'Maior desconto' },
  { value: 'metacritic_score:desc', label: 'Melhor nota' },
  { value: 'price:asc', label: 'Menor preço' },
  { value: 'price:desc', label: 'Maior preço' },
  { value: 'release_year:desc', label: 'Mais recentes' },
  { value: 'name:asc', label: 'Nome (A–Z)' },
]

function Select({ label, value, onChange, options }) {
  return (
    <label className="select">
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  )
}

export default function Filters({ filters, onChange }) {
  return (
    <div className="filters">
      <div className="chips" role="group" aria-label="Plataforma">
        <button className={!filters.platform ? 'chip on' : 'chip'} onClick={() => onChange({ platform: '' })}>
          Todas
        </button>
        {PLATFORMS.map((p) => (
          <button key={p.name} className={filters.platform === p.name ? 'chip on' : 'chip'} onClick={() => onChange({ platform: p.name })}>
            <img className="chip-icon" src={p.img} alt="" />
            {p.name}
          </button>
        ))}
      </div>
      <Select label="Gênero" value={filters.genre} onChange={(genre) => onChange({ genre })} options={[{ value: '', label: 'Todos' }, ...GENRES]} />
      <Select label="Preço" value={filters.price} onChange={(price) => onChange({ price })} options={PRICES} />
      <Select label="Metacritic" value={filters.score} onChange={(score) => onChange({ score })} options={SCORES} />
      <Select label="Ordenar por" value={filters.sort} onChange={(sort) => onChange({ sort })} options={SORTS} />
    </div>
  )
}

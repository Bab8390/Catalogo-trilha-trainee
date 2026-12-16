import { useGames } from '../hooks/useGames.js'
import GameGrid from './GameGrid.jsx'

const TOP = { search: '', platform: '', genre: '', sort: 'discount' }
const PLATFORMS = [
  { name: 'Steam', cls: 'p-steam' },
  { name: 'Xbox', cls: 'p-xbox' },
  { name: 'PlayStation', cls: 'p-ps' },
  { name: 'Nintendo', cls: 'p-nin' },
]
const PERKS = [
  { icon: '⚡', title: 'Entrega rápida', text: 'Receba a chave logo após a confirmação do pagamento.' },
  { icon: '🔒', title: 'Compra segura', text: 'Pagamento protegido e chaves verificadas.' },
  { icon: '🎧', title: 'Suporte humano', text: 'Ajuda de verdade quando você precisar.' },
]

export default function Home({ cart, onAdd, onPickPlatform }) {
  const { games, status, retry } = useGames(TOP)
  const fan = games.filter((g) => g.image).slice(0, 3)

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">Chaves digitais · entrega rápida</p>
          <h1>Seu próximo jogo está <em>em promoção</em>.</h1>
          <p className="hero-sub">Steam, Xbox, PlayStation e Nintendo com descontos de verdade. Escolha, compre e jogue.</p>
          <div className="hero-actions">
            <a href="#/catalogo" className="btn btn-gold">Ver catálogo</a>
            <a href="#destaques" className="btn btn-ghost" onClick={(e) => { e.preventDefault(); document.getElementById('destaques')?.scrollIntoView({ behavior: 'smooth' }) }}>
              Ver destaques
            </a>
          </div>
        </div>
        <div className="fan" aria-hidden="true">
          {fan.map((g, i) => (
            <img key={g.id} src={g.image} alt="" className={`fan-${i}`} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Escolha sua plataforma</h2>
        <div className="platforms">
          {PLATFORMS.map((p) => (
            <button key={p.name} className={`platform-tile ${p.cls}`} onClick={() => onPickPlatform(p.name)}>
              <span>{p.name}</span>
              <small>Ver jogos →</small>
            </button>
          ))}
        </div>
      </section>

      <section className="section" id="destaques">
        <div className="section-head">
          <h2 className="section-title">Maiores descontos</h2>
          <a href="#/catalogo" className="link">Ver todos →</a>
        </div>
        <GameGrid games={games.slice(0, 8)} status={status} onRetry={retry} cart={cart} onAdd={onAdd} />
      </section>

      <section className="section perks">
        {PERKS.map((p) => (
          <div key={p.title} className="perk">
            <span className="perk-icon">{p.icon}</span>
            <div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          </div>
        ))}
      </section>
    </>
  )
}

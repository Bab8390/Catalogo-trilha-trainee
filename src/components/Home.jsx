import { useGames } from '../hooks/useGames.js'
import { discountOf } from '../format.js'
import GameGrid from './GameGrid.jsx'

const TOP = { search: '', platform: '', genre: '', sort: 'discount' }
const PLATFORMS = [
  { name: 'Steam', img: '/images/steam.png', text: 'Jogos para PC' },
  { name: 'Xbox', img: '/images/xbox.png', text: 'Xbox Series e One' },
  { name: 'PlayStation', img: '/images/playstation.png', text: 'PS4 e PS5' },
  { name: 'Nintendo', img: '/images/nintendo.png', text: 'Para o seu Switch' },
]
const PERKS = [
  { icon: '⚡', title: 'Entrega rápida', text: 'Receba a chave logo após a confirmação do pagamento.' },
  { icon: '🔒', title: 'Compra segura', text: 'Pagamento protegido e chaves verificadas.' },
  { icon: '🎧', title: 'Suporte humano', text: 'Ajuda de verdade quando você precisar.' },
]

export default function Home({ cart, onAdd, onPickPlatform }) {
  const { games, status, retry } = useGames(TOP)
  const ready = status === 'success' && games.length > 0

  return (
    <>
      <section className="hero-full">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Chaves digitais · entrega rápida</p>
            <h1>Seu próximo jogo está <em>em promoção</em>.</h1>
            <p className="hero-sub">Steam, Xbox, PlayStation e Nintendo com descontos de verdade. Escolha, compre e jogue.</p>
            <div className="hero-actions">
              <a href="#/catalogo" className="btn btn-gold">Ver catálogo</a>
              <a
                href="#destaques"
                className="btn btn-ghost"
                onClick={(e) => { e.preventDefault(); document.getElementById('destaques')?.scrollIntoView({ behavior: 'smooth' }) }}
              >
                Ver destaques
              </a>
            </div>
            {ready && (
              <div className="hero-stats">
                <div><strong>até {discountOf(games[0])}%</strong><span>de desconto</span></div>
                <div><strong>{games.length}</strong><span>jogos no catálogo</span></div>
                <div><strong>Pix ou cartão</strong><span>pagamento simples</span></div>
              </div>
            )}
          </div>
          <div className="hero-mascot">
            <p className="bubble">Oi! Eu sou o <strong>Simon Keymaster</strong>. Bora achar o seu próximo jogo?</p>
            <img src="/images/simon.png" alt="Simon Keymaster, o mascote da loja, jogando com headset" />
          </div>
        </div>
      </section>

      <div className="page">
        <section className="section">
          <h2 className="section-title">Escolha sua plataforma</h2>
          <div className="platforms">
            {PLATFORMS.map((p) => (
              <button key={p.name} className="platform-tile" onClick={() => onPickPlatform(p.name)}>
                <span className="pt-logo" style={{ backgroundImage: `url(${p.img})` }} aria-hidden="true" />
                <span>{p.name}</span>
                <small>{p.text}</small>
                <small className="go">Ver jogos →</small>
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
      </div>
    </>
  )
}

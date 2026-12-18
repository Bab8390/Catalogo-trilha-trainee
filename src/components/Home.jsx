import { useGames } from '../hooks/useGames.js'
import { discountOf, formatInt } from '../format.js'
import GameGrid from './GameGrid.jsx'

const TOP_DISCOUNT = { sort: 'discount:desc', page: 1 }
const TOP_RATED = { sort: 'metacritic_score:desc', page: 1 }

const PLATFORMS = [
  { name: 'Windows', img: '/images/windows.png', text: 'Jogos para PC' },
  { name: 'Mac', img: '/images/mac.png', text: 'Jogos para macOS' },
  { name: 'Linux', img: '/images/linux.png', text: 'Jogos para Linux' },
]
const PERKS = [
  { icon: '⚡', title: 'Entrega rápida', text: 'Receba a chave logo após a confirmação do pagamento.' },
  { icon: '🔒', title: 'Compra segura', text: 'Pagamento protegido e chaves verificadas.' },
  { icon: '🎧', title: 'Suporte humano', text: 'Ajuda de verdade quando você precisar.' },
]

export default function Home({ cart, onAdd, onPickPlatform }) {
  const deals = useGames(TOP_DISCOUNT, 8)
  const rated = useGames(TOP_RATED, 4)
  const ready = deals.status === 'success' && deals.games.length > 0

  return (
    <>
      <section className="hero-full">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Chaves digitais · entrega rápida</p>
            <h1>Seu próximo jogo está <em>em promoção</em>.</h1>
            <p className="hero-sub">Milhares de jogos da Steam para Windows, Mac e Linux, com descontos de verdade. Escolha, compre e jogue.</p>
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
                <div><strong>até {discountOf(deals.games[0])}%</strong><span>de desconto</span></div>
                <div><strong>{formatInt(deals.total)}</strong><span>jogos no catálogo</span></div>
                <div><strong>PayPal ou cartão</strong><span>pagamento simples</span></div>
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
          <GameGrid games={deals.games} status={deals.status} error={deals.error} onRetry={deals.retry} cart={cart} onAdd={onAdd} skeletons={8} />
        </section>

        <section className="section">
          <div className="section-head">
            <h2 className="section-title">Mais bem avaliados</h2>
            <a href="#/catalogo" className="link">Ver todos →</a>
          </div>
          <GameGrid games={rated.games} status={rated.status} error={rated.error} onRetry={rated.retry} cart={cart} onAdd={onAdd} skeletons={4} />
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

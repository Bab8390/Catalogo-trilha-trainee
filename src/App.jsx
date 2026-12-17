import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './components/Home.jsx'
import Catalog from './components/Catalog.jsx'
import GameDetail from './components/GameDetail.jsx'
import Checkout from './components/Checkout.jsx'

// Rotas por hash: #/ (home), #/catalogo, #/jogo/:id e #/carrinho
function parseRoute() {
  const hash = window.location.hash
  if (hash.startsWith('#/catalogo')) return { name: 'catalogo' }
  if (hash.startsWith('#/carrinho')) return { name: 'carrinho' }
  const game = hash.match(/^#\/jogo\/(\d+)/)
  if (game) return { name: 'jogo', id: Number(game[1]) }
  return { name: 'home' }
}

export default function App() {
  const [route, setRoute] = useState(parseRoute)
  const [filters, setFilters] = useState({ search: '', platform: '', genre: '', sort: 'discount' })
  const [cart, setCart] = useState([])

  useEffect(() => {
    const onHash = () => {
      setRoute(parseRoute())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const update = (patch) => setFilters((f) => ({ ...f, ...patch }))
  const goCatalog = () => { window.location.hash = '#/catalogo' }
  const onSearch = (search) => {
    update({ search })
    if (route.name !== 'catalogo') goCatalog()
  }
  const pickPlatform = (platform) => {
    setFilters({ search: '', platform, genre: '', sort: 'discount' })
    goCatalog()
  }
  const addToCart = (game) => setCart((c) => (c.some((g) => g.id === game.id) ? c : [...c, game]))
  const removeFromCart = (id) => setCart((c) => c.filter((g) => g.id !== id))
  const clearCart = () => setCart([])
  const total = cart.reduce((sum, g) => sum + g.price, 0)

  let page
  if (route.name === 'catalogo') page = <Catalog filters={filters} onChange={update} cart={cart} onAdd={addToCart} />
  else if (route.name === 'jogo') page = <GameDetail key={route.id} id={route.id} cart={cart} onAdd={addToCart} />
  else if (route.name === 'carrinho') page = <Checkout cart={cart} onRemove={removeFromCart} onClear={clearCart} />
  else page = <Home cart={cart} onAdd={addToCart} onPickPlatform={pickPlatform} />

  return (
    <div className="app">
      <Header route={route.name} search={filters.search} onSearch={onSearch} cartCount={cart.length} total={total} />
      <main className={route.name === 'home' ? '' : 'page'}>{page}</main>
      <Footer />
    </div>
  )
}

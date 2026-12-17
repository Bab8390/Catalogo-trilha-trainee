import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './components/Home.jsx'
import Catalog from './components/Catalog.jsx'
import GameDetail from './components/GameDetail.jsx'
import Checkout from './components/Checkout.jsx'

// page é a página da listagem (a API pagina com pag e pag-size)
const DEFAULT_FILTERS = { search: '', platform: '', genre: '', price: '', score: '', sort: 'recommendations:desc', page: 1 }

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
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [cart, setCart] = useState([])

  useEffect(() => {
    const onHash = () => {
      setRoute(parseRoute())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // qualquer mudança de filtro volta para a página 1 (a menos que o patch informe a página)
  const update = (patch) => setFilters((f) => ({ ...f, page: 1, ...patch }))
  const goCatalog = () => { window.location.hash = '#/catalogo' }
  const onSearch = (search) => {
    update({ search })
    if (route.name !== 'catalogo') goCatalog()
  }
  const pickPlatform = (platform) => {
    setFilters({ ...DEFAULT_FILTERS, platform })
    goCatalog()
  }
  const addToCart = (game) => setCart((c) => (c.some((g) => g.id === game.id) ? c : [...c, game]))
  const removeFromCart = (id) => setCart((c) => c.filter((g) => g.id !== id))
  const clearCart = () => setCart([])
  const total = cart.reduce((sum, g) => sum + (g.price || 0), 0)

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

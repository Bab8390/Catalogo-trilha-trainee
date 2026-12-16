import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './components/Home.jsx'
import Catalog from './components/Catalog.jsx'

// Rotas simples por hash: #/ (home) e #/catalogo
const getRoute = () => (window.location.hash.startsWith('#/catalogo') ? 'catalogo' : 'home')

export default function App() {
  const [route, setRoute] = useState(getRoute)
  const [filters, setFilters] = useState({ search: '', platform: '', genre: '', sort: 'discount' })
  const [cart, setCart] = useState([])

  useEffect(() => {
    const onHash = () => {
      setRoute(getRoute())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const update = (patch) => setFilters((f) => ({ ...f, ...patch }))
  const goCatalog = () => { window.location.hash = '#/catalogo' }
  const onSearch = (search) => {
    update({ search })
    if (route !== 'catalogo') goCatalog()
  }
  const pickPlatform = (platform) => {
    setFilters({ search: '', platform, genre: '', sort: 'discount' })
    goCatalog()
  }
  const addToCart = (game) => setCart((c) => (c.some((g) => g.id === game.id) ? c : [...c, game]))
  const total = cart.reduce((sum, g) => sum + g.price, 0)

  return (
    <div className="app">
      <Header route={route} search={filters.search} onSearch={onSearch} cartCount={cart.length} total={total} />
      <main className="page">
        {route === 'catalogo' ? (
          <Catalog filters={filters} onChange={update} cart={cart} onAdd={addToCart} />
        ) : (
          <Home cart={cart} onAdd={addToCart} onPickPlatform={pickPlatform} />
        )}
      </main>
      <Footer />
    </div>
  )
}

import Logo from './Logo.jsx'
import { formatPrice } from '../format.js'

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <path d="M3 4h2l2.4 10.2a2 2 0 0 0 2 1.5h7.4a2 2 0 0 0 2-1.5L20 8H6.2" />
      <circle cx="10" cy="20" r="1.4" />
      <circle cx="17" cy="20" r="1.4" />
    </svg>
  )
}

export default function Header({ route, search, onSearch, cartCount, total }) {
  const label = cartCount === 0 ? 'Carrinho vazio' : `Carrinho: ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}, ${formatPrice(total)}`
  return (
    <header className="header">
      <Logo />
      <nav className="nav" aria-label="Principal">
        <a href="#/" className={route === 'home' ? 'active' : ''}>Home</a>
        <a href="#/catalogo" className={route === 'catalogo' ? 'active' : ''}>Catálogo</a>
      </nav>
      <input
        type="search"
        className="search"
        placeholder="Buscar jogos"
        aria-label="Buscar jogos"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
      <a href="#/carrinho" className={route === 'carrinho' ? 'cart on' : 'cart'} aria-label={label}>
        {/* a key nova a cada mudança de quantidade reinicia a animação "bump" */}
        <span key={cartCount} className={cartCount > 0 ? 'cart-icon bump' : 'cart-icon'}>
          <CartIcon />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </span>
        <span className="cart-total">{cartCount > 0 ? formatPrice(total) : 'Carrinho'}</span>
      </a>
    </header>
  )
}

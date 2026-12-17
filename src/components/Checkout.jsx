import { useState } from 'react'
import { formatPrice, priceLabel, oldPriceOf } from '../format.js'

// Chave fictícia
const makeKey = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const part = () => Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  return `${part()}-${part()}-${part()}`
}

// QR Code
function FakeQR() {
  const size = 21
  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const cells = []
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const inFinder = (x < 7 || x >= size - 7) && (y < 7 || y >= size - 7) && !(x >= size - 7 && y >= size - 7)
      let on
      if (inFinder) {
        const lx = x < 7 ? x : x - (size - 7)
        const ly = y < 7 ? y : y - (size - 7)
        on = lx === 0 || lx === 6 || ly === 0 || ly === 6 || (lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4)
      } else {
        on = rnd() > 0.5
      }
      if (on) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />)
    }
  }
  return (
    <svg viewBox="0 0 21 21" className="qr" role="img" aria-label="QR Code fictício">
      {cells}
    </svg>
  )
}

export default function Checkout({ cart, onRemove, onClear }) {
  const [method, setMethod] = useState('pix')
  const [form, setForm] = useState({ name: '', email: '', number: '', expiry: '', cvv: '' })
  const [error, setError] = useState('')
  const [paying, setPaying] = useState(false)
  const [order, setOrder] = useState(null)

  const total = cart.reduce((s, g) => s + (g.price || 0), 0)
  const original = cart.reduce((s, g) => s + (oldPriceOf(g) ?? (g.price || 0)), 0)
  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  const setMasked = (field, fn) => (e) => setForm((f) => ({ ...f, [field]: fn(e.target.value) }))
  const digits = (v) => v.replace(/\D/g, '')

  function pay(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.email.includes('@')) return setError('Preencha seu nome e um e-mail válido.')
    if (method === 'card') {
      if (digits(form.number).length !== 16) return setError('O número do cartão deve ter 16 dígitos.')
      if (digits(form.expiry).length !== 4) return setError('Informe a validade no formato MM/AA.')
      if (digits(form.cvv).length < 3) return setError('Informe o CVV do cartão.')
    }
    setError('')
    setPaying(true)
    // simula o processamento do pagamento
    setTimeout(() => {
      setOrder({
        id: Math.floor(100000 + Math.random() * 900000),
        email: form.email,
        total,
        items: cart.map((g) => ({ ...g, key: makeKey() })),
      })
      onClear()
      setPaying(false)
    }, 1600)
  }

  if (order) {
    return (
      <section className="checkout-done">
        <img className="mascot-sm" src="/images/simon.png" alt="Simon Keymaster comemorando" />
        <h1>Pagamento aprovado!</h1>
        <p>Pedido #{order.id} · {formatPrice(order.total)}. Em uma loja real, as chaves chegariam em {order.email}.</p>
        <ul className="keys">
          {order.items.map((g) => (
            <li key={g.id}>
              <span>{g.name} <small>(Steam)</small></span>
              <code>{g.key}</code>
            </li>
          ))}
        </ul>
        <p className="fine">Chaves fictícias, geradas só para ilustrar.</p>
        <a href="#/" className="btn btn-gold">Voltar para a home</a>
      </section>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="state">
        <img className="mascot-sm" src="/images/simon.png" alt="Simon Keymaster" />
        <h1 className="title">Seu carrinho está vazio</h1>
        <p>Escolha alguns jogos para continuar.</p>
        <a href="#/catalogo" className="btn btn-gold">Ver catálogo</a>
      </div>
    )
  }

  return (
    <>
      <h1 className="title">Finalizar compra</h1>
      <div className="checkout">
        <form className="pay-form" onSubmit={pay} noValidate>
          <p className="notice">Pagamento fictício. Não digite dados reais de cartão.</p>

          <fieldset>
            <legend>Seus dados</legend>
            <label>Nome completo<input value={form.name} onChange={set('name')} autoComplete="off" /></label>
            <label>E-mail<input type="email" value={form.email} onChange={set('email')} autoComplete="off" /></label>
          </fieldset>

          <fieldset>
            <legend>Forma de pagamento</legend>
            <div className="methods" role="radiogroup" aria-label="Forma de pagamento">
              <button type="button" role="radio" aria-checked={method === 'pix'} className={method === 'pix' ? 'method on' : 'method'} onClick={() => setMethod('pix')}>Pix</button>
              <button type="button" role="radio" aria-checked={method === 'card'} className={method === 'card' ? 'method on' : 'method'} onClick={() => setMethod('card')}>Cartão</button>
            </div>

            {method === 'pix' ? (
              <div className="pix">
                <FakeQR />
                <div>
                  <p>Escaneie o QR Code ou use o código abaixo (fictício).</p>
                  <code className="pix-code">00020126KEYMASTER5204000053039865802BR</code>
                </div>
              </div>
            ) : (
              <>
                <label>Número do cartão<input inputMode="numeric" placeholder="0000 0000 0000 0000" value={form.number} onChange={setMasked('number', (v) => digits(v).slice(0, 16).replace(/(.{4})/g, '$1 ').trim())} autoComplete="off" /></label>
                <div className="two">
                  <label>Validade<input inputMode="numeric" placeholder="MM/AA" value={form.expiry} onChange={setMasked('expiry', (v) => { const d = digits(v).slice(0, 4); return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d })} autoComplete="off" /></label>
                  <label>CVV<input inputMode="numeric" placeholder="000" value={form.cvv} onChange={setMasked('cvv', (v) => digits(v).slice(0, 4))} autoComplete="off" /></label>
                </div>
              </>
            )}
          </fieldset>

          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="btn btn-gold pay-btn" disabled={paying}>
            {paying ? <><span className="spinner" aria-hidden="true" /> Processando...</> : `Pagar ${formatPrice(total)}`}
          </button>
        </form>

        <aside className="order">
          <h2>Seu pedido</h2>
          <ul>
            {cart.map((g) => (
              <li key={g.id}>
                <div>
                  <a href={`#/jogo/${g.id}`}>{g.name}</a>
                  <small>Chave Steam</small>
                </div>
                <div className="order-right">
                  <strong>{priceLabel(g)}</strong>
                  <button type="button" className="remove" onClick={() => onRemove(g.id)} aria-label={`Remover ${g.name}`}>Remover</button>
                </div>
              </li>
            ))}
          </ul>
          {original - total > 0.005 && (
            <>
              <div className="order-line"><span>Preço original</span><s>{formatPrice(original)}</s></div>
              <div className="order-line save"><span>Você economiza</span><span>{formatPrice(original - total)}</span></div>
            </>
          )}
          <div className="order-line total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
        </aside>
      </div>
    </>
  )
}

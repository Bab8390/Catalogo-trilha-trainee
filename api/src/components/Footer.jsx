import Logo from './Logo.jsx'

// Contas fictícias
const SOCIALS = [
  { name: 'Instagram', handle: '@keymaster.oficial', icon: (<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></>) },
  { name: 'YouTube', handle: '/keymasteroficial', icon: (<><rect x="2" y="5" width="20" height="14" rx="4" /><path d="M10 9l5 3-5 3z" fill="currentColor" /></>) },
  { name: 'X', handle: '@keymaster_br', icon: <path d="M5 4l14 16M19 4L5 20" /> },
  { name: 'Discord', handle: 'discord.gg/keymaster', icon: (<><path d="M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6l-4 3v-3H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" /><circle cx="9" cy="12" r="1.2" fill="currentColor" /><circle cx="15" cy="12" r="1.2" fill="currentColor" /></>) },
  { name: 'TikTok', handle: '@keymaster.games', icon: <path d="M14 4v10a3.5 3.5 0 1 1-3.5-3.5M14 4c.5 2.5 2 4 5 4.2" /> },
]

const stop = (e) => e.preventDefault()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="brand-row">
            <img className="mascot-sm" src="/images/simon.png" alt="Simon Keymaster, o mascote" />
            <Logo size="sm" />
          </div>
          <p>Chaves de jogos digitais da Steam, com mais de 17 mil títulos, entrega rápida e preço justo. Preços em dólar (USD).</p>
        </div>
        <div>
          <h3>Loja</h3>
          <a href="#/">Home</a>
          <a href="#/catalogo">Catálogo</a>
          <a href="#/catalogo">Maiores descontos</a>
        </div>
        <div>
          <h3>Ajuda</h3>
          <a href="#/" onClick={stop}>Central de ajuda</a>
          <a href="#/" onClick={stop}>Como resgatar a chave</a>
          <a href="#/" onClick={stop}>Reembolso</a>
          <span>suporte@keymaster.example</span>
        </div>
        <div>
          <h3>Redes sociais</h3>
          <ul className="socials">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a href="#/" onClick={stop} aria-label={`${s.name} ${s.handle}`}>
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">{s.icon}</svg>
                  <span>{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="footer-note">© 2026 KeyMaster. Projeto acadêmico: loja, contas e contatos são fictícios, apenas para ilustração.</p>
    </footer>
  )
}

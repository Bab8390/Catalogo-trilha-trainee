// Páginas a mostrar: primeira, última e uma janela ao redor da atual ("…" nos buracos).
function pagesToShow(page, totalPages) {
  const wanted = new Set([1, totalPages, page - 1, page, page + 1])
  if (page <= 3) [2, 3, 4].forEach((p) => wanted.add(p))
  if (page >= totalPages - 2) [totalPages - 3, totalPages - 2, totalPages - 1].forEach((p) => wanted.add(p))
  const sorted = [...wanted].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b)
  const items = []
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) items.push(`gap-${p}`)
    items.push(p)
  })
  return items
}

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null
  return (
    <nav className="pagination" aria-label="Paginação">
      <button className="page-btn" onClick={() => onChange(page - 1)} disabled={page <= 1}>
        ← Anterior
      </button>
      <ul>
        {pagesToShow(page, totalPages).map((item) =>
          typeof item === 'string' ? (
            <li key={item} className="page-gap" aria-hidden="true">…</li>
          ) : (
            <li key={item}>
              <button
                className={item === page ? 'page-btn on' : 'page-btn'}
                aria-current={item === page ? 'page' : undefined}
                aria-label={`Página ${item}`}
                onClick={() => onChange(item)}
              >
                {item}
              </button>
            </li>
          )
        )}
      </ul>
      <button className="page-btn" onClick={() => onChange(page + 1)} disabled={page >= totalPages}>
        Próxima →
      </button>
    </nav>
  )
}

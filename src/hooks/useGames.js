import { useEffect, useState, useCallback } from 'react'
import { fetchGames, buildGamesQuery, PAGE_SIZE } from '../api.js'

// Carrega uma página de jogos ao montar e sempre que os filtros (ou a página) mudam.
export function useGames(filters, pageSize = PAGE_SIZE) {
  const [data, setData] = useState({ games: [], total: 0, totalPages: 1, page: 1 })
  const [status, setStatus] = useState('loading') // loading | success | error
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const query = buildGamesQuery(filters, pageSize)

  useEffect(() => {
    const controller = new AbortController()
    setStatus('loading')
    // pequeno debounce para a busca não disparar uma requisição por tecla
    const timer = setTimeout(() => {
      fetchGames(filters, pageSize, controller.signal)
        .then((result) => {
          setData(result)
          setStatus('success')
        })
        .catch((err) => {
          if (err.name === 'AbortError') return
          setError(err.message)
          setStatus('error')
        })
    }, 250)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
    // `query` resume todos os filtros usados na requisição
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])
  return { ...data, status, error, retry }
}

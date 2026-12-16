import { useEffect, useState, useCallback } from 'react'
import { fetchGames } from '../api.js'

// Carrega os jogos ao montar e sempre que os filtros mudam.
export function useGames(filters) {
  const [games, setGames] = useState([])
  const [status, setStatus] = useState('loading') // loading | success | error
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setStatus('loading')
    // pequeno debounce para a busca não disparar uma requisição por tecla
    const timer = setTimeout(() => {
      fetchGames(filters, controller.signal)
        .then((data) => {
          setGames(data)
          setStatus('success')
        })
        .catch((err) => {
          if (err.name !== 'AbortError') setStatus('error')
        })
    }, 250)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [filters.search, filters.platform, filters.genre, filters.sort, attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])
  return { games, status, retry }
}

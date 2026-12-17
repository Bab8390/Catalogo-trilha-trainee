import { useEffect, useState } from 'react'
import { fetchGame } from '../api.js'

// Carrega um único jogo pelo id (página de resumo).
export function useGame(id) {
  const [game, setGame] = useState(null)
  const [status, setStatus] = useState('loading') // loading | success | notfound | error
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setStatus('loading')
    fetchGame(id, controller.signal)
      .then((g) => {
        setGame(g)
        setStatus('success')
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setStatus(err.status === 404 ? 'notfound' : 'error')
      })
    return () => controller.abort()
  }, [id, attempt])

  return { game, status, retry: () => setAttempt((n) => n + 1) }
}

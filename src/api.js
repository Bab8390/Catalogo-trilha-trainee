// Camada de acesso à API
async function request(path, signal) {
  const res = await fetch(path, { signal })
  if (!res.ok) {
    const err = new Error(`Falha ao carregar (${res.status})`)
    err.status = res.status
    throw err
  }
  return res.json()
}

export function fetchGames({ search, platform, genre, sort }, signal) {
  const params = new URLSearchParams()
  if (search) params.set('search', search)
  if (platform) params.set('platform', platform)
  if (genre) params.set('genre', genre)
  if (sort) params.set('sort', sort)
  return request(`/api/games?${params}`, signal)
}

export const fetchGame = (id, signal) => request(`/api/games/${id}`, signal)
export const fetchFilters = (signal) => request('/api/filters', signal)

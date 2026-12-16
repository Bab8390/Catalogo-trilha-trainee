// Camada de acesso à API. Os componentes nunca chamam fetch direto.
async function request(path, signal) {
  const res = await fetch(path, { signal })
  if (!res.ok) throw new Error(`Falha ao carregar (${res.status})`)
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

export function fetchFilters(signal) {
  return request('/api/filters', signal)
}

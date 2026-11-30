import { useCallback, useMemo, useState } from 'react'

export const emptyFilters = {
  query: '',
  genre: 'Todos',
  platform: 'Todas',
  price: 'todos',
  minRating: 0,
  sort: 'rating',
}

function matchesPrice(game, range) {
  if (range === 'gratis') return game.price === 0
  if (range === 'ate50') return game.price > 0 && game.price <= 50
  if (range === '50a100') return game.price > 50 && game.price <= 100
  if (range === 'acima100') return game.price > 100
  return true
}

const sorters = {
  rating: (a, b) => b.rating - a.rating,
  price: (a, b) => a.price - b.price,
  year: (a, b) => b.year - a.year,
  name: (a, b) => a.title.localeCompare(b.title, 'pt-BR'),
}

/** Estado + resultados derivados da busca e dos filtros do catálogo. */
export function useFilters(list, initialOverrides = {}) {
  const [filters, setFilters] = useState(() => ({ ...emptyFilters, ...initialOverrides }))

  const update = useCallback(
    (key, value) => setFilters((current) => ({ ...current, [key]: value })),
    [],
  )
  const reset = useCallback(
    () => setFilters({ ...emptyFilters, ...initialOverrides }),
    // initialOverrides costuma ser um objeto novo a cada render; comparamos seus valores.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [Object.values(initialOverrides).join('|')],
  )

  const results = useMemo(() => {
    const term = filters.query.trim().toLocaleLowerCase('pt-BR')

    const filtered = list.filter((game) => {
      const haystack = [
        game.title,
        game.developer,
        game.shortDescription,
        ...game.genres,
        ...game.tags,
      ]
        .join(' ')
        .toLocaleLowerCase('pt-BR')

      return (
        (!term || haystack.includes(term)) &&
        (filters.genre === 'Todos' || game.genres.includes(filters.genre)) &&
        (filters.platform === 'Todas' || game.platforms.includes(filters.platform)) &&
        matchesPrice(game, filters.price) &&
        game.rating >= Number(filters.minRating)
      )
    })

    return filtered.sort(sorters[filters.sort] ?? sorters.rating)
  }, [list, filters])

  return { filters, update, reset, results }
}

import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { genres, platforms } from '../data/games'
import { useGames } from '../hooks/useGames'
import { useFilters } from '../hooks/useFilters'
import FilterBar from '../components/FilterBar'
import GameCard from '../components/GameCard'
import EmptyState from '../components/EmptyState'
import { GridSkeleton } from '../components/Skeleton'

export default function Catalog() {
  const { games, loading } = useGames()
  const [searchParams] = useSearchParams()
  const genreParam = searchParams.get('genero')
  const sortParam = searchParams.get('sort')

  const { filters, update, reset, results } = useFilters(games, {
    genre: genreParam ?? 'Todos',
    sort: sortParam ?? 'rating',
  })

  // Links da Home (gênero/ordenação) também ajustam a URL.
  useEffect(() => {
    if (genreParam) update('genre', genreParam)
    if (sortParam) update('sort', sortParam)
  }, [genreParam, sortParam, update])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-kicker mb-2">// biblioteca completa</p>
          <h1 className="text-5xl font-extrabold sm:text-6xl">Catálogo</h1>
          <p className="text-muted mt-2 text-sm">
            Busque, filtre e compare 24 jogos antes de decidir onde investir seu tempo.
          </p>
        </div>
        <p className="panel px-4 py-3 text-sm" aria-live="polite">
          <span className="font-display text-2xl font-bold text-acid">{results.length}</span>{' '}
          {results.length === 1 ? 'resultado' : 'resultados'}
        </p>
      </div>

      <FilterBar
        filters={filters}
        update={update}
        reset={reset}
        genres={genres}
        platforms={platforms}
      />

      {loading ? (
        <GridSkeleton count={8} />
      ) : results.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {results.map((game) => <GameCard key={game.id} game={game} />)}
        </div>
      ) : (
        <EmptyState
          title="Nenhum jogo encontrado"
          description="Tente outra combinação de filtros ou limpe a busca para ver o catálogo inteiro."
          actionLabel="Limpar filtros"
          onAction={reset}
        />
      )}
    </div>
  )
}

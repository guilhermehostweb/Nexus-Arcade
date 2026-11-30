import { Link } from 'react-router-dom'
import { useFavorites } from '../hooks/useFavorites'
import { useGames } from '../hooks/useGames'
import { formatPrice, formatScore } from '../utils/format'
import EmptyState from '../components/EmptyState'
import { GameCardSkeleton } from '../components/Skeleton'

export default function Wishlist() {
  const { favorites, removeFavorite } = useFavorites()
  const { games, loading } = useGames()
  const favoriteGames = games.filter((game) => favorites.includes(game.id))
  const total = favoriteGames.reduce((sum, game) => sum + game.price, 0)

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="section-kicker mb-2">// salvo para depois</p>
          <h1 className="text-5xl font-extrabold sm:text-6xl">Lista de desejos</h1>
          <p className="text-muted mt-2 text-sm">
            Seus jogos favoritos ficam guardados neste navegador, sem conta e sem login.
          </p>
        </div>
        {favoriteGames.length > 0 && (
          <div className="panel px-5 py-4 text-right">
            <p className="text-muted text-[10px] font-bold uppercase tracking-widest">Total estimado</p>
            <p className="font-display text-3xl font-bold text-acid">{formatPrice(total)}</p>
            <p className="text-muted text-xs">
              {favoriteGames.length} {favoriteGames.length === 1 ? 'jogo' : 'jogos'} · grátis não somam
            </p>
          </div>
        )}
      </div>

      {loading ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {Array.from({ length: 4 }, (_, index) => <GameCardSkeleton key={index} />)}
        </div>
      ) : favoriteGames.length === 0 ? (
        <EmptyState
          title="Sua lista está vazia"
          description="Toque no coração de um jogo no catálogo para guardá-lo aqui e acompanhar o total estimado."
          actionLabel="Explorar catálogo"
          actionTo="/catalogo"
        />
      ) : (
        <div className="space-y-3">
          {favoriteGames.map((game, index) => (
            <article key={game.id} className="panel flex flex-wrap items-center gap-4 rounded-sm p-3 sm:flex-nowrap sm:p-4">
              <span className="text-muted hidden w-8 font-display text-xl font-bold sm:block">
                {String(index + 1).padStart(2, '0')}
              </span>
              <img
                src={game.cover}
                alt={`Capa do jogo ${game.title}`}
                className="h-24 w-20 shrink-0 rounded-sm object-cover"
              />
              <div className="min-w-0 flex-1">
                <h2 className="text-2xl font-bold">{game.title}</h2>
                <p className="text-muted mt-0.5 text-xs">
                  {game.genres.join(' · ')} · {game.year} · nota {formatScore(game.rating)}
                </p>
                <p className="text-muted mt-2 line-clamp-1 text-sm">{game.shortDescription}</p>
              </div>
              <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
                <span className={`font-display text-xl font-bold ${game.price === 0 ? 'text-acid' : 'text-neon'}`}>
                  {formatPrice(game.price)}
                </span>
                <Link to={`/jogo/${game.slug}`} className="btn btn-ghost !px-3 !py-2">Ver</Link>
                <button
                  type="button"
                  onClick={() => removeFavorite(game.id)}
                  className="btn btn-ghost !px-3 !py-2 hover:!border-[var(--magenta)] hover:!text-pink"
                  aria-label={`Remover ${game.title} da lista de desejos`}
                >
                  Remover
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

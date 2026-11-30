import { Link } from 'react-router-dom'
import { useGames } from '../hooks/useGames'
import { useCompare } from '../hooks/useCompare'
import { formatPrice, scoreLabels } from '../utils/format'
import EmptyState from '../components/EmptyState'
import RatingBar from '../components/RatingBar'
import ScoreBadge from '../components/ScoreBadge'
import { DetailSkeleton } from '../components/Skeleton'

export default function Compare() {
  const { games, loading } = useGames()
  const { selected, remove, clear } = useCompare()
  const chosen = selected
    .map((id) => games.find((game) => game.id === id))
    .filter(Boolean)

  if (loading) return <DetailSkeleton />

  if (chosen.length < 2) {
    return (
      <EmptyState
        title="Escolha pelo menos 2 jogos"
        description="Adicione jogos ao comparador pelo catálogo, pela home ou pela ficha de cada jogo. O limite é 3 títulos."
        actionLabel="Ir ao catálogo"
        actionTo="/catalogo"
      />
    )
  }

  const bestRating = Math.max(...chosen.map((game) => game.rating))
  const paidPrices = chosen.filter((game) => game.price > 0).map((game) => game.price)
  const lowestPrice = paidPrices.length > 0 ? Math.min(...paidPrices) : null

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-kicker mb-2">// frente a frente</p>
          <h1 className="text-5xl font-extrabold sm:text-6xl">Comparador</h1>
          <p className="text-muted mt-2 text-sm">
            Preço, nota, gêneros, plataformas e os quatro critérios lado a lado.
          </p>
        </div>
        <button type="button" onClick={clear} className="btn btn-ghost">
          Limpar seleção
        </button>
      </div>

      <div className={`grid gap-4 ${chosen.length === 3 ? 'xl:grid-cols-3' : 'md:grid-cols-2'}`}>
        {chosen.map((game) => (
          <article key={game.id} className="panel card-cut flex flex-col overflow-hidden">
            <div className="relative">
              <img src={game.cover} alt={`Capa do jogo ${game.title}`} className="aspect-[16/10] w-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
                <h2 className="text-3xl font-extrabold text-white">{game.title}</h2>
                <ScoreBadge score={game.rating} compact />
              </div>
              <button
                type="button"
                onClick={() => remove(game.id)}
                aria-label={`Remover ${game.title} do comparador`}
                className="absolute right-3 top-3 rounded-sm border border-white/30 bg-black/60 px-2 py-1 text-xs font-bold text-white hover:border-[var(--magenta)]"
              >
                × Remover
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-5 p-5">
              <div className="flex flex-wrap gap-2">
                {game.rating === bestRating && <span className="chip !border-[var(--lime)] text-acid">★ Maior nota</span>}
                {lowestPrice !== null && game.price === lowestPrice && (
                  <span className="chip !border-[var(--cyan)] text-neon">↓ Menor preço</span>
                )}
                {game.price === 0 && <span className="chip !border-[var(--lime)] text-acid">Grátis</span>}
              </div>

              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-muted text-[10px] font-bold uppercase tracking-widest">Preço</dt>
                  <dd className="font-display text-xl font-bold">{formatPrice(game.price)}</dd>
                </div>
                <div>
                  <dt className="text-muted text-[10px] font-bold uppercase tracking-widest">Ano</dt>
                  <dd className="font-display text-xl font-bold">{game.year}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-muted text-[10px] font-bold uppercase tracking-widest">Gêneros</dt>
                  <dd className="font-semibold">{game.genres.join(' · ')}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-muted text-[10px] font-bold uppercase tracking-widest">Plataformas</dt>
                  <dd className="font-semibold">{game.platforms.join(', ')}</dd>
                </div>
              </dl>

              <div className="border-t border-soft pt-4">
                <h3 className="mb-4 text-xl font-bold">Notas por critério</h3>
                <div className="space-y-3">
                  {Object.entries(game.scores).map(([criterion, value]) => (
                    <RatingBar key={criterion} label={scoreLabels[criterion] ?? criterion} value={value} />
                  ))}
                </div>
              </div>

              <Link to={`/jogo/${game.slug}`} className="btn btn-ghost mt-auto">
                Ver ficha completa →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

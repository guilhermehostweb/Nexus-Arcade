import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { genres as allGenres } from '../data/games'
import { useGames } from '../hooks/useGames'
import { formatPrice, formatScore } from '../utils/format'
import GameCard from '../components/GameCard'
import GenreTile from '../components/GenreTile'
import SectionHeading from '../components/SectionHeading'
import ScoreBadge from '../components/ScoreBadge'
import { GridSkeleton } from '../components/Skeleton'

const ticker = ['RPG', 'INDIE', 'SOULSLIKE', 'COZY', 'SANDBOX', 'RETRÔ', 'CO-OP', 'AAA']

function Hero({ game, count, average }) {
  return (
    <section className="relative overflow-hidden border-b border-soft pb-12 pt-6">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative z-10">
          <p className="section-kicker mb-4">// sinal 01 — catálogo vivo</p>
          <h1 className="text-6xl font-extrabold leading-[0.86] sm:text-7xl lg:text-[6.5rem]">
            Jogos que
            <br />
            <span className="text-acid">grudam</span> na
            <br />
            <span className="text-neon">memória.</span>
          </h1>
          <p className="text-muted mt-6 max-w-lg text-base leading-relaxed">
            Reviews sinceras, filtros que realmente ajudam e um quiz para decidir o que jogar hoje.
            Sem loja, sem carrinho — só a sua próxima boa experiência.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/catalogo" className="btn btn-primary">
              Explorar catálogo <span aria-hidden="true">→</span>
            </Link>
            <Link to="/quiz" className="btn btn-ghost">
              Qual jogo jogar hoje?
            </Link>
          </div>
          <dl className="mt-9 flex flex-wrap gap-x-8 gap-y-4 border-t border-soft pt-5">
            <div>
              <dt className="text-muted text-[10px] font-bold uppercase tracking-widest">Jogos no catálogo</dt>
              <dd className="font-display text-3xl font-bold">{count}</dd>
            </div>
            <div>
              <dt className="text-muted text-[10px] font-bold uppercase tracking-widest">Nota média geral</dt>
              <dd className="font-display text-3xl font-bold text-acid">{formatScore(average)}</dd>
            </div>
            <div>
              <dt className="text-muted text-[10px] font-bold uppercase tracking-widest">Critérios por review</dt>
              <dd className="font-display text-3xl font-bold text-neon">04</dd>
            </div>
          </dl>
        </div>

        {game && (
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-6 rounded-full border border-dashed border-[var(--cyan)]/30" aria-hidden="true" />
            <Link to={`/jogo/${game.slug}`} className="panel card-cut group relative block overflow-hidden">
              <img
                src={game.cover}
                alt={`Capa do jogo em destaque ${game.title}`}
                className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute left-4 top-4 flex items-center gap-2">
                <span className="chip border-white/30 bg-black/60 text-white">★ Destaque</span>
                <ScoreBadge score={game.rating} compact />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[var(--cyan)]">
                  {game.genres.join(' / ')}
                </p>
                <h2 className="mt-1 text-4xl font-extrabold text-white">{game.title}</h2>
                <p className="mt-2 text-sm text-white/75">{game.shortDescription}</p>
                <div className="mt-4 flex items-center justify-between text-sm font-bold text-white">
                  <span>{formatPrice(game.price)}</span>
                  <span className="text-[var(--lime)]">Ver ficha →</span>
                </div>
              </div>
            </Link>
          </div>
        )}
      </div>

      <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 overflow-hidden border-y border-soft py-3 text-[11px] font-bold uppercase tracking-[0.28em] text-muted">
        {ticker.map((word) => (
          <span key={word} className="whitespace-nowrap">◆ {word}</span>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  const { games, loading } = useGames()

  const { featured, trending, releases, classics, genreCounts, averageRating } = useMemo(() => {
    const sorted = [...games].sort((a, b) => b.rating - a.rating)
    const averageRating = games.length
      ? games.reduce((total, game) => total + game.rating, 0) / games.length
      : 0
    return {
      featured: sorted.filter((game) => game.featured)[0],
      trending: sorted.slice(0, 4),
      releases: games.filter((game) => game.year >= 2023).sort((a, b) => b.year - a.year).slice(0, 4),
      classics: games.filter((game) => game.year <= 2019).sort((a, b) => b.rating - a.rating).slice(0, 4),
      genreCounts: allGenres.map((genre) => ({
        genre,
        count: games.filter((game) => game.genres.includes(genre)).length,
      })),
      averageRating,
    }
  }, [games])

  return (
    <div className="space-y-14">
      {loading ? (
        <div className="skeleton h-[540px] rounded-sm" aria-label="Carregando destaque" />
      ) : (
        <Hero game={featured} count={games.length} average={averageRating} />
      )}

      <section>
        <SectionHeading
          kicker="// mais bem avaliados"
          title="Em alta"
          description="Os favoritos da comunidade segundo a nota média do catálogo."
          actionLabel="Ver tudo"
          actionTo="/catalogo"
        />
        {loading ? <GridSkeleton count={4} /> : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {trending.map((game) => <GameCard key={game.id} game={game} />)}
          </div>
        )}
      </section>

      <section>
        <SectionHeading
          kicker="// chegando agora"
          title="Lançamentos"
          description="Novidades de 2023 em diante, com fichas técnicas completas."
          actionLabel="Filtrar por ano"
          actionTo="/catalogo?sort=year"
        />
        {loading ? <GridSkeleton count={4} /> : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {releases.map((game) => <GameCard key={game.id} game={game} />)}
          </div>
        )}
      </section>

      <section>
        <SectionHeading
          kicker="// ainda vale jogar"
          title="Clássicos"
          description="Títulos até 2019 que continuam ensinando como se faz um bom jogo."
        />
        {loading ? <GridSkeleton count={4} /> : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {classics.map((game) => <GameCard key={game.id} game={game} />)}
          </div>
        )}
      </section>

      <section>
        <SectionHeading kicker="// atalhos" title="Explore por gênero" />
        {loading ? (
          <div className="skeleton h-40 rounded-sm" />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {genreCounts.map(({ genre, count }) => (
              <GenreTile key={genre} genre={genre} count={count} />
            ))}
          </div>
        )}
      </section>

      <section className="panel scanline relative overflow-hidden rounded-sm p-7 sm:p-10">
        <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="section-kicker mb-2">// indecisão? nunca mais</p>
            <h2 className="text-4xl font-extrabold sm:text-5xl">Qual jogo jogar hoje?</h2>
            <p className="text-muted mt-2 max-w-xl text-sm">
              Quatro perguntas rápidas sobre humor, tempo e estilo. O catálogo devolve três sugestões.
            </p>
          </div>
          <Link to="/quiz" className="btn btn-primary shrink-0">Começar quiz →</Link>
        </div>
      </section>
    </div>
  )
}

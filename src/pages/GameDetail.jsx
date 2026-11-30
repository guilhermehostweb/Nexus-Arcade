import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useGames } from '../hooks/useGames'
import { useReviews } from '../hooks/useReviews'
import { useFavorites } from '../hooks/useFavorites'
import { useCompare } from '../hooks/useCompare'
import { formatPrice, scoreLabels } from '../utils/format'
import RatingBar from '../components/RatingBar'
import ScoreBadge from '../components/ScoreBadge'
import ReviewList from '../components/ReviewList'
import ReviewForm from '../components/ReviewForm'
import EmptyState from '../components/EmptyState'
import { DetailSkeleton } from '../components/Skeleton'

export default function GameDetail() {
  const { slug } = useParams()
  const { games, loading } = useGames()

  if (loading) return <DetailSkeleton />

  const game = games.find((item) => item.slug === slug)

  if (!game) {
    return (
      <EmptyState
        title="Jogo não encontrado"
        description="O endereço pode estar errado ou o jogo saiu do catálogo."
        actionLabel="Voltar ao catálogo"
        actionTo="/catalogo"
      />
    )
  }

  return <GameDetailContent game={game} />
}

function GameDetailContent({ game }) {
  const { reviews, addReview, customCount } = useReviews(game)
  const { isFavorite, toggleFavorite } = useFavorites()
  const { isSelected, toggle, isFull } = useCompare()
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    setActiveImage(0)
  }, [game.slug])

  const gallery = [game.cover, ...game.gallery]
  const favorite = isFavorite(game.id)
  const selected = isSelected(game.id)

  return (
    <div className="space-y-10">
      <nav className="text-muted flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-widest" aria-label="Trilha de navegação">
        <Link to="/" className="hover:text-[var(--cyan)]">Início</Link>
        <span aria-hidden="true">/</span>
        <Link to="/catalogo" className="hover:text-[var(--cyan)]">Catálogo</Link>
        <span aria-hidden="true">/</span>
        <span className="text-acid">{game.title}</span>
      </nav>

      <section className="grid gap-8 lg:grid-cols-[minmax(0,420px)_1fr]">
        <div>
          <div className="panel card-cut overflow-hidden">
            <img
              src={gallery[activeImage]}
              alt={activeImage === 0 ? `Capa do jogo ${game.title}` : `Imagem ${activeImage} da galeria de ${game.title}`}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {gallery.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveImage(index)}
                aria-label={`Ver imagem ${index + 1} de ${game.title}`}
                aria-pressed={activeImage === index}
                className={`overflow-hidden rounded-sm border-2 transition-all ${
                  activeImage === index ? 'border-[var(--lime)]' : 'border-soft opacity-70 hover:opacity-100'
                }`}
              >
                <img src={image} alt="" className="aspect-[4/5] w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="section-kicker mb-3">// ficha técnica</p>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h1 className="text-5xl font-extrabold leading-[0.95] sm:text-6xl">{game.title}</h1>
            <ScoreBadge score={game.rating} />
          </div>
          <p className="text-muted mt-4 text-base">{game.shortDescription}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => toggleFavorite(game.id)}
              aria-pressed={favorite}
              className={favorite ? 'btn btn-primary' : 'btn btn-ghost'}
            >
              {favorite ? '★ Na lista de desejos' : '☆ Adicionar aos desejos'}
            </button>
            <button
              type="button"
              onClick={() => toggle(game.id)}
              disabled={!selected && isFull}
              aria-pressed={selected}
              className="btn btn-ghost disabled:cursor-not-allowed disabled:opacity-40"
            >
              {selected ? '✓ No comparador' : '+ Comparar'}
            </button>
          </div>

          <dl className="panel mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-sm sm:grid-cols-3">
            {[
              ['Ano', game.year],
              ['Desenvolvedora', game.developer],
              ['Preço', formatPrice(game.price)],
            ].map(([label, value]) => (
              <div key={label} className="bg-[var(--panel-soft)] p-4">
                <dt className="text-muted text-[10px] font-bold uppercase tracking-widest">{label}</dt>
                <dd className="font-display mt-1 text-lg font-bold">{value}</dd>
              </div>
            ))}
            <div className="bg-[var(--panel-soft)] p-4 sm:col-span-2">
              <dt className="text-muted text-[10px] font-bold uppercase tracking-widest">Gêneros</dt>
              <dd className="mt-1 text-sm font-semibold">{game.genres.join(' · ')}</dd>
            </div>
            <div className="bg-[var(--panel-soft)] p-4">
              <dt className="text-muted text-[10px] font-bold uppercase tracking-widest">Plataformas</dt>
              <dd className="mt-1 text-sm font-semibold">{game.platforms.join(', ')}</dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-wrap gap-2">
            {game.tags.map((tag) => <span key={tag} className="chip">#{tag}</span>)}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="panel rounded-sm p-6">
          <h2 className="text-2xl font-bold">Sobre o jogo</h2>
          <p className="text-muted mt-3 text-sm leading-relaxed">{game.longDescription}</p>
        </div>
        <div className="panel rounded-sm p-6">
          <h2 className="text-2xl font-bold">Notas por critério</h2>
          <p className="text-muted mb-5 mt-1 text-xs">Média dos avaliadores em quatro eixos.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {Object.entries(game.scores).map(([criterion, value]) => (
              <RatingBar key={criterion} label={scoreLabels[criterion] ?? criterion} value={value} />
            ))}
          </div>
        </div>
      </section>

      <section className="panel rounded-sm p-6">
        <h2 className="text-2xl font-bold">Requisitos mínimos</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {game.minRequirements.split(' • ').map((item) => (
            <li key={item} className="text-muted flex gap-2 text-sm">
              <span className="text-acid" aria-hidden="true">▸</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="section-kicker mb-1">// vozes da comunidade</p>
            <h2 className="text-3xl font-bold">Reviews</h2>
          </div>
          <p className="text-muted text-sm" aria-live="polite">
            {reviews.length} {reviews.length === 1 ? 'avaliação' : 'avaliações'}
            {customCount > 0 && ` · ${customCount} sua${customCount === 1 ? '' : 's'}`}
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <ReviewList reviews={reviews} />
          <ReviewForm onSubmit={addReview} />
        </div>
      </section>
    </div>
  )
}

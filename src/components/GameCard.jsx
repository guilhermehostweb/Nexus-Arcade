import { Link } from 'react-router-dom'
import { useFavorites } from '../hooks/useFavorites'
import { useCompare } from '../hooks/useCompare'
import { formatPrice } from '../utils/format'
import ScoreBadge from './ScoreBadge'

function HeartIcon({ filled }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    </svg>
  )
}

export default function GameCard({ game }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const { isSelected, toggle, isFull } = useCompare()
  const favorite = isFavorite(game.id)
  const selected = isSelected(game.id)

  return (
    <article className="panel card-cut group relative flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[var(--cyan)] hover:shadow-neon">
      <Link to={`/jogo/${game.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-black">
          <img
            src={game.cover}
            alt={`Capa do jogo ${game.title}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute left-3 top-3">
            <ScoreBadge score={game.rating} compact />
          </div>
          <div className="absolute bottom-3 right-3 chip border-white/30 bg-black/60 text-white">
            {game.year}
          </div>
        </div>
      </Link>

      <button
        type="button"
        onClick={() => toggleFavorite(game.id)}
        aria-pressed={favorite}
        aria-label={favorite ? `Remover ${game.title} da lista de desejos` : `Adicionar ${game.title} à lista de desejos`}
        title={favorite ? 'Remover dos desejos' : 'Adicionar aos desejos'}
        className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-sm border backdrop-blur-sm transition-colors ${
          favorite
            ? 'border-[var(--lime)] bg-[var(--lime)] text-[#080b14]'
            : 'border-white/30 bg-black/60 text-white hover:border-[var(--lime)] hover:text-[var(--lime)]'
        }`}
      >
        <HeartIcon filled={favorite} />
      </button>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-xl font-bold leading-tight">{game.title}</h3>
        <p className="text-muted mt-1 text-xs">{game.developer}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {game.genres.slice(0, 2).map((genre) => (
            <span key={genre} className="chip !px-2 !py-0.5 !text-[10px]">{genre}</span>
          ))}
        </div>
        <p className="text-muted mt-3 line-clamp-2 text-sm">{game.shortDescription}</p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <span className={`font-display text-xl font-bold ${game.price === 0 ? 'text-acid' : 'text-neon'}`}>
            {formatPrice(game.price)}
          </span>
          <button
            type="button"
            onClick={() => toggle(game.id)}
            disabled={!selected && isFull}
            aria-pressed={selected}
            title={selected ? 'Remover do comparador' : isFull ? 'Comparador cheio (máximo 3)' : 'Adicionar ao comparador'}
            className={`rounded-sm border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
              selected
                ? 'border-[var(--magenta)] bg-[var(--magenta)] text-white'
                : 'border-soft hover:border-[var(--magenta)] hover:text-pink'
            }`}
          >
            <span aria-hidden="true">{selected ? '✓' : '+'}</span> Comparar
            <span className="sr-only">{game.title}</span>
          </button>
        </div>
      </div>
    </article>
  )
}

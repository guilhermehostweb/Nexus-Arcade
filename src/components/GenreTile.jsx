import { Link } from 'react-router-dom'

export default function GenreTile({ genre, count }) {
  return (
    <Link
      to={`/catalogo?genero=${encodeURIComponent(genre)}`}
      className="panel group flex items-center justify-between gap-3 rounded-sm px-4 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--cyan)]"
    >
      <span className="font-display text-lg font-bold uppercase">{genre}</span>
      <span className="flex items-center gap-2 text-xs text-neon">
        {count} {count === 1 ? 'jogo' : 'jogos'}
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  )
}

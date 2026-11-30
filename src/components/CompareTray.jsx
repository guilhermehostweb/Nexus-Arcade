import { Link, useLocation } from 'react-router-dom'
import { games } from '../data/games'
import { useCompare } from '../hooks/useCompare'

export default function CompareTray() {
  const { selected, remove, clear } = useCompare()
  const { pathname } = useLocation()

  if (selected.length === 0 || pathname.startsWith('/comparar')) return null

  const selectedGames = selected
    .map((id) => games.find((game) => game.id === id))
    .filter(Boolean)
  const canCompare = selectedGames.length >= 2

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-soft bg-[var(--panel)]/95 px-4 py-3 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3">
        <p className="section-kicker">Comparador</p>
        <div className="flex flex-1 flex-wrap gap-2" aria-live="polite">
          {selectedGames.map((game) => (
            <span key={game.id} className="panel-soft flex items-center gap-2 rounded-sm py-1 pl-1 pr-2 text-xs font-semibold">
              <img src={game.cover} alt="" className="h-7 w-6 object-cover" />
              {game.title}
              <button
                type="button"
                onClick={() => remove(game.id)}
                aria-label={`Remover ${game.title} do comparador`}
                className="text-muted text-base leading-none hover:text-pink"
              >
                ×
              </button>
            </span>
          ))}
          {Array.from({ length: Math.max(0, 2 - selectedGames.length) }, (_, index) => (
            <span key={index} className="text-muted rounded-sm border border-dashed border-soft px-3 py-2 text-xs">
              + jogo
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={clear} className="text-muted text-xs font-semibold uppercase tracking-widest hover:text-pink">
            Limpar
          </button>
          {canCompare ? (
            <Link to="/comparar" className="btn btn-primary !py-2">
              Comparar ({selectedGames.length})
            </Link>
          ) : (
            <span className="btn btn-ghost cursor-not-allowed !py-2 opacity-60" aria-disabled="true">
              Escolha mais 1
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

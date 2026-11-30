export function GameCardSkeleton() {
  return (
    <div className="panel card-cut overflow-hidden" aria-hidden="true">
      <div className="skeleton aspect-[4/5] w-full" />
      <div className="space-y-3 p-4">
        <div className="skeleton h-5 w-2/3 rounded-sm" />
        <div className="skeleton h-3 w-1/2 rounded-sm" />
        <div className="skeleton h-3 w-full rounded-sm" />
        <div className="skeleton h-8 w-1/3 rounded-sm" />
      </div>
    </div>
  )
}

export function GridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4" aria-label="Carregando jogos">
      {Array.from({ length: count }, (_, index) => (
        <GameCardSkeleton key={index} />
      ))}
    </div>
  )
}

export function DetailSkeleton() {
  return (
    <div className="space-y-8" aria-label="Carregando detalhes do jogo">
      <div className="skeleton h-8 w-1/3 rounded-sm" />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,380px)_1fr]">
        <div className="skeleton aspect-[4/5] rounded-sm" />
        <div className="space-y-4">
          <div className="skeleton h-12 w-3/4 rounded-sm" />
          <div className="skeleton h-4 w-full rounded-sm" />
          <div className="skeleton h-4 w-5/6 rounded-sm" />
          <div className="skeleton h-32 w-full rounded-sm" />
        </div>
      </div>
    </div>
  )
}

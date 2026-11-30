import { formatDate } from '../utils/format'
import ScoreBadge from './ScoreBadge'

export default function ReviewList({ reviews }) {
  if (reviews.length === 0) {
    return <p className="text-muted text-sm">Nenhuma avaliação ainda. Seja a primeira pessoa a opinar!</p>
  }

  return (
    <div className="space-y-3">
      {reviews.map((review) => (
        <article key={review.id ?? `${review.author}-${review.date}`} className="panel-soft rounded-sm p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-lg font-bold">{review.author}</span>
                {review.createdByUser && (
                  <span className="chip !border-[var(--lime)] !px-2 !py-0.5 !text-[10px] text-acid">
                    Sua avaliação
                  </span>
                )}
              </div>
              <p className="text-muted mt-0.5 text-xs">{review.formattedDate ?? formatDate(review.date)}</p>
            </div>
            <ScoreBadge score={review.rating} compact label="Nota" />
          </div>
          <p className="text-muted mt-3 text-sm leading-relaxed">“{review.text}”</p>
        </article>
      ))}
    </div>
  )
}

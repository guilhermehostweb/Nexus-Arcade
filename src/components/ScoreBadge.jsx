import { formatScore, scoreColor } from '../utils/format'

export default function ScoreBadge({ score, compact = false, label = 'Nota' }) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-sm border border-white/25 bg-black/65 px-2 py-1 backdrop-blur-sm ${compact ? 'min-w-[46px]' : 'min-w-[62px]'}`}
      aria-label={`${label}: ${formatScore(score)} de 10`}
    >
      <span className={`font-display text-xl font-bold leading-none ${scoreColor(score)}`}>
        {formatScore(score)}
      </span>
      {!compact && <span className="text-[9px] font-bold uppercase tracking-widest text-white/60">{label}</span>}
    </div>
  )
}

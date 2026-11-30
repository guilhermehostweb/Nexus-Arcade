import { formatScore, scoreColor } from '../utils/format'

export default function RatingBar({ label, value }) {
  const width = `${Math.min(100, Math.max(0, value * 10))}%`

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-3 text-xs">
        <span className="font-semibold">{label}</span>
        <span className={`font-display text-base font-bold leading-none ${scoreColor(value)}`}>
          {formatScore(value)}
        </span>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full border-soft bg-[var(--panel-soft)]"
        role="meter"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin="0"
        aria-valuemax="10"
      >
        <div
          className="h-full rounded-full bg-current transition-[width] duration-700"
          style={{ width, color: 'var(--cyan)' }}
        />
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'

export default function SectionHeading({ kicker, title, description, actionLabel, actionTo }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        {kicker && <p className="section-kicker mb-1">{kicker}</p>}
        <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
        {description && <p className="text-muted mt-2 max-w-2xl text-sm">{description}</p>}
      </div>
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn btn-ghost">
          {actionLabel} <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  )
}

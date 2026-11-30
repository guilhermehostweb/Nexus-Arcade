import { Link } from 'react-router-dom'

export default function EmptyState({ title, description, actionLabel, actionTo, onAction }) {
  return (
    <div className="panel flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-[var(--cyan)] text-3xl text-neon">
        ?
      </div>
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="text-muted mt-2 max-w-md text-sm">{description}</p>
      {actionLabel && onAction && (
        <button type="button" onClick={onAction} className="btn btn-primary mt-6">
          {actionLabel}
        </button>
      )}
      {actionLabel && !onAction && actionTo && (
        <Link to={actionTo} className="btn btn-primary mt-6">
          {actionLabel}
        </Link>
      )}
    </div>
  )
}

import { useState } from 'react'
import { formatScore, scoreColor } from '../utils/format'

const emptyForm = { author: '', rating: 8, text: '' }

export default function ReviewForm({ onSubmit }) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))

  function handleSubmit(event) {
    event.preventDefault()

    if (!form.author.trim()) {
      setError('Informe seu nome para publicar a avaliação.')
      return
    }
    if (form.text.trim().length < 10) {
      setError('Escreva pelo menos 10 caracteres sobre o jogo.')
      return
    }

    onSubmit(form)
    setForm(emptyForm)
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="panel rounded-sm p-5">
      <h3 className="text-2xl font-bold">Deixe sua avaliação</h3>
      <p className="text-muted mt-1 text-xs">Aparece na hora e fica salva neste navegador.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto]">
        <div>
          <label className="field-label" htmlFor="review-author">Seu nome</label>
          <input
            id="review-author"
            className="input"
            placeholder="Como quer ser chamado(a)?"
            maxLength={40}
            value={form.author}
            onChange={(event) => update('author', event.target.value)}
          />
        </div>
        <div className="sm:w-40">
          <label className="field-label" htmlFor="review-rating">Sua nota</label>
          <div className="flex items-center gap-3">
            <input
              id="review-rating"
              type="range"
              min="0"
              max="10"
              step="0.5"
              className="w-full"
              value={form.rating}
              onChange={(event) => update('rating', Number(event.target.value))}
            />
            <output htmlFor="review-rating" className={`font-display text-xl font-bold ${scoreColor(form.rating)}`}>
              {formatScore(form.rating)}
            </output>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <label className="field-label" htmlFor="review-text">Seu texto</label>
        <textarea
          id="review-text"
          className="input min-h-28 resize-y"
          placeholder="O que funcionou (ou não) para você?"
          maxLength={500}
          value={form.text}
          onChange={(event) => update('text', event.target.value)}
        />
        <p className="text-muted mt-1 text-right text-[11px]">{form.text.length}/500</p>
      </div>

      {error && (
        <p role="alert" className="mt-2 text-xs font-semibold text-[var(--magenta)]">
          {error}
        </p>
      )}

      <button type="submit" className="btn btn-primary mt-3 w-full sm:w-auto">
        Publicar avaliação
      </button>
    </form>
  )
}

import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useGames } from '../hooks/useGames'
import { quizQuestions, recommendGames } from '../utils/quiz'
import { formatPrice } from '../utils/format'
import ScoreBadge from '../components/ScoreBadge'
import { GridSkeleton } from '../components/Skeleton'

const emptyState = { answers: {}, step: 0, done: false }

export default function Quiz() {
  const { games, loading } = useGames()
  const [state, setState] = useState(emptyState)
  const { answers, step, done } = state
  const current = quizQuestions[step]
  const progress = Math.round(((done ? quizQuestions.length : step) / quizQuestions.length) * 100)

  const recommendations = useMemo(
    () => (done ? recommendGames(games, answers) : []),
    [done, answers, games],
  )

  function choose(optionId) {
    setState((currentState) => {
      const nextAnswers = { ...currentState.answers, [quizQuestions[currentState.step].id]: optionId }
      const isLast = currentState.step === quizQuestions.length - 1
      return {
        answers: nextAnswers,
        step: isLast ? currentState.step : currentState.step + 1,
        done: isLast,
      }
    })
  }

  function goBack() {
    setState((currentState) => ({
      ...currentState,
      step: Math.max(0, currentState.step - 1),
      done: false,
    }))
  }

  return (
    <div className="space-y-8">
      <div className="max-w-2xl">
        <p className="section-kicker mb-2">// modo indeciso</p>
        <h1 className="text-5xl font-extrabold sm:text-6xl">Qual jogo jogar hoje?</h1>
        <p className="text-muted mt-3 text-sm">
          Quatro perguntas rápidas. As respostas cruzam gêneros e tags do catálogo para devolver três sugestões.
        </p>
      </div>

      <div className="panel rounded-sm p-5 sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-4 text-xs font-bold uppercase tracking-widest">
          <span className="text-muted">
            {done ? 'Resultado pronto' : `Pergunta ${step + 1} de ${quizQuestions.length}`}
          </span>
          <span className="text-acid">{progress}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--panel-soft)]" role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
          <div className="h-full bg-[var(--lime)] transition-[width] duration-500" style={{ width: `${progress}%` }} />
        </div>

        {loading ? (
          <div className="mt-8"><GridSkeleton count={3} /></div>
        ) : done ? (
          <div className="mt-8 space-y-6">
            <div>
              <h2 className="text-3xl font-bold">Seus três jogos ideais</h2>
              <p className="text-muted mt-1 text-sm">Ordenados pela compatibilidade com as suas respostas.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {recommendations.map((game, index) => (
                <article key={game.id} className="panel-soft relative flex flex-col overflow-hidden rounded-sm">
                  <span className="absolute left-3 top-3 z-10 rounded-sm bg-[var(--lime)] px-2 py-1 font-display text-sm font-bold text-[#080b14]">
                    #{index + 1}
                  </span>
                  <img src={game.cover} alt={`Capa do jogo ${game.title}`} className="aspect-[16/10] w-full object-cover object-top" />
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-2xl font-bold">{game.title}</h3>
                      <ScoreBadge score={game.rating} compact />
                    </div>
                    <p className="text-muted mt-1 text-xs">{game.genres.join(' · ')} · {formatPrice(game.price)}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {game.reasons.map((reason) => (
                        <span key={reason} className="chip !px-2 !py-0.5 !text-[10px]">✓ {reason}</span>
                      ))}
                    </div>
                    <Link to={`/jogo/${game.slug}`} className="btn btn-primary mt-auto w-full">
                      Ver jogo
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <button type="button" onClick={() => setState(emptyState)} className="btn btn-ghost">
              Refazer quiz
            </button>
          </div>
        ) : (
          <fieldset className="mt-8">
            <legend className="text-3xl font-bold">{current.title}</legend>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {current.options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => choose(option.id)}
                  aria-pressed={answers[current.id] === option.id}
                  className={`panel-soft rounded-sm border px-5 py-4 text-left font-semibold transition-all hover:-translate-y-0.5 hover:border-[var(--cyan)] ${
                    answers[current.id] === option.id ? 'border-[var(--lime)] text-acid' : ''
                  }`}
                >
                  <span aria-hidden="true" className="mr-2 text-neon">▸</span>
                  {option.label}
                </button>
              ))}
            </div>
            {step > 0 && (
              <button type="button" onClick={goBack} className="btn btn-ghost mt-6">
                ← Voltar
              </button>
            )}
          </fieldset>
        )}
      </div>
    </div>
  )
}

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export const scoreLabels = {
  graphics: 'Gráficos',
  gameplay: 'Jogabilidade',
  story: 'História',
  soundtrack: 'Trilha sonora',
}

export function formatScore(value) {
  return Number(value).toFixed(1).replace('.', ',')
}

export function formatPrice(value) {
  return value === 0 ? 'Grátis' : currency.format(value)
}

export function formatDate(value) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value))
}

export function scoreColor(score) {
  if (score >= 8.5) return 'text-lime-glow'
  if (score >= 7) return 'text-cyan-glow'
  if (score >= 5) return 'text-amber-400'
  return 'text-rose-400'
}

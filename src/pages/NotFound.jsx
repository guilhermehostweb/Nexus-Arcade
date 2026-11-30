import EmptyState from '../components/EmptyState'

export default function NotFound() {
  return (
    <EmptyState
      title="Erro 404 — sinal perdido"
      description="Esta página não existe no catálogo. Volte ao início e continue explorando."
      actionLabel="Voltar ao início"
      actionTo="/"
    />
  )
}

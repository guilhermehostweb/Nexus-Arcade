import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-soft mt-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-xl font-extrabold">
            NEXUS<span className="text-neon">/</span>ARCADE
          </p>
          <p className="text-muted mt-1 text-xs">Seu catálogo de jogos, reviews e descobertas.</p>
        </div>
        <nav className="text-muted flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-widest" aria-label="Links do rodapé">
          <Link to="/catalogo" className="hover:text-[var(--cyan)]">Catálogo</Link>
          <Link to="/comparar" className="hover:text-[var(--cyan)]">Comparar</Link>
          <Link to="/quiz" className="hover:text-[var(--cyan)]">Quiz</Link>
          <Link to="/desejos" className="hover:text-[var(--cyan)]">Desejos</Link>
          <Link to="/sobre" className="hover:text-[var(--cyan)]">Sobre</Link>
        </nav>
        <p className="text-muted max-w-xs text-xs sm:text-right">
          Projeto acadêmico. Notas, reviews e preços são fictícios. Os jogos citados pertencem
          aos seus respectivos donos.
        </p>
      </div>
    </footer>
  )
}

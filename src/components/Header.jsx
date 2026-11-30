import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'
import { useFavorites } from '../hooks/useFavorites'
import { useCompare } from '../hooks/useCompare'

const links = [
  { to: '/', label: 'Início', end: true },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/comparar', label: 'Comparar' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/sobre', label: 'Sobre' },
]

function navClass({ isActive }) {
  return `relative px-3 py-2 text-sm font-semibold uppercase tracking-wider transition-colors ${
    isActive ? 'text-acid' : 'text-muted hover:text-[var(--cyan)]'
  }`
}

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  const { count } = useFavorites()
  const { selected } = useCompare()
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <header className="sticky top-0 z-50 border-b border-soft bg-[var(--bg)]/90 backdrop-blur-lg">
      <div className="h-[3px] bg-gradient-to-r from-[var(--cyan)] via-[var(--lime)] to-[var(--magenta)]" />
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="group flex shrink-0 items-center gap-3">
          <span className="card-cut flex h-10 w-10 items-center justify-center bg-[var(--lime)] font-display text-2xl font-extrabold text-[#080b14] transition-transform group-hover:rotate-6">
            N
          </span>
          <span className="font-display text-xl font-extrabold leading-none tracking-tight sm:text-2xl">
            NEXUS<span className="text-neon">/</span>ARCADE
          </span>
          <span className="sr-only">— início</span>
        </Link>

        <nav className="ml-auto hidden items-center lg:flex" aria-label="Navegação principal">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={navClass}>
              {link.label}
              {link.to === '/comparar' && selected.length > 0 && (
                <span className="text-acid ml-1 text-[10px]">{selected.length}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <Link
            to="/desejos"
            className="btn btn-ghost !px-3 !py-2"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-pink" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
            </svg>
            <span className="font-display text-base font-bold">{count}</span>
            <span className="hidden xl:inline">Desejos</span>
            <span className="sr-only">{count === 1 ? 'jogo' : 'jogos'} na lista de desejos</span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            className="btn btn-ghost !h-[42px] !w-[42px] !px-0"
            aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            title={theme === 'dark' ? 'Tema claro' : 'Tema escuro'}
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="btn btn-ghost !h-[42px] !w-[42px] !px-0 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label="Abrir menu"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" className="border-t border-soft px-4 py-2 lg:hidden" aria-label="Navegação mobile">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={navClass}>
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/desejos" className={navClass}>Lista de desejos</NavLink>
        </nav>
      )}
    </header>
  )
}

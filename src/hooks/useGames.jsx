import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { games as mockGames } from '../data/games'

const GamesContext = createContext(null)

/** Simula o carregamento de uma API local para exercitar os skeletons. */
export function GamesProvider({ children }) {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setGames(mockGames)
      setLoading(false)
    }, 420)
    return () => window.clearTimeout(timer)
  }, [])

  const value = useMemo(() => ({ games, loading }), [games, loading])

  return <GamesContext.Provider value={value}>{children}</GamesContext.Provider>
}

export function useGames() {
  const context = useContext(GamesContext)
  if (!context) throw new Error('useGames precisa estar dentro de GamesProvider')
  return context
}

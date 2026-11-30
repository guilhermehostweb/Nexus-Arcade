import { createContext, useContext, useMemo } from 'react'
import { useLocalStorage } from './useLocalStorage'

const MAX_GAMES = 3
const CompareContext = createContext(null)

export function CompareProvider({ children }) {
  const [selected, setSelected] = useLocalStorage('nexus:v2:compare', [])

  const value = useMemo(
    () => ({
      selected,
      isFull: selected.length >= MAX_GAMES,
      isSelected: (id) => selected.includes(id),
      toggle: (id) =>
        setSelected((current) => {
          if (current.includes(id)) return current.filter((item) => item !== id)
          if (current.length >= MAX_GAMES) return current
          return [...current, id]
        }),
      remove: (id) => setSelected((current) => current.filter((item) => item !== id)),
      clear: () => setSelected([]),
    }),
    [selected, setSelected],
  )

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
}

export function useCompare() {
  const context = useContext(CompareContext)
  if (!context) throw new Error('useCompare precisa estar dentro de CompareProvider')
  return context
}

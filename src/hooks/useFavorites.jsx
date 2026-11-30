import { createContext, useContext, useMemo } from 'react'
import { useLocalStorage } from './useLocalStorage'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('nexus:v2:favorites', [])

  const value = useMemo(
    () => ({
      favorites,
      count: favorites.length,
      isFavorite: (id) => favorites.includes(id),
      toggleFavorite: (id) =>
        setFavorites((current) =>
          current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
        ),
      removeFavorite: (id) =>
        setFavorites((current) => current.filter((item) => item !== id)),
    }),
    [favorites, setFavorites],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) throw new Error('useFavorites precisa estar dentro de FavoritesProvider')
  return context
}

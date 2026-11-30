import { useMemo } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { formatDate } from '../utils/format'

/** Reviews mock + reviews criadas pelo usuário, persistidas por jogo. */
export function useReviews(game) {
  const [customReviews, setCustomReviews] = useLocalStorage(`nexus:v2:reviews:${game.id}`, [])

  const reviews = useMemo(() => {
    const all = [...customReviews, ...game.reviews]
    return all.slice().sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [customReviews, game.reviews])

  function addReview({ author, rating, text }) {
    setCustomReviews((current) => [
      {
        id: `user-${Date.now()}`,
        author: author.trim(),
        rating: Number(rating),
        text: text.trim(),
        date: new Date().toISOString(),
        createdByUser: true,
        formattedDate: formatDate(new Date()),
      },
      ...current,
    ])
  }

  return { reviews, addReview, customCount: customReviews.length }
}

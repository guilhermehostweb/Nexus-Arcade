import { useEffect, useState } from 'react'

/** State que espelha uma chave do localStorage, com fallback se o dado estiver inválido. */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored === null ? initialValue : JSON.parse(stored)
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Armazenamento pode estar indisponível (modo privado, cota cheia).
    }
  }, [key, value])

  return [value, setValue]
}

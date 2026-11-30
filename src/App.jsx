import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './hooks/useTheme'
import { GamesProvider } from './hooks/useGames'
import { FavoritesProvider } from './hooks/useFavorites'
import { CompareProvider } from './hooks/useCompare'
import Layout from './components/Layout'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import GameDetail from './pages/GameDetail'
import Wishlist from './pages/Wishlist'
import Compare from './pages/Compare'
import Quiz from './pages/Quiz'
import About from './pages/About'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <GamesProvider>
          <FavoritesProvider>
            <CompareProvider>
              <Routes>
                <Route element={<Layout />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/catalogo" element={<Catalog />} />
                  <Route path="/jogo/:slug" element={<GameDetail />} />
                  <Route path="/desejos" element={<Wishlist />} />
                  <Route path="/comparar" element={<Compare />} />
                  <Route path="/quiz" element={<Quiz />} />
                  <Route path="/sobre" element={<About />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </CompareProvider>
          </FavoritesProvider>
        </GamesProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}

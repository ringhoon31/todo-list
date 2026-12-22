import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { MovieProvider } from './context/movie/MovieContext'

createRoot(document.getElementById('root')!).render(
  <MovieProvider>
    <App />
  </MovieProvider>
)

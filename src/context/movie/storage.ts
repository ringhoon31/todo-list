import type { Movie } from '../../type'

const LS_KEY = 'movie-context-v1'

export const loadMovies = (): Movie[] | null => {
  try {
    const saved = JSON.parse(localStorage.getItem(LS_KEY) || 'null')
    return Array.isArray(saved) ? saved : null
  } catch {
    return null
  }
}

export const saveMovies = (movies: Movie[]): void => {
  localStorage.setItem(LS_KEY, JSON.stringify(movies))
}

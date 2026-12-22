import { createContext, useContext, useEffect, useReducer, useRef, type ReactNode } from 'react'
import type { Movie } from '../../type'
import { ACTIONS } from './actions'
import { mockData } from './mockData'
import { movieReducer } from './reducer'
import { loadMovies, saveMovies } from './storage'
import { createMovieActions, type MovieActions } from './useMovieActions'

type MovieStore = { movies: Movie[] } & MovieActions
const MovieContext = createContext<MovieStore | null>(null)

export const MovieProvider = ({ children }: { children: ReactNode }) => {
  const [movies, dispatch] = useReducer(movieReducer, loadMovies() ?? mockData)
  const idRef = useRef(movies.reduce((max, movie) => Math.max(max, movie.id), -1) + 1)

  useEffect(() => {
    saveMovies(movies)
  }, [movies])

  const actions = createMovieActions(dispatch, idRef)

  return (
    <MovieContext.Provider value={{ movies, ...actions }}>
      {children}
    </MovieContext.Provider>
  )
}

export const useMovieStore = () => {
  const value = useContext(MovieContext)
  if (!value) throw new Error('useMovieStore must be used within MovieProvider')
  return value
}

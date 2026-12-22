import type { Movie } from '../../type'
import { ACTIONS, type MovieAction } from './actions'

export const movieReducer = (state: Movie[], action: MovieAction): Movie[] => {
  switch (action.type) {
    case ACTIONS.INIT:
      return action.movies ?? []
    case ACTIONS.CREATE:
      return [action.movie, ...state]
    case ACTIONS.TOGGLE:
      return state.map((movie) =>
        movie.id === action.id ? { ...movie, isDone: !movie.isDone } : movie
      )
    case ACTIONS.UPDATE:
      return state.map((movie) =>
        movie.id === action.targetId ? { ...movie, ...action.updates } : movie
      )
    case ACTIONS.DELETE:
      return state.filter((movie) => movie.id !== action.id)
    default:
      return state
  }
}

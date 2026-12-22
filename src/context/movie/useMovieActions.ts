import type { Dispatch, RefObject } from 'react'
import type { MovieUpdate } from '../../type'
import { ACTIONS, type MovieAction } from './actions'

export type MovieActions = {
  createMovie: (content: string) => void;
  toggleMovie: (id: number) => void;
  updateMovie: (targetId: number, updates: MovieUpdate) => void;
  deleteMovie: (id: number) => void;
}

export const createMovieActions = (
  dispatch: Dispatch<MovieAction>,
  idRef: RefObject<number>
): MovieActions => {
  return {
    createMovie: (content) => {
      const text = (content ?? '').trim()
      if (!text) return

      const movie = {
        id: idRef.current++,
        isDone: false,
        content: text,
        date: new Date().getTime(),
      }
      dispatch({ type: ACTIONS.CREATE, movie })
    },
    toggleMovie: (id) => dispatch({ type: ACTIONS.TOGGLE, id }),
    updateMovie: (targetId, updates) => {
      dispatch({ type: ACTIONS.UPDATE, targetId, updates })
    },
    deleteMovie: (id) => dispatch({ type: ACTIONS.DELETE, id }),
  }
}

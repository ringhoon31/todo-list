import type { Movie, MovieUpdate } from '../../type'

export const ACTIONS = {
  INIT: 'INIT',
  CREATE: 'CREATE',
  TOGGLE: 'TOGGLE',
  UPDATE: 'UPDATE',
  DELETE: 'DELETE',
} as const

export type MovieAction =
  | { type: 'INIT'; movies: Movie[] }
  | { type: 'CREATE'; movie: Movie }
  | { type: 'TOGGLE'; id: number }
  | { type: 'UPDATE'; targetId: number; updates: MovieUpdate }
  | { type: 'DELETE'; id: number }

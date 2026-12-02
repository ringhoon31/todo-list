import React, { createContext, useContext, useEffect, useReducer, useRef } from 'react'
import { ACTIONS } from './actions'
import { mockData } from './mockData'
import { movieReducer } from './reducer'
import { loadMovies, saveMovies } from './storage'
import { createMovieActions } from './useMovieActions'
const MovieContext = createContext()

export const MovieProvider = ({ children }) => {
    const [movies, dispatch]=useReducer(movieReducer,[])
    const idRef = useRef(3)

    useEffect(()=>{
        const saved = loadMovies()
        const initial = saved?? mockData

        dispatch({
            type:ACTIONS.INIT,
            movies:initial
        })

        const maxId= initial.reduce((max,t)=>Math.max(max, t.id),-1);
        idRef.current= maxId+1
    },[])

    useEffect(()=>{
        saveMovies(movies)
    },[movies])

    const actions = createMovieActions(dispatch,idRef)
    return (
        <MovieContext.Provider value={{movies, ...actions}}>
            {children}
        </MovieContext.Provider>
    )
}


export const useMovieStore=()=>{
    const v = useContext(MovieContext)
    if(!v) throw new Error('useMovieStore must be used within MovieProvider')

    return v
}

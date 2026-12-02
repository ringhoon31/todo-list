import { ACTIONS } from './actions'

export const createMovieActions = (dispatch, idRef) => {
    return {
        createMovie: (content) => {
            const text = (content ?? "").trim()

            if (!text) return;
            const movie = {
                id: idRef.current++,
                isDone: false,
                content: text,
                date: new Date().getTime()

            }
            dispatch({type:ACTIONS.CREATE,movie})
        },
        toggleMovie:(id)=>dispatch({type:ACTIONS.TOGGLE,id}),
        updateMovie:(targetId,updates)=>{
            dispatch({
                type:ACTIONS.UPDATE,
                targetId,
                updates
            })
        },
        deleteMovie:(id)=>dispatch({type:ACTIONS.DELETE,id})
    }

}
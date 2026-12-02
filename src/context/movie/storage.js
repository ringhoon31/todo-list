const LS_KEY = "movie-context-v1"


export const loadMovies = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(LS_KEY) || "null")
        return Array.isArray(saved)? saved:null
    } catch {
        return null
    }
}


export const saveMovies=(movies)=>{
    localStorage.setItem(LS_KEY,JSON.stringify(movies))
}
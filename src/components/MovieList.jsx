import React, { useState ,useMemo} from 'react'
import MovieItem from './MovieItem'
import './MovieList.css'
import { useMovieStore } from '../context/movie/movieContext'

const MovieList = () => {
    const {movies}=useMovieStore()
    const [search, setSearch] = useState('')


    const filteredMovies = useMemo(() => {
        if (search == '') {
            return movies;
        }
        const q =search.toLowerCase()

        return movies.filter((movie) =>
            movie.content
                .toLowerCase()
                .includes(q)
        )
    },[movies, search])
    return (
        <div className='MovieList'>
            <h4>Movie List </h4>
            <input type="text"
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
                placeholder='검색어를 입력하세요' />
            <div className="movies-wrapper">
                {filteredMovies.map((movie) => (
                    <MovieItem key={movie.id} {...movie}  />
                ))}
            </div>
        </div>
    )
}

export default MovieList
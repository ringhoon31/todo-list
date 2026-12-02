import React, { useState, useMemo } from 'react'
import MovieItem from './MovieItem'
import './MovieList.css'
import { useMovieStore } from '../context/movie/MovieContext'

const MovieList = () => {
    const { movies } = useMovieStore()
    const [search, setSearch] = useState('')

    const filteredMovies = useMemo(() => {
        if (search == '') {
            return movies;
        }

        const q = search.toLowerCase()

        return movies.filter((movie) =>
            movie.content
                .toLowerCase()
                .includes(q)
        )
    }, [movies, search])

    return (
        <div className='MovieList'>
            <h2>🎬보고싶은 영화 목록🎬</h2>
            <h4>🎞️영화를 봤으면 체크하면 돼요🎞️</h4>
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder='찾을 영화를 검색해보세요'
            />
            <div className="Movies-wrapper">
                {filteredMovies.map((movie) => (
                    <MovieItem key={movie.id} {...movie} />
                ))}
            </div>
        </div>
    )
}

export default MovieList
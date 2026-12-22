import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import './MovieEditor.css'
import { useMovieStore } from '../context/movie/MovieContext'

const MovieEditor = () => {
  const { createMovie } = useMovieStore()
  const [content, setContent] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const onSubmit = () => {
    createMovie(content)
    setContent('')
    inputRef.current?.focus()
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSubmit()
    }
  }

  return (
    <div className="Editor">
      <input
        type="text"
        ref={inputRef}
        value={content}
        onKeyDown={onKeyDown}
        onChange={(e) => setContent(e.target.value)}
        placeholder="보고싶은 영화를 입력해 보세요."
      />
      <button onClick={onSubmit}>추가</button>
    </div>
  )
}

export default MovieEditor

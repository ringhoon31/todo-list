import { useState } from 'react'
import './MovieItem.css'
import type { Movie } from '../type'
import { useMovieStore } from '../context/movie/MovieContext'

const toInputDate = (time: number): string => {
  const d = new Date(time)
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')

  return `${d.getFullYear()}-${mm}-${dd}`
}

type MovieItemProps = Movie

const MovieItem = ({ id, isDone, content, date }: MovieItemProps) => {
  const { updateMovie, deleteMovie, toggleMovie } = useMovieStore()
  const [isEdit, setIsEdit] = useState(false)
  const [editContent, setEditContent] = useState(content)
  const [editDate, setEditDate] = useState(toInputDate(date))

  const onChangeCheck = () => toggleMovie(id)

  const onClickUpdate = () => {
    if (isEdit) {
      if (!editContent.trim()) return

      updateMovie(id, {
        content: editContent,
        date: new Date(editDate).getTime(),
      })
    }
    setIsEdit(!isEdit)
  }

  const onClickDeleteButton = () => {
    deleteMovie(id)
  }

  return (
    <div className={`MovieItem ${isDone ? ' isDone' : ''}`}>
      <input type="checkbox" checked={isDone} onChange={onChangeCheck} />

      {isEdit ? (
        <>
          <input
            type="text"
            className="content"
            onChange={(e) => setEditContent(e.target.value)}
            value={editContent}
          />
          <input
            type="date"
            className="date"
            value={editDate}
            onChange={(e) => setEditDate(e.target.value)}
          />
        </>
      ) : (
        <>
          <div className="content">{content}</div>
          <div className="date">{new Date(date).toLocaleDateString()}</div>
        </>
      )}

      <div className="btn-wrap">
        <button className="updateBtn" onClick={onClickUpdate}>
          {isEdit ? '저장' : '수정'}
        </button>
        <button className="deleteBtn" onClick={onClickDeleteButton}>삭제</button>
      </div>
    </div>
  )
}

export default MovieItem

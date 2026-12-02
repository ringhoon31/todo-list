import React, { useEffect, useRef, useState } from 'react'
import './MovieEditor.css'
import { useMovieStore } from '../context/movie/MovieContext'
const MovieEditor = () => {

  const {createMovie}=useMovieStore()
  const [content, setContent]=useState('')
  const inputRef = useRef(null)

  useEffect(()=>{
    inputRef.current?.focus()
  },[])

  const onSubmit=()=>{
  
    createMovie(content)
    setContent('')
    inputRef.current?.focus()

  }

  const onKeyDown=(e)=>{
    if(e.keyCode==13){
      onSubmit()
    }

  }


  return (
    <div className='Editor'>
        <input 
        type="text" 
        ref={inputRef}
        value={content}
        onKeyDown={onKeyDown}
        onChange={(e)=>setContent(e.target.value)}
        placeholder='새로운 Movie...'/>
        <button onClick={onSubmit}>추가</button>
    </div>
  )
}

export default MovieEditor
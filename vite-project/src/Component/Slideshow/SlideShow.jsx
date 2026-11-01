import React from 'react'
import styles from './SlideShow.module.css'
import MovieCard from '../MovieCard/MovieCard'

function Slideshow(title,movies) {
  return (
    <>
    <h2>title</h2>
    <div>
        <MovieCard/>
    </div>
    </>
  )
}

export default Slideshow
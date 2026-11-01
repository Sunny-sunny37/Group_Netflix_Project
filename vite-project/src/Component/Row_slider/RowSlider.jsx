import React from 'react'
import styles from "./RowSlider.module";
import MovieCard from "../MovieCaed/MovieCard";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

const RowSlider = () => {
  return (
    <div>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.Row}>
        <Swiper
          modules={[Navigation]}
          spaceBetween={10}
          slidesPerView={5.8}
          navigation
        >
          {movies?.map((movie) => (
            <SwiperSlide key={movie.id}>
              <MovieCard movie={movie} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default RowSlider
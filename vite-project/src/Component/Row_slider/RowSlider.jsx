import MovieCard from "../MovieCard/MovieCard";
import styles from "./RowSlider.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
function RowSlider({ title, Movies }) {
  return (
    <div className={styles.title}>
      <h2>{title}</h2>
      <div className={styles.Row}>
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={25}
          slidesPerView={5.8}
        >
          {Movies?.map((movie) => (
            <SwiperSlide key={movie.id}>
              <MovieCard Movie={movie} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
export default RowSlider;

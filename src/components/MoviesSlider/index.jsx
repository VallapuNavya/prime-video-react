import Slider from 'react-slick'
import MovieItem from '../MovieItem'
import './index.css'

const MoviesSlider = props => {
  const {moviesList, categoryName, onClickMovie} = props

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
  }

  return (
    <div className="category-container">
      <h1 className="category-heading">{categoryName}</h1>

      <Slider {...settings}>
        {moviesList.map(eachMovie => (
          <MovieItem
            key={eachMovie.id}
            movieDetails={eachMovie}
            onClickMovie={onClickMovie}
          />
        ))}
      </Slider>
    </div>
  )
}

export default MoviesSlider

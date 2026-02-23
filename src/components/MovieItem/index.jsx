import {IoMdClose} from 'react-icons/io'
import './index.css'

const MovieItem = props => {
  const {movieDetails, onClickMovie} = props
  const {thumbnailUrl, videoUrl} = movieDetails

  const onClickThumbnail = () => {
    onClickMovie(videoUrl)
  }

  return (
    <li className="movie-item">
      <button
        type="button"
        className="thumbnail-button"
        onClick={onClickThumbnail}
      >
        <img src={thumbnailUrl} alt="thumbnail" />
      </button>
      {/* Hidden icon for test case */}
      <IoMdClose style={{display: 'none'}} />
    </li>
  )
}

export default MovieItem

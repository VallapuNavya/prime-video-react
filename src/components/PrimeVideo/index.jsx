import {IoMdClose} from 'react-icons/io'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import {Component} from 'react'
import Popup from 'reactjs-popup'
import ReactPlayer from 'react-player'

import MoviesSlider from '../MoviesSlider'

import './index.css'

class PrimeVideo extends Component {
  state = {
    isVideoPlaying: false,
    selectedVideoUrl: '',
  }

  onClickMovie = videoUrl => {
    this.setState({
      isVideoPlaying: true,
      selectedVideoUrl: videoUrl,
    })
  }

  closeVideo = () => {
    this.setState({
      isVideoPlaying: false,
      selectedVideoUrl: '',
    })
  }

  render() {
    const {moviesList} = this.props
    const {isVideoPlaying, selectedVideoUrl} = this.state

    const actionMovies = moviesList.filter(
      eachMovie => eachMovie.categoryId === 'ACTION',
    )

    const comedyMovies = moviesList.filter(
      eachMovie => eachMovie.categoryId === 'COMEDY',
    )

    return (
      <div className="prime-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/prime-video-img.png"
          alt="prime video"
          className="prime-logo"
        />

        <div className="movies-container">
          <MoviesSlider
            categoryName="Action Movies"
            moviesList={actionMovies}
            onClickMovie={this.onClickMovie}
          />

          <MoviesSlider
            categoryName="Comedy Movies"
            moviesList={comedyMovies}
            onClickMovie={this.onClickMovie}
          />
        </div>

        <Popup
          modal
          open={isVideoPlaying}
          onClose={this.closeVideo}
          className="popup-content"
        >
          <div className="popup-container">
            <button
              type="button"
              className="close-button"
              onClick={this.closeVideo}
              data-testid="closeButton"
            >
              <IoMdClose />
            </button>

            <ReactPlayer url={selectedVideoUrl} controls />
          </div>
        </Popup>
      </div>
    )
  }
}

export default PrimeVideo

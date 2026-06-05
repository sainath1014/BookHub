import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import Cookies from 'js-cookie'
import {BsFillStarFill} from 'react-icons/bs'

import HeaderComponent from '../HeaderComponent'
import Footer from '../Footer'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

const BookItemDetails = () => {
  const {id} = useParams()

  const [bookDetails, setBookDetails] = useState({})
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  useEffect(() => {
    getBookDetails()
  }, [])

  const getBookDetails = async () => {
    setApiStatus(apiStatusConstants.loading)

    const jwtToken = Cookies.get('jwt_token')

    const url = `https://apis.ccbp.in/book-hub/books/${id}`

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)

    if (response.ok) {
      const data = await response.json()

      const updatedData = {
        id: data.book_details.id,
        title: data.book_details.title,
        authorName: data.book_details.author_name,
        coverPic: data.book_details.cover_pic,
        rating: data.book_details.rating,
        readStatus: data.book_details.read_status,
        aboutBook: data.book_details.about_book,
        aboutAuthor: data.book_details.about_author,
      }

      setBookDetails(updatedData)
      setApiStatus(apiStatusConstants.success)
    } else {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  const renderLoader = () => (
    <div data-testid="loader" className="loader-container">
      Loading...
    </div>
  )

  const renderFailureView = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
        alt="failure view"
        className="failure-img"
      />

      <h1>Something went wrong</h1>

      <button type="button" onClick={getBookDetails}>
        Try Again
      </button>
    </div>
  )

  const renderSuccessView = () => (
    <div className="details-card">
      <div className="top-section">
        <img
          src={bookDetails.coverPic}
          alt={bookDetails.title}
          className="book-cover"
        />

        <div className="book-info">
          <h1>{bookDetails.title}</h1>

          <p>{bookDetails.authorName}</p>

          <p>
            Avg Rating
            <BsFillStarFill className="star-icon" />
            {bookDetails.rating}
          </p>

          <p>
            Status:
            <span className="status">
              {bookDetails.readStatus}
            </span>
          </p>
        </div>
      </div>

      <hr />

      <div className="description-section">
        <h1>About Author</h1>
        <p>{bookDetails.aboutAuthor}</p>

        <h1>About Book</h1>
        <p>{bookDetails.aboutBook}</p>
      </div>
    </div>
  )

  const renderView = () => {
    switch (apiStatus) {
      case apiStatusConstants.loading:
        return renderLoader()

      case apiStatusConstants.failure:
        return renderFailureView()

      case apiStatusConstants.success:
        return renderSuccessView()

      default:
        return null
    }
  }

  return (
    <>
      <HeaderComponent />

      <div className="book-details-container">
        {renderView()}
      </div>

      <Footer />
    </>
  )
}

export default BookItemDetails
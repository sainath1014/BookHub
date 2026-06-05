import {useEffect, useState} from 'react'
import Cookies from 'js-cookie'
import {useNavigate} from 'react-router-dom'

import HeaderComponent from '../HeaderComponent'
import Footer from '../Footer'

import './index.css'

const HomeRoute = () => {
const [booksList, setBooksList] = useState([])
const navigate = useNavigate()

useEffect(() => {
getTopRatedBooks()
}, [])

const getTopRatedBooks = async () => {
const jwtToken = Cookies.get('jwt_token')

const options = {
  method: 'GET',
  headers: {
    Authorization: `Bearer ${jwtToken}`,
  },
}

const response = await fetch(
  'https://apis.ccbp.in/book-hub/top-rated-books',
  options,
)

if (response.ok) {
  const data = await response.json()

  const updatedData = data.books.map(eachBook => ({
    id: eachBook.id,
    title: eachBook.title,
    authorName: eachBook.author_name,
    coverPic: eachBook.cover_pic,
  }))

  setBooksList(updatedData)
}


}

return (
<> <HeaderComponent />


  <div className="home-container">
    <h1 className="home-heading">
      Find Your Next Favorite Books?
    </h1>

    <p className="home-description">
      You are in the right place. Tell us what titles or genres
      you have enjoyed in the past, and we will give you
      surprisingly insightful recommendations.
    </p>

    <div className="top-rated-container">
      <div className="top-rated-header">
        <h1 className="top-rated-heading">
          Top Rated Books
        </h1>

        <button
          type="button"
          className="find-books-btn"
          onClick={() => navigate('/shelf')}
        >
          Find Books
        </button>
      </div>

      <div className="books-grid">
        {booksList.slice(0, 3).map(book => (
          <div
            key={book.id}
            className="book-card"
            onClick={() => navigate(`/books/${book.id}`)}
          >
            <img
              src={book.coverPic}
              alt={book.title}
              className="book-image"
            />

            <h1 className="book-title">
              {book.title}
            </h1>

            <p className="book-author">
              {book.authorName}
            </p>
          </div>
        ))}
      </div>
    </div>

    <Footer />
  </div>
</>


)
}

export default HomeRoute

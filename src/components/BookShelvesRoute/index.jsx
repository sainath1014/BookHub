import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import {BsSearch, BsFillStarFill} from 'react-icons/bs'
import {Link} from 'react-router-dom'

import HeaderComponent from '../HeaderComponent'
import Footer from '../Footer'

import './index.css'

const bookshelvesList = [
  {id: '1', value: 'ALL', label: 'All'},
  {id: '2', value: 'READ', label: 'Read'},
  {id: '3', value: 'CURRENTLY_READING', label: 'Currently Reading'},
  {id: '4', value: 'WANT_TO_READ', label: 'Want to Read'},
]

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

const BookShelvesRoute = () => {
  const [books, setBooks] = useState([])
  const [activeShelf, setActiveShelf] = useState(bookshelvesList[0])
  const [searchInput, setSearchInput] = useState('')
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  useEffect(() => {
    getBooks()
  }, [activeShelf])

  const getBooks = async () => {
    setApiStatus(apiStatusConstants.loading)

    const jwtToken = Cookies.get('jwt_token')

    const apiUrl = `https://apis.ccbp.in/book-hub/books?shelf=${activeShelf.value}&search=${searchInput}`

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(apiUrl, options)

    if (response.ok) {
      const data = await response.json()

      const updatedData = data.books.map(each => ({
        id: each.id,
        title: each.title,
        authorName: each.author_name,
        coverPic: each.cover_pic,
        rating: each.rating,
        readStatus: each.read_status,
      }))

      setBooks(updatedData)
      setApiStatus(apiStatusConstants.success)
    } else {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  const onSearch = () => {
    getBooks()
  }

  const renderBooks = () => (
    <>
      {books.length === 0 ? (
        <div className="no-books-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-books-img.png"
            alt="no books"
            className="no-books-img"
          />
          <h1>No Books Found</h1>
          <p>Try different search keywords</p>
        </div>
      ) : (
        <ul className="books-list">
          {books.map(book => (
            <Link
              to={`/books/${book.id}`}
              className="book-link"
              key={book.id}
            >
              <li className="book-card">
                <img
                  src={book.coverPic}
                  alt={book.title}
                  className="book-image"
                />

                <div className="book-details">
                  <h1>{book.title}</h1>
                  <p>{book.authorName}</p>

                  <p>
                    Avg Rating
                    <BsFillStarFill className="star-icon" />
                    {book.rating}
                  </p>

                  <p>
                    Status:
                    <span className="status">
                      {book.readStatus}
                    </span>
                  </p>
                </div>
              </li>
            </Link>
          ))}
        </ul>
      )}
    </>
  )

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.loading:
        return (
          <div data-testid="loader" className="loader-container">
            Loading...
          </div>
        )

      case apiStatusConstants.failure:
        return (
          <div className="failure-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
              alt="failure view"
              className="failure-img"
            />

            <button type="button" onClick={getBooks}>
              Try Again
            </button>
          </div>
        )

      case apiStatusConstants.success:
        return renderBooks()

      default:
        return null
    }
  }

  return (
    <>
      <HeaderComponent />

      <div className="bookshelves-container">
        <div className="sidebar">
          <h1>Bookshelves</h1>

          <ul>
            {bookshelvesList.map(each => (
              <li key={each.id}>
                <button
                  type="button"
                  className={
                    activeShelf.id === each.id
                      ? 'active-btn'
                      : 'shelf-btn'
                  }
                  onClick={() => setActiveShelf(each)}
                >
                  {each.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="books-section">
          <div className="top-section">
            <h1>{activeShelf.label} Books</h1>

            <div className="search-container">
              <input
                type="search"
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
                placeholder="Search"
              />

              <button
                type="button"
                data-testid="searchButton"
                onClick={onSearch}
              >
                <BsSearch />
              </button>
            </div>
          </div>

          {renderContent()}
        </div>
      </div>

      <Footer />
    </>
  )
}

export default BookShelvesRoute
import './index.css'

const NoBooksComponent = () => (
  <div className="no-books-container">
    <img
      src="https://assets.ccbp.in/frontend/react-js/no-books-img.png"
      alt="no books"
      className="no-books-image"
    />

    <h1 className="no-books-heading">
      No Books Found
    </h1>

    <p className="no-books-description">
      Try different key words or remove search filter
    </p>
  </div>
)

export default NoBooksComponent
import {Link} from 'react-router-dom'

import './index.css'

const TopRatedBookItem = props => {
  const {bookDetails} = props

  const {
    id,
    title,
    authorName,
    coverPic,
  } = bookDetails

  return (
    <Link to={`/books/${id}`} className="top-rated-link">
      <div className="top-rated-card">
        <img
          src={coverPic}
          alt={title}
          className="top-rated-image"
        />

        <h1 className="top-rated-title">{title}</h1>

        <p className="top-rated-author">
          {authorName}
        </p>
      </div>
    </Link>
  )
}

export default TopRatedBookItem
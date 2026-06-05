import {Link} from 'react-router-dom'

import HeaderComponent from '../HeaderComponent'

import './index.css'

const PageNotFoundComponent = () => (
  <>
    <HeaderComponent />

    <div className="not-found-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/not-found-img.png"
        alt="not found"
        className="not-found-image"
      />

      <h1 className="not-found-heading">
        Page Not Found
      </h1>

      <p className="not-found-description">
        We are sorry, the page you requested could not be found.
      </p>

      <Link to="/">
        <button type="button" className="back-home-btn">
          Back to Home
        </button>
      </Link>
    </div>
  </>
)

export default PageNotFoundComponent
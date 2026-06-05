import {Link, useNavigate, useLocation} from 'react-router-dom'
import Cookies from 'js-cookie'

import './index.css'

const HeaderComponent = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', {replace: true})
  }

  const isHomeActive = location.pathname === '/'
  const isShelfActive = location.pathname === '/shelf'

  return (
    <nav className="header-container">
      <div className="header-content">
        <Link to="/" className="logo-link">
          <img
            src="https://assets.ccbp.in/frontend/react-js/book-hub-logo-img.png"
            alt="website logo"
            className="website-logo"
          />
        </Link>

        <ul className="nav-menu">
          <li>
            <Link
              to="/"
              className={`nav-link ${
                isHomeActive ? 'active-link' : ''
              }`}
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/shelf"
              className={`nav-link ${
                isShelfActive ? 'active-link' : ''
              }`}
            >
              Bookshelves
            </Link>
          </li>

          <li>
            <button
              type="button"
              className="logout-btn"
              onClick={onClickLogout}
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default HeaderComponent
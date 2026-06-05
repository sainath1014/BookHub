import {useState} from 'react'
import {Navigate, useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'

import './index.css'

const LoginPage = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [showError, setShowError] = useState(false)

  const navigate = useNavigate()

  const submitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    navigate('/', {replace: true})
  }

  const submitFailure = error => {
    setShowError(true)
    setErrorMsg(error)
  }

  const submitForm = async event => {
    event.preventDefault()

    const userDetails = {
      username,
      password,
    }

    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch('https://apis.ccbp.in/login', options)
    const data = await response.json()

    if (response.ok) {
      submitSuccess(data.jwt_token)
    } else {
      submitFailure(data.error_msg)
    }
  }

  const token = Cookies.get('jwt_token')

  if (token !== undefined) {
    return <Navigate to="/" />
  }

  return (
    <div className="login-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-login-img.png"
        alt="website login"
        className="login-image"
      />

      <form className="login-form" onSubmit={submitForm}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/book-hub-logo-img.png"
          alt="login website logo"
          className="login-logo"
        />

        <label htmlFor="username" className="label">
          Username*
        </label>

        <input
          id="username"
          type="text"
          className="input"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <label htmlFor="password" className="label">
          Password*
        </label>

        <input
          id="password"
          type="password"
          className="input"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        {showError && <p className="error-msg">{errorMsg}</p>}

        <button type="submit" className="login-btn">
          Login
        </button>
      </form>
    </div>
  )
}

export default LoginPage
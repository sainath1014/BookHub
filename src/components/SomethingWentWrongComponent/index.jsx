import './index.css'

const SomethingWentWrongComponent = props => {
  const {onClickTryAgain} = props

  return (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
        alt="failure view"
        className="failure-image"
      />

      <h1 className="failure-heading">
        Something went wrong, Please try again.
      </h1>

      <p className="failure-description">
        We are having some trouble completing your request.
        Please try again.
      </p>

      <button
        type="button"
        className="try-again-btn"
        onClick={onClickTryAgain}
      >
        Try Again
      </button>
    </div>
  )
}

export default SomethingWentWrongComponent
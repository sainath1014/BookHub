import {
  FaGoogle,
  FaTwitter,
  FaInstagram,
  FaYoutube,
} from 'react-icons/fa'

import './index.css'

const Footer = () => (
  <footer className="footer-container">
    <div className="social-icons-container">
      <button type="button" className="icon-btn">
        <FaGoogle className="social-icon" />
      </button>

      <button type="button" className="icon-btn">
        <FaTwitter className="social-icon" />
      </button>

      <button type="button" className="icon-btn">
        <FaInstagram className="social-icon" />
      </button>

      <button type="button" className="icon-btn">
        <FaYoutube className="social-icon" />
      </button>
    </div>

    <p className="contact-text">Contact Us</p>
  </footer>
)

export default Footer
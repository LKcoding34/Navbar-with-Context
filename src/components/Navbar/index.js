import {Link} from 'react-router-dom'
import ThemeContext from '../../context/ThemeContext'
import './index.css'

const Navbar = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme, toggleTheme} = value

      const onToggleTheme = () => {
        toggleTheme()
      }

      return (
        <div className={`nav-bar ${isDarkTheme ? 'dark' : 'light-theme'}`}>
          <img
            src={
              isDarkTheme
                ? 'https://assets.ccbp.in/frontend/react-js/website-logo-dark-theme-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/website-logo-light-theme-img.png'
            }
            alt="website logo"
            className="logo"
          />
          <ul className="nav-items">
            <Link
              to="/"
              className={` nav-link ${
                isDarkTheme ? 'dark-theme-link' : 'light-theme-link'
              }`}
            >
              <li>Home</li>
            </Link>
            <Link
              to="/about"
              className={` nav-link ${
                isDarkTheme ? 'dark-theme-link' : 'light-theme-link'
              }`}
            >
              <li>About</li>
            </Link>
          </ul>
          <button
            type="button"
            data-testid="theme"
            onClick={onToggleTheme}
            className="theme-button"
          >
            <img
              src={
                isDarkTheme
                  ? 'https://assets.ccbp.in/frontend/react-js/light-theme-img.png'
                  : 'https://assets.ccbp.in/frontend/react-js/dark-theme-img.png'
              }
              alt="theme"
              className="theme-image"
            />
          </button>
        </div>
      )
    }}
  </ThemeContext.Consumer>
)

export default Navbar

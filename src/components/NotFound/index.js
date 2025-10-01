import Navbar from '../Navbar'

import ThemeContext from '../../context/ThemeContext'

import './index.css'

const NotFound = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value
      return (
        <>
          <Navbar />
          <div
            className={`not-found-container 
            ${isDarkTheme ? 'dark-theme' : 'light-theme'}
          `}
          >
            <img
              src="https://assets.ccbp.in/frontend/react-js/not-found-img.png"
              alt="not found"
              className="not-found-image"
            />
            <h1
              className={`not-found-heading ${
                isDarkTheme ? 'dark-theme-heading' : 'light-theme-heading'
              }`}
            >
              Lost Your Way?
            </h1>
            <p
              className={`text ${
                isDarkTheme ? 'dark-theme-text' : 'light-theme-text'
              }`}
            >
              We cannot seem to find the page you are looking for.
            </p>
          </div>
        </>
      )
    }}
  </ThemeContext.Consumer>
)

export default NotFound

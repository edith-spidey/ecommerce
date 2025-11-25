import React from 'react'

const Navbar = ({ user, onLogout, showLogin, setShowLogin }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <h1>🛒 FreshGroceries</h1>
        </div>
        
        <div className="auth-section">
          {user ? (
            <div className="user-info">
              <span className="welcome-text">Hello, {user.name}</span>
              <button onClick={onLogout} className="logout-btn">
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <button 
                onClick={() => setShowLogin(true)} 
                className={`auth-btn ${showLogin ? 'active' : ''}`}
              >
                Login
              </button>
              <button 
                onClick={() => setShowLogin(false)} 
                className={`auth-btn ${!showLogin ? 'active' : ''}`}
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar
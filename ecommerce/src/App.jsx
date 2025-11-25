import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Login from './components/Login'
import Signup from './components/Signup'
import Navbar from './components/Navbar'
import ProductCard from './components/ProductCard'
import './App.css'

// Configure axios to send cookies
axios.defaults.withCredentials = true
const API_BASE = 'http://localhost:5000/api'

function App() {
  const [user, setUser] = useState(null)
  const [products, setProducts] = useState([])
  const [showLogin, setShowLogin] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    checkAuth()
    fetchProducts()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await axios.get(`${API_BASE}/auth/me`)
      setUser(response.data.user)
      setError('')
    } catch (error) {
      setUser(null)
    }
  }

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API_BASE}/products`)
      setProducts(response.data)
    } catch (error) {
      console.error('Error fetching products:', error)
      setError('Failed to load products')
    }
  }

  const handleLogin = async (credentials) => {
    setLoading(true)
    setError('')

    try {
      const response = await axios.post(`${API_BASE}/auth/login`, credentials)
      setUser(response.data.user)
      setError('')
    } catch (error) {
      setError(error.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const handleSignup = async (userData) => {
    setLoading(true)
    setError('')

    try {
      const response = await axios.post(`${API_BASE}/auth/signup`, userData)
      setUser(response.data.user)
      setError('')
    } catch (error) {
      setError(error.response?.data?.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await axios.post(`${API_BASE}/auth/logout`)
      setUser(null)
      setError('')
    } catch (error) {
      console.error('Logout error:', error)
      setError('Logout failed')
    }
  }

  return (
    <div className="app">
      <Navbar 
        user={user} 
        onLogout={handleLogout}
        showLogin={showLogin}
        setShowLogin={setShowLogin}
      />

      <main className="main">
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {!user ? (
          <div className="auth-container">
            {showLogin ? (
              <Login 
                onLogin={handleLogin} 
                loading={loading}
                switchToSignup={() => setShowLogin(false)}
              />
            ) : (
              <Signup 
                onSignup={handleSignup} 
                loading={loading}
                switchToLogin={() => setShowLogin(true)}
              />
            )}
          </div>
        ) : (
          <div className="products-section">
            <div className="welcome-banner">
              <h2>Welcome back, {user.name}! 👋</h2>
              <p>Fresh groceries delivered to your doorstep</p>
            </div>
            
            <div className="products-header">
              <h3>Our Fresh Products</h3>
              <p>{products.length} products available</p>
            </div>

            <div className="products-grid">
              {products.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {products.length === 0 && (
              <div className="no-products">
                <p>No products available. Make sure the backend is running and seeded.</p>
                <button 
                  onClick={fetchProducts}
                  className="retry-btn"
                >
                  Retry Loading Products
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

export default App
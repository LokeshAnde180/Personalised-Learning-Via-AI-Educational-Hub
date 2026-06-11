import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { login } from '../services/api'
import './Auth.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { setAuth } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = await login(email, password)
      setAuth(data.token, { email: data.email, fullName: data.fullName, role: data.role, userId: data.userId })
      if (data.role === 'ADMIN') navigate('/admin')
      else if (data.role === 'INSTRUCTOR') navigate('/instructor')
      else navigate('/student')
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      {/* Left Side - Hero */}
      <div className="auth-hero">
        <div className="auth-hero-content">
          <div className="auth-logo">
            
            <h1>Welcome to EduMorph AI</h1>
          </div>
          <h2>Transform Your Learning Journey</h2>
          <p>Join thousands of students mastering new skills with AI-powered personalized education</p>

          <div className="trust-indicators">
            <div className="trust-item">
              <div className="trust-number">10,000+</div>
              <div className="trust-label">Active Students</div>
            </div>
            <div className="trust-item">
              <div className="trust-number">500+</div>
              <div className="trust-label">Expert Courses</div>
            </div>
            <div className="trust-item">
              <div className="trust-number">4.8★</div>
              <div className="trust-label">Average Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="auth-form-container">
        <div className="auth-form-wrapper">
          <div className="auth-form-header">
            <h3>Welcome Back</h3>
            <p>Sign in to continue your learning</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {error && (
              <div className="alert alert-error">
                <span className="alert-icon">⚠️</span>
                {error}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                <span className="input-icon">📧</span>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="form-input"
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary btn-block">
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="auth-divider">
            <span>or</span>
          </div>

          <div className="auth-footer">
            <p>
              Don't have an account?{' '}
              <Link to="/register" className="auth-link">Create Account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

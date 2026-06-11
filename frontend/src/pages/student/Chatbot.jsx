import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { postChat } from '../../services/api'
import './StudentModern.css'
import './Chatbot.css'

export default function StudentChatbot() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hi! I'm your AI tutor. Ask me about concepts, recommendations, or what to learn next. 🤖" }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = async () => {
    const text = input.trim()
    if (!text || loading) return
    setInput('')
    setMessages((m) => [...m, { role: 'user', text }])
    setLoading(true)
    try {
      const { reply } = await postChat(text)
      setMessages((m) => [...m, { role: 'bot', text: reply }])
    } catch {
      setMessages((m) => [...m, { role: 'bot', text: 'Sorry, something went wrong. Please try again.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="student-modern-layout">
      {/* Top Navigation */}
      <header className="student-modern-header">
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">📚</span>
            <span className="logo-text">EduMorph AI</span>
          </div>
        </div>

        <div className="header-center">
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search for courses..." />
          </div>
        </div>

        <div className="header-right">
          <div className="user-menu">
            <div className="user-avatar">{user?.fullName?.charAt(0) || 'U'}</div>
            <div className="user-info">
              <div className="user-name">{user?.fullName || user?.email}</div>
              <div className="user-role">Student</div>
            </div>
            <button onClick={() => { logout(); navigate('/login') }} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar Navigation */}
      <aside className="student-modern-sidebar">
        <nav className="sidebar-nav">
          <Link to="/student" className="nav-item">
            <span className="nav-icon">🏠</span>
            <span className="nav-label">Dashboard</span>
          </Link>
          <Link to="/student/courses" className="nav-item">
            <span className="nav-icon">📖</span>
            <span className="nav-label">Courses</span>
          </Link>
          <Link to="/student/recommendations" className="nav-item">
            <span className="nav-icon">✨</span>
            <span className="nav-label">Recommendations</span>
          </Link>
          <Link to="/student/chatbot" className="nav-item active">
            <span className="nav-icon">🤖</span>
            <span className="nav-label">AI Tutor</span>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="student-modern-main chatbot-page">
        {/* Hero Section */}
        <section className="chatbot-hero">
          <div className="hero-content">
            <h1>🤖 AI Tutor</h1>
            <p>Get instant help with concepts, homework, and learning recommendations</p>
          </div>
          <div className="ai-features">
            <div className="feature-chip">💬 Natural Conversations</div>
            <div className="feature-chip">📚 Course Guidance</div>
            <div className="feature-chip">⚡ Instant Answers</div>
          </div>
        </section>

        {/* Chat Container */}
        <div className="chat-container">
          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-message ${msg.role}`}>
                <div className="message-avatar">
                  {msg.role === 'user' ? (
                    <div className="user-avatar-small">{user?.fullName?.charAt(0) || 'U'}</div>
                  ) : (
                    <div className="bot-avatar">🤖</div>
                  )}
                </div>
                <div className="message-content">
                  <div className="message-header">
                    {msg.role === 'user' ? 'You' : 'AI Tutor'}
                  </div>
                  <div className="message-text">{msg.text}</div>
                </div>
              </div>
            ))}

            {loading && (
              <div className="chat-message bot">
                <div className="message-avatar">
                  <div className="bot-avatar">🤖</div>
                </div>
                <div className="message-content">
                  <div className="message-header">AI Tutor</div>
                  <div className="message-text typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input Area */}
          <div className="chat-input-area">
            <div className="chat-input-wrapper">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Ask me anything about your courses..."
                className="chat-input"
                disabled={loading}
              />
              <button
                onClick={send}
                disabled={loading || !input.trim()}
                className="send-btn"
              >
                {loading ? '⏳' : '📤'}
              </button>
            </div>
            <div className="input-hint">
              💡 Try asking: "What should I learn next?" or "Explain OOP concepts"
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import '../../pages/student/StudentModern.css'

const NAV_ITEMS = [
  { path: '/student', key: 'dashboard', icon: '🏠', label: 'Dashboard' },
  { path: '/student/courses', key: 'courses', icon: '📖', label: 'Courses' },
  { path: '/student/recommendations', key: 'recommendations', icon: '✨', label: 'Recommendations' },
  { path: '/student/chatbot', key: 'chatbot', icon: '🤖', label: 'AI Tutor' },
]

export default function StudentLayout({ children, activeNav = 'dashboard' }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="student-modern-layout">
      {/* Top Header */}
      <header className="student-modern-header">
        <div className="header-left">
          <Link to="/student" className="logo">
            <span className="logo-icon">📚</span>
            <span className="logo-text">EduMorph AI</span>
          </Link>
        </div>
        <div className="header-center">
          <div className="search-bar">
            <span className="search-icon" aria-hidden>🔍</span>
            <input type="text" placeholder="Search courses..." aria-label="Search courses" />
          </div>
        </div>
        <div className="header-right">
          <div className="user-menu">
            <div className="user-avatar" aria-hidden>{user?.fullName?.charAt(0) || 'U'}</div>
            <div className="user-info">
              <div className="user-name">{user?.fullName || user?.email}</div>
              <div className="user-role">Student</div>
            </div>
            <button type="button" onClick={() => { logout(); navigate('/login') }} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside className="student-modern-sidebar">
        <nav className="sidebar-nav" aria-label="Main navigation">
          {NAV_ITEMS.map(({ path, key, icon, label }) => (
            <Link
              key={key}
              to={path}
              className={`nav-item ${activeNav === key ? 'active' : ''}`}
            >
              <span className="nav-icon">{icon}</span>
              <span className="nav-label">{label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="student-modern-main">
        {children}
      </main>

      {/* Mobile bottom nav */}
      <nav className="student-mobile-nav" aria-label="Mobile navigation">
        {NAV_ITEMS.map(({ path, key, icon, label }) => (
          <Link
            key={key}
            to={path}
            className={`mobile-nav-item ${activeNav === key ? 'active' : ''}`}
            aria-current={activeNav === key ? 'page' : undefined}
          >
            <span className="mobile-nav-icon">{icon}</span>
            <span className="mobile-nav-label">{label}</span>
          </Link>
        ))}
      </nav>
    </div>
  )
}

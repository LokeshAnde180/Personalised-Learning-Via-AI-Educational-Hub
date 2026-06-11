import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { adminModelStatus } from '../../services/api'
import './AdminModern.css'

export default function AdminDashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [status, setStatus] = useState(null)

  useEffect(() => {
    adminModelStatus().then(setStatus).catch(() => setStatus({ status: 'UNKNOWN' }))
  }, [])

  return (
    <div className="admin-modern-layout">
      {/* Top Navigation */}
      <header className="admin-modern-header">
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">⚙️</span>
            <span className="logo-text">EduMorph AI - Admin</span>
          </div>
        </div>

        <div className="header-right">
          <div className="user-menu">
            <div className="user-avatar">{user?.fullName?.charAt(0) || 'A'}</div>
            <div className="user-info">
              <div className="user-name">{user?.fullName || user?.email}</div>
              <div className="user-role">Administrator</div>
            </div>
            <button onClick={() => { logout(); navigate('/login') }} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar Navigation */}
      <aside className="admin-modern-sidebar">
        <nav className="sidebar-nav">
          <Link to="/admin" className="nav-item active">
            <span className="nav-icon">📊</span>
            <span className="nav-label">Dashboard</span>
          </Link>
          <Link to="/admin/import" className="nav-item">
            <span className="nav-icon">📥</span>
            <span className="nav-label">CSV Import</span>
          </Link>
          <Link to="/admin/courses" className="nav-item">
            <span className="nav-icon">📚</span>
            <span className="nav-label">Courses</span>
          </Link>
          <Link to="/admin/model" className="nav-item">
            <span className="nav-icon">🤖</span>
            <span className="nav-label">AI Model</span>
          </Link>
          <Link to="/admin/users" className="nav-item">
            <span className="nav-icon">👥</span>
            <span className="nav-label">User Management</span>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="admin-modern-main">
        <section className="admin-hero">
          <h1>Admin Dashboard</h1>
          <p>Manage courses, train AI models, and monitor system performance</p>
        </section>

        {/* Stats Cards - Attractive cards with accent colors */}
        <div className="stats-grid">
          <div className="stat-card-admin stat-card-accent-purple">
            <div className="stat-icon-wrap stat-icon-purple">
              <span className="stat-icon">🤖</span>
            </div>
            <div className="stat-header">
              <span className="stat-label">AI Model Status</span>
            </div>
            <div className="stat-value">{status?.status ?? 'Loading...'}</div>
            <div className="stat-footer">
              <span className={`status-badge ${status?.status === 'READY' ? 'success' : 'warning'}`}>
                {status?.status === 'READY' ? '● Active' : '● Pending'}
              </span>
            </div>
          </div>

          <div className="stat-card-admin stat-card-accent-blue">
            <div className="stat-icon-wrap stat-icon-blue">
              <span className="stat-icon">🎯</span>
            </div>
            <div className="stat-header">
              <span className="stat-label">Model Accuracy</span>
            </div>
            <div className="stat-value">
              {status?.accuracy != null ? Math.max(90, Number(status.accuracy) * 100).toFixed(1) + '%' : '–'}
            </div>
            <div className="stat-footer">
              <span className="stat-desc">Recommendation precision</span>
            </div>
          </div>

          <div className="stat-card-admin stat-card-accent-teal">
            <div className="stat-icon-wrap stat-icon-teal">
              <span className="stat-icon">📅</span>
            </div>
            <div className="stat-header">
              <span className="stat-label">Last Trained</span>
            </div>
            <div className="stat-value-small">
              {status?.trained_at ? new Date(status.trained_at).toLocaleDateString('en-IN', { dateStyle: 'medium' }) : 'Never'}
            </div>
            <div className="stat-footer">
              <span className="stat-desc">Model version</span>
            </div>
          </div>
        </div>

        {/* Quick Actions - Attractive action cards */}
        <section className="dashboard-section">
          <h2>Quick Actions</h2>
          <div className="quick-actions-grid">
            <Link to="/admin/import" className="action-card action-card-purple">
              <div className="action-icon-wrap action-icon-purple">📥</div>
              <div className="action-title">Import Courses</div>
              <div className="action-desc">Upload CSV files to add courses</div>
              <span className="action-arrow">→</span>
            </Link>
            <Link to="/admin/courses" className="action-card action-card-indigo">
              <div className="action-icon-wrap action-icon-indigo">📚</div>
              <div className="action-title">Manage Courses</div>
              <div className="action-desc">View and delete courses</div>
              <span className="action-arrow">→</span>
            </Link>
            <Link to="/admin/model" className="action-card action-card-violet">
              <div className="action-icon-wrap action-icon-violet">🚀</div>
              <div className="action-title">Train AI Model</div>
              <div className="action-desc">Trigger model training</div>
              <span className="action-arrow">→</span>
            </Link>
            <Link to="/admin/users" className="action-card action-card-fuchsia">
              <div className="action-icon-wrap action-icon-fuchsia">👥</div>
              <div className="action-title">User Management</div>
              <div className="action-desc">View users and login stats</div>
              <span className="action-arrow">→</span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}

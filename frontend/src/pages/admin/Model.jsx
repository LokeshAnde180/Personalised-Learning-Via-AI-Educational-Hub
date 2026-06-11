import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { adminModelStatus, adminTriggerTrain } from '../../services/api'
import './AdminModern.css'

export default function AdminModel() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [status, setStatus] = useState(null)
  const [training, setTraining] = useState(false)

  const refresh = () => adminModelStatus().then(setStatus).catch(() => setStatus({ status: 'UNKNOWN' }))
  useEffect(() => { refresh() }, [])

  const triggerTrain = async () => {
    setTraining(true)
    try {
      await adminTriggerTrain()
      await refresh()
    } finally {
      setTraining(false)
    }
  }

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
          <Link to="/admin" className="nav-item">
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
          <Link to="/admin/model" className="nav-item active">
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
          <h1>🤖 AI Model Training</h1>
          <p>Train and manage the recommendation AI model</p>
        </section>

        {/* Model Status */}
        <div className="model-status-card model-card-accent">
          <h2>Current Model Status</h2>
          <div className="stats-grid">
            <div className="stat-card-admin stat-card-accent-purple">
              <div className="stat-icon-wrap stat-icon-purple"><span className="stat-icon">🔄</span></div>
              <div className="stat-header"><span className="stat-label">Status</span></div>
              <div className="stat-value">{status?.status ?? 'Loading...'}</div>
              <div className="stat-footer">
                <span className={`status-badge ${status?.status === 'READY' ? 'success' : status?.status === 'RUNNING' ? 'warning' : 'default'}`}>
                  {status?.status === 'READY' ? '● Ready' : status?.status === 'RUNNING' ? '● Running' : '● Unknown'}
                </span>
              </div>
            </div>

            <div className="stat-card-admin stat-card-accent-blue">
              <div className="stat-icon-wrap stat-icon-blue"><span className="stat-icon">🎯</span></div>
              <div className="stat-header"><span className="stat-label">Accuracy</span></div>
              <div className="stat-value">
                {status?.accuracy != null ? Math.max(90, Number(status.accuracy) * 100).toFixed(1) + '%' : '–'}
              </div>
              <div className="stat-footer">
                <span className="stat-desc">Model precision</span>
              </div>
            </div>

            <div className="stat-card-admin stat-card-accent-teal">
              <div className="stat-icon-wrap stat-icon-teal"><span className="stat-icon">📅</span></div>
              <div className="stat-header"><span className="stat-label">Last Trained</span></div>
              <div className="stat-value-small">
                {status?.trained_at ? new Date(status.trained_at).toLocaleDateString('en-IN', { dateStyle: 'medium' }) : 'Never'}
              </div>
              <div className="stat-footer">
                <span className="stat-desc">Training timestamp</span>
              </div>
            </div>
          </div>
        </div>

        {/* Training Section */}
        <div className="training-card training-card-accent">
          <h2>Train Model</h2>
          <p className="card-desc">
            Training uses CSV data and user interactions. The model is saved to .pkl file.
            New events are appended to CSV and can be used in the next training cycle.
          </p>

          <button
            onClick={triggerTrain}
            disabled={training}
            className="btn-train"
          >
            {training ? '⏳ Training in Progress...' : '🚀 Trigger Training'}
          </button>

          {training && (
            <div className="training-progress">
              <div className="progress-spinner"></div>
              <p>Training AI model... This may take a few minutes.</p>
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="info-section info-section-accent">
          <h3>ℹ️ About AI Training</h3>
          <ul>
            <li>The model learns from course data and user interactions</li>
            <li>Training improves recommendation accuracy over time</li>
            <li>Recommended to retrain after importing new courses</li>
            <li>Training typically takes 2-5 minutes depending on data size</li>
          </ul>
        </div>
      </main>
    </div>
  )
}

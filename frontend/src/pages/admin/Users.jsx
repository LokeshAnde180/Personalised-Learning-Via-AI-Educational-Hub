import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { adminGetUsers, adminDeleteUser } from '../../services/api'
import './AdminModern.css'

function loadUsers(setData, setError, setLoading, { showLoading = true } = {}) {
  if (showLoading) setLoading(true)
  setError(null)
  adminGetUsers()
    .then(setData)
    .catch((e) => setError(e?.message || 'Failed to load'))
  .finally(() => { if (showLoading) setLoading(false) })
}

export default function AdminUsers() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [data, setData] = useState({ totalUsers: 0, loggedInCount: 0, users: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    loadUsers(setData, setError, setLoading, { showLoading: true })
  }, [])

  const handleDelete = (u) => {
    if (deletingId != null) return
    if (!window.confirm(`Permanently delete user "${u.email}" (${u.fullName || 'no name'})? This cannot be undone.`)) return
    setNotice(null)
    setDeletingId(u.id)
    const prevData = data

    // Optimistic UI update (feels "dynamic")
    setData((curr) => ({
      ...curr,
      totalUsers: Math.max(0, (curr.totalUsers || 0) - 1),
      users: (curr.users || []).filter((x) => x.id !== u.id),
    }))

    adminDeleteUser(u.id)
      .then(() => {
        setNotice(`Deleted user: ${u.email}`)
        // Silent refresh to sync counts (loggedInCount may change)
        loadUsers(setData, setError, setLoading, { showLoading: false })
      })
      .catch((e) => {
        setData(prevData)
        setError(e?.message || 'Delete failed')
      })
      .finally(() => setDeletingId(null))
  }

  return (
    <div className="admin-modern-layout">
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
          <Link to="/admin/model" className="nav-item">
            <span className="nav-icon">🤖</span>
            <span className="nav-label">AI Model</span>
          </Link>
          <Link to="/admin/users" className="nav-item active">
            <span className="nav-icon">👥</span>
            <span className="nav-label">User Management</span>
          </Link>
        </nav>
      </aside>

      <main className="admin-modern-main">
        <section className="admin-hero">
          <h1>👥 User Management</h1>
          <p>View all registered users and how many have logged in</p>
        </section>

        {loading && <p className="admin-loading">Loading users...</p>}
        {error && <p className="admin-error">Error: {error}</p>}
        {notice && <p className="admin-success">{notice}</p>}

        {!loading && !error && (
          <>
            <div className="stats-grid">
              <div className="stat-card-admin stat-card-accent-purple">
                <div className="stat-icon-wrap stat-icon-purple"><span className="stat-icon">👥</span></div>
                <div className="stat-header"><span className="stat-label">Total Users</span></div>
                <div className="stat-value">{data.totalUsers}</div>
                <div className="stat-footer">
                  <span className="stat-desc">Registered in system</span>
                </div>
              </div>
              <div className="stat-card-admin stat-card-accent-teal">
                <div className="stat-icon-wrap stat-icon-teal"><span className="stat-icon">✅</span></div>
                <div className="stat-header"><span className="stat-label">Users Who Logged In</span></div>
                <div className="stat-value">{data.loggedInCount}</div>
                <div className="stat-footer">
                  <span className="stat-desc">At least one login</span>
                </div>
              </div>
            </div>

            <section className="dashboard-section">
              <h2>All Users</h2>
              <div className="users-table-wrapper table-card-accent">
                <table className="admin-users-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Email</th>
                      <th>Full Name</th>
                      <th>Role</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.users.map((u, i) => (
                      <tr key={u.id}>
                        <td>{i + 1}</td>
                        <td>{u.email}</td>
                        <td>{u.fullName || '–'}</td>
                        <td><span className="role-badge">{u.role}</span></td>
                        <td>
                          <button
                            type="button"
                            className="admin-btn-delete"
                            onClick={() => handleDelete(u)}
                            disabled={deletingId != null}
                            title="Permanently delete user"
                          >
                            {deletingId === u.id ? 'Deleting…' : 'Delete'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {data.users.length === 0 && (
                  <p className="no-users">No users found.</p>
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  )
}

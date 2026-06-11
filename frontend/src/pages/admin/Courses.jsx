import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { adminGetCourses, adminDeleteCourse } from '../../services/api'
import './AdminModern.css'

// Only these categories are allowed to be displayed
const ALLOWED_CATEGORIES = [
  'CSE',
  'AIML',
  'ECE',
  'Mechanical',
  'Civil',
  'Management'
]

// Categories that should be limited to 7 courses
const LIMITED_CATEGORIES = ['CSE', 'Mechanical']
const MAX_COURSES_PER_LIMITED_CATEGORY = 7

function filterCourses(courses) {
  // Filter to only allowed categories
  const filtered = courses.filter((c) => {
    const subject = (c.subject || '').trim()
    return ALLOWED_CATEGORIES.includes(subject)
  })
  
  // Limit CSE and Mechanical to 7 courses each
  const categoryGroups = {}
  filtered.forEach((c) => {
    const subject = (c.subject || '').trim()
    if (!categoryGroups[subject]) {
      categoryGroups[subject] = []
    }
    categoryGroups[subject].push(c)
  })
  
  const finalCourses = []
  Object.keys(categoryGroups).forEach((subject) => {
    let coursesForSubject = categoryGroups[subject]
    if (LIMITED_CATEGORIES.includes(subject)) {
      coursesForSubject = coursesForSubject.slice(0, MAX_COURSES_PER_LIMITED_CATEGORY)
    }
    finalCourses.push(...coursesForSubject)
  })
  
  return finalCourses
}

function loadCourses(setData, setError, setLoading, { showLoading = true } = {}) {
  if (showLoading) setLoading(true)
  setError(null)
  adminGetCourses()
    .then((response) => {
      const courses = response.courses || response || []
      const filteredCourses = filterCourses(courses)
      setData({
        totalCourses: filteredCourses.length,
        courses: filteredCourses
      })
    })
    .catch((e) => setError(e?.message || 'Failed to load'))
    .finally(() => { if (showLoading) setLoading(false) })
}

export default function AdminCourses() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [data, setData] = useState({ totalCourses: 0, courses: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    loadCourses(setData, setError, setLoading, { showLoading: true })
  }, [])

  const handleDelete = (c) => {
    if (deletingId != null) return
    if (!c?.courseId) {
      setError('Cannot delete: missing courseId')
      return
    }
    if (!window.confirm(`Delete course "${c.courseTitle}" (${c.courseId})? This will also delete enrollments & recommendations for this course.`)) return
    setNotice(null)
    setDeletingId(c.courseId)
    const prevData = data

    // Optimistic UI update
    setData((curr) => {
      const updatedCourses = (curr.courses || []).filter((x) => x.courseId !== c.courseId)
      return {
        ...curr,
        totalCourses: updatedCourses.length,
        courses: updatedCourses,
      }
    })

    adminDeleteCourse(c.courseId)
      .then(() => {
        setNotice(`Deleted course: ${c.courseId}`)
        loadCourses(setData, setError, setLoading, { showLoading: false })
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
          <Link to="/admin/courses" className="nav-item active">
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

      <main className="admin-modern-main">
        <section className="admin-hero">
          <h1>📚 Courses</h1>
          <p>View total courses and delete courses</p>
        </section>

        {loading && <p className="admin-loading">Loading courses...</p>}
        {error && <p className="admin-error">Error: {error}</p>}
        {notice && <p className="admin-success">{notice}</p>}

        {!loading && !error && (
          <>
            <div className="stats-grid">
              <div className="stat-card-admin stat-card-accent-purple">
                <div className="stat-icon-wrap stat-icon-purple"><span className="stat-icon">📚</span></div>
                <div className="stat-header"><span className="stat-label">Total Courses</span></div>
                <div className="stat-value">{data.totalCourses}</div>
                <div className="stat-footer">
                  <span className="stat-desc">Courses available in database</span>
                </div>
              </div>
            </div>

            <section className="dashboard-section">
              <h2>All Courses</h2>
              <div className="users-table-wrapper table-card-accent">
                <table className="admin-users-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Course ID</th>
                      <th>Title</th>
                      <th>Subject</th>
                      <th>Level</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(data.courses || []).map((c, i) => (
                      <tr key={c.id || c.courseId || i}>
                        <td>{i + 1}</td>
                        <td>{c.courseId}</td>
                        <td>{c.courseTitle || '–'}</td>
                        <td>{c.subject || '–'}</td>
                        <td>{c.level || '–'}</td>
                        <td>
                          <button
                            type="button"
                            className="admin-btn-delete"
                            onClick={() => handleDelete(c)}
                            disabled={deletingId != null}
                            title="Permanently delete course"
                          >
                            {deletingId === c.courseId ? 'Deleting…' : 'Delete'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {(data.courses || []).length === 0 && (
                  <p className="no-users">No courses found.</p>
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  )
}


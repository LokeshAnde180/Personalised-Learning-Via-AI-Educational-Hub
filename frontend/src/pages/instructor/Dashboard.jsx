import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { instructorDashboard, instructorStudentsPerformance, getCourses } from '../../services/api'
import '../student/StudentModern.css'
import './InstructorModern.css'

// Only these categories are allowed to be displayed (same as student portal)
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

export default function InstructorDashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [stats, setStats] = useState(null)
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [perfLoading, setPerfLoading] = useState(true)
  const [error, setError] = useState(null)
  const [totalCourses, setTotalCourses] = useState(undefined) // undefined=loading, number=loaded, null=error

  useEffect(() => {
    instructorDashboard()
      .then(setStats)
      .catch((e) => setError(e?.message || 'Failed to load'))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    instructorStudentsPerformance()
      .then(setStudents)
      .catch(() => setStudents([]))
      .finally(() => setPerfLoading(false))
  }, [])

  // Fetch count of courses that are actually shown in student portal (same logic as student dashboard)
  useEffect(() => {
    let cancelled = false
    setTotalCourses(undefined)
    getCourses(0, 500)
      .then((response) => {
        if (cancelled) return
        let courseList = []
        if (Array.isArray(response)) {
          courseList = response
        } else if (response && Array.isArray(response.content)) {
          courseList = response.content
        }
        // Same filter as student portal: only allowed categories
        const filtered = courseList.filter((c) => {
          const subject = (c.subject || '').trim()
          return ALLOWED_CATEGORIES.includes(subject)
        })
        // Same limit as student portal: CSE and Mechanical max 7 each
        const categoryGroups = {}
        filtered.forEach((c) => {
          const subject = (c.subject || '').trim()
          if (!categoryGroups[subject]) categoryGroups[subject] = []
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
        setTotalCourses(finalCourses.length)
      })
      .catch(() => {
        if (!cancelled) setTotalCourses(null)
      })
    return () => { cancelled = true }
  }, [])

  return (
    <div className="student-modern-layout instructor-modern-layout">
      {/* Top Navigation */}
      <header className="student-modern-header">
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">👨‍🏫</span>
            <span className="logo-text">EduMorph AI - Instructor</span>
          </div>
        </div>

        <div className="header-right">
          <div className="user-menu">
            <div className="user-avatar">{user?.fullName?.charAt(0) || 'I'}</div>
            <div className="user-info">
              <div className="user-name">{user?.fullName || user?.email}</div>
              <div className="user-role">Instructor</div>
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
          <Link to="/instructor" className="nav-item active">
            <span className="nav-icon">📊</span>
            <span className="nav-label">Dashboard</span>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="student-modern-main">
        <section className="instructor-hero">
          <h1>Instructor Dashboard</h1>
          <p>Monitor student performance, analyze weak areas, and track content effectiveness</p>
        </section>

        {error && (
          <div className="instructor-error">
            <p>{error}</p>
          </div>
        )}

        {/* Stats Cards - attractive cards with accent colors */}
        <div className="stats-grid instructor-stats-grid">
          <div className="stat-card-instructor stat-card-instructor-purple">
            <div className="stat-icon-wrap-instructor stat-icon-instructor-purple">📈</div>
            <div className="stat-value">
              {loading ? '...' : stats != null ? `${stats.avgProgressPercent ?? 0}%` : '–'}
            </div>
            <div className="stat-label">Avg Student Progress</div>
          </div>

          <div className="stat-card-instructor stat-card-instructor-teal">
            <div className="stat-icon-wrap-instructor stat-icon-instructor-teal">✅</div>
            <div className="stat-value">
              {loading ? '...' : stats != null ? (stats.completedEnrollments ?? 0) : '–'}
            </div>
            <div className="stat-label">Completed Enrollments</div>
          </div>

          <div className="stat-card-instructor stat-card-instructor-blue">
            <div className="stat-icon-wrap-instructor stat-icon-instructor-blue">🤖</div>
            <div className="stat-value">
              {loading ? '...' : stats != null ? `${stats.modelAccuracyPercent ?? 0}%` : '–'}
            </div>
            <div className="stat-label">AI Model Accuracy</div>
          </div>

          <div className="stat-card-instructor stat-card-instructor-indigo">
            <div className="stat-icon-wrap-instructor stat-icon-instructor-indigo">👥</div>
            <div className="stat-value">
              {loading ? '...' : stats != null ? (stats.activeStudents ?? 0) : '–'}
            </div>
            <div className="stat-label">Active Students</div>
          </div>

          <div className="stat-card-instructor stat-card-instructor-violet">
            <div className="stat-icon-wrap-instructor stat-icon-instructor-violet">📚</div>
            <div className="stat-value">
              {totalCourses === undefined
                ? '...'
                : (totalCourses != null && !Number.isNaN(totalCourses) ? totalCourses : '–')}
            </div>
            <div className="stat-label">Total Courses</div>
          </div>

          <div className="stat-card-instructor stat-card-instructor-fuchsia">
            <div className="stat-icon-wrap-instructor stat-icon-instructor-fuchsia">📋</div>
            <div className="stat-value">
              {loading ? '...' : stats != null ? (stats.totalEnrollments ?? 0) : '–'}
            </div>
            <div className="stat-label">Total Enrollments</div>
          </div>
        </div>

        {/* Performance Analytics - All Students */}
        <section className="dashboard-section">
          <h2>Performance Analytics</h2>
          <p className="section-desc">All students — enrollments, completions, and progress</p>
          {perfLoading ? (
            <div className="analytics-placeholder analytics-placeholder-accent">
              <p>Loading student performance…</p>
            </div>
          ) : students.length === 0 ? (
            <div className="analytics-placeholder analytics-placeholder-accent">
              <div className="placeholder-icon">👥</div>
              <h3>No students yet</h3>
              <p>Student performance will appear here once students register and enroll in courses.</p>
            </div>
          ) : (
            <div className="performance-table-wrap performance-table-accent">
              <table className="performance-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Email</th>
                    <th>Enrollments</th>
                    <th>Completed</th>
                    <th>Progress</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s) => (
                    <tr key={s.studentId}>
                      <td className="name-cell">{s.fullName || '–'}</td>
                      <td className="email-cell">{s.email}</td>
                      <td>{s.totalEnrollments}</td>
                      <td>{s.completedEnrollments}</td>
                      <td>
                        <span className="progress-pct">{s.progressPercent}%</span>
                        <div className="progress-bar-mini">
                          <div className="progress-fill" style={{ width: `${s.progressPercent}%` }} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

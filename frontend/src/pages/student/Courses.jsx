import { useState, useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { getCourses, getCourseStats } from '../../services/api'
import { getCategoryIcon } from '../../utils/courseIcons'
import CourseIcon from '../../components/CourseIcon'
import './StudentModern.css'
import './category-filters.css'

const CATEGORIES_BASE = ['All'] // dynamic subjects are appended at runtime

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

export default function StudentCourses() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const [courses, setCourses] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [subCounts, setSubCounts] = useState({})
  const [loadError, setLoadError] = useState(null)

  // Load courses from API (same DB as Admin CSV import)
  useEffect(() => {
    let cancelled = false
    setLoadError(null)
    getCourses(0, 500)
      .then((list) => {
        if (cancelled) return
        let courseList = []
        if (Array.isArray(list)) {
          courseList = list
        } else if (list && Array.isArray(list.content)) {
          courseList = list.content
        }
        // Filter to only allowed categories
        const filtered = courseList.filter((c) => {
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
        
        setCourses(finalCourses)
      })
      .catch((e) => {
        if (!cancelled) {
          setCourses([])
          setLoadError(e?.message || 'Failed to load courses. Ensure backend is running on port 8080.')
        }
      })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [])

  const categories = useMemo(() => {
    const subjects = Array.from(new Set(
      (courses || [])
        .map((c) => (c.subject || '').trim())
        .filter(Boolean)
        .filter((sub) => ALLOWED_CATEGORIES.includes(sub))
    ))
      .sort((a, b) => {
        // Sort to match the order: CSE, AIML, ECE, Mechanical, Civil, Management
        const order = ['CSE', 'AIML', 'ECE', 'Mechanical', 'Civil', 'Management']
        const indexA = order.indexOf(a)
        const indexB = order.indexOf(b)
        if (indexA !== -1 && indexB !== -1) return indexA - indexB
        if (indexA !== -1) return -1
        if (indexB !== -1) return 1
        return a.localeCompare(b)
      })
    return [...CATEGORIES_BASE, ...subjects]
  }, [courses])

  // Fetch enrollment counts for visible courses (by courseId/slug)
  useEffect(() => {
    if (!courses.length) return
    courses.forEach((c) => {
      const slug = c.courseId || c.id
      if (!slug) return
      getCourseStats(slug)
        .then((count) => setSubCounts((prev) => ({ ...prev, [slug]: count })))
        .catch(() => {})
    })
  }, [courses])

  const filteredCourses = selectedCategory === 'All'
    ? courses.filter((c) => ALLOWED_CATEGORIES.includes((c.subject || '').trim()))
    : courses.filter((c) => {
        const subject = (c.subject || '').trim()
        return ALLOWED_CATEGORIES.includes(subject) && 
               subject.toUpperCase() === selectedCategory.trim().toUpperCase()
      })

  const categoryCounts = useMemo(() => {
    const map = {}
    courses.forEach((c) => {
      const sub = (c.subject || '').trim() || 'General'
      if (ALLOWED_CATEGORIES.includes(sub)) {
        map[sub] = (map[sub] || 0) + 1
      }
    })
    return map
  }, [courses])

  const totalCourses = courses.length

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
          <Link to="/student/courses" className="nav-item active">
            <span className="nav-icon">📖</span>
            <span className="nav-label">Courses</span>
          </Link>
          <Link to="/student/recommendations" className="nav-item">
            <span className="nav-icon">✨</span>
            <span className="nav-label">Recommendations</span>
          </Link>
          <Link to="/student/chatbot" className="nav-item">
            <span className="nav-icon">🤖</span>
            <span className="nav-label">AI Tutor</span>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="student-modern-main">
        {/* Hero Banner */}
        <section className="courses-hero">
          <h1>Explore Professional Courses</h1>
          <p>Master new skills with expert-led courses across multiple disciplines</p>
        </section>

        {/* Category Filters */}
        <div className="category-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              <span>{getCategoryIcon(cat)} {cat}</span>
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="courses-results">
          <div className="results-header">
            <h2>
              {loading
                ? 'Loading...'
                : selectedCategory === 'All'
                  ? `All Courses — ${totalCourses} course${totalCourses !== 1 ? 's' : ''} total`
                  : `${selectedCategory} — ${filteredCourses.length} course${filteredCourses.length !== 1 ? 's' : ''}`}
            </h2>
            {!loading && selectedCategory === 'All' && totalCourses > 0 && (
              <div className="courses-summary">
                {categories.filter((cat) => cat !== 'All').map((cat) => (
                  <span key={cat} className="summary-chip">
                    {getCategoryIcon(cat)} {cat}: {categoryCounts[cat] ?? 0}
                  </span>
                ))}
              </div>
            )}
          </div>

          {loading && (
            <div className="courses-loading">Loading courses...</div>
          )}

          {loadError && (
            <div className="courses-empty courses-error">
              <p>{loadError}</p>
              <p className="hint">Check that Spring Boot is running (port 8080) and try again.</p>
            </div>
          )}

          {!loading && !loadError && filteredCourses.length === 0 && (
            <div className="courses-empty">
              <p>No courses yet. Admin can add courses via <strong>Admin → CSV Import</strong> (upload a CSV with course_id, course_title, subject, etc.).</p>
            </div>
          )}

          <div className="course-cards-grid">
            {!loading && filteredCourses.map((course) => {
              const slug = course.courseId || String(course.id)
              const enrollCount = subCounts[slug] !== undefined ? subCounts[slug] : (course.numSubscribers || 0)
              return (
                <div
                  key={course.id || slug}
                  className="course-card-modern"
                  onClick={() => navigate(`/student/courses/${slug}`)}
                >
                  <div className="course-thumbnail" style={{
                    background: `linear-gradient(135deg, ${getGradientColors(course.subject)})`
                  }}>
                    <CourseIcon course={course} />
                    <div className="course-badge">{course.level || 'All levels'}</div>
                  </div>
                  <div className="course-info">
                    <h3>{course.courseTitle}</h3>
                    <div className="course-meta">
                      <span className="meta-item">⭐ {course.numReviews != null ? (course.numReviews / 1000).toFixed(1) + 'k reviews' : '–'}</span>
                      <span className="meta-item">👥 {enrollCount}</span>
                      <span className="meta-item">⏱️ {course.contentDuration || '–'}</span>
                    </div>
                    <div className="course-footer">
                      <span className="course-subject">{course.subject || 'General'}</span>
                      <span className="course-price">{course.isPaid ? (course.price ? `₹${course.price}` : 'Paid') : 'Free'}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}

function getGradientColors(subject) {
  const gradients = {
    'CSE': '#667eea 0%, #764ba2 100%',
    'ECE': '#f093fb 0%, #f5576c 100%',
    'EEE': '#4facfe 0%, #00f2fe 100%',
    'Civil': '#43e97b 0%, #38f9d7 100%',
    'Mechanical': '#fa709a 0%, #fee140 100%',
    'AIML': '#30cfd0 0%, #330867 100%',
    'Management': '#a8edea 0%, #fed6e3 100%'
  };
  return gradients[subject] || '#667eea 0%, #764ba2 100%';
}


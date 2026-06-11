import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { MOCK_COURSES } from '../../data/coursesData'
import { getCourses } from '../../services/api'
import CourseIcon from '../../components/CourseIcon'
import './StudentModern.css'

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

export default function StudentDashboard() {
  const { user, courseProgress, logout } = useAuth()
  const navigate = useNavigate()
  const [totalCourses, setTotalCourses] = useState(undefined) // undefined=loading, number=loaded, null=error
  
  // Get enrolled courses from shared data
  const enrolledCourses = MOCK_COURSES.filter(c => user?.enrolledCourses?.includes(c.id))

  // Fetch count of courses that are actually shown in student portal (same logic as Courses page)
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
        // Same filter as Courses page: only allowed categories
        const filtered = courseList.filter((c) => {
          const subject = (c.subject || '').trim()
          return ALLOWED_CATEGORIES.includes(subject)
        })
        // Same limit as Courses page: CSE and Mechanical max 7 each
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

  // Concept-wise performance from all checkpoint tests: Best (80%+), Average (60–80%), Poor (<60%)
  const conceptPerformance = useMemo(() => {
    const conceptMap = {}
    Object.entries(courseProgress || {}).forEach(([courseId, progress]) => {
      (progress?.assessments || []).forEach((a) => {
        Object.entries(a.topicsPerformance || {}).forEach(([topic, stat]) => {
          const key = `${courseId}|${topic}`
          if (!conceptMap[key]) conceptMap[key] = { courseId, topic, correct: 0, total: 0 }
          conceptMap[key].correct += stat.correct || 0
          conceptMap[key].total += stat.total || 0
        })
      })
    })
    const best = []
    const average = []
    const poor = []
    Object.values(conceptMap).forEach(({ courseId, topic, correct, total }) => {
      if (total === 0) return
      const score = Math.round((correct / total) * 1000) / 10
      const entry = { courseId, topic, score }
      if (score >= 80) best.push(entry)
      else if (score >= 60) average.push(entry)
      else poor.push(entry)
    })
    return {
      best: best.sort((a, b) => b.score - a.score),
      average: average.sort((a, b) => b.score - a.score),
      poor: poor.sort((a, b) => a.score - b.score),
    }
  }, [courseProgress])
  const hasConceptData = conceptPerformance.best.length > 0 || conceptPerformance.average.length > 0 || conceptPerformance.poor.length > 0

  const stats = {
    coursesEnrolled: enrolledCourses.length,
    coursesCompleted: Object.values(courseProgress || {}).filter(p => p.isCompleted).length,
    hoursLearned: enrolledCourses.length * 5, // Just a mock calculation
    streak: 1,
    totalCourses
  }

  // Use progress from AuthContext
  const continuelearning = enrolledCourses.map(c => {
    const prog = courseProgress[c.id] || { completedWeeks: [], isCompleted: false };
    const percentage = Math.floor((prog.completedWeeks.length / 8) * 100);
    return {
      id: c.id,
      courseId: c.id,
      courseTitle: c.courseTitle,
      title: c.courseTitle,
      subject: c.subject,
      progress: percentage > 100 ? 100 : percentage,
      isCompleted: prog.isCompleted,
      thumbnail: c.thumbnail
    }
  })

  const recommendations = MOCK_COURSES
    .filter(c => !user?.enrolledCourses?.includes(c.id))
    .slice(0, 3)
    .map(c => ({
      id: c.id,
      courseId: c.id,
      courseTitle: c.courseTitle,
      title: c.courseTitle,
      subject: c.subject,
      level: c.level,
      duration: c.contentDuration,
      thumbnail: c.thumbnail
    }))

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
          <Link to="/student" className="nav-item active">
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
          <Link to="/student/chatbot" className="nav-item">
            <span className="nav-icon">🤖</span>
            <span className="nav-label">AI Tutor</span>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="student-modern-main">
        {/* Hero Section */}
        <section className="dashboard-hero">
          <div className="hero-content">
            <h1>Welcome back, {user?.fullName?.split(' ')[0] || 'Student'}! 👋</h1>
            <p>Ready to continue your learning journey?</p>
          </div>
          <div className="hero-stats">
            <div className="stat-card">
              <div className="stat-icon">📚</div>
              <div className="stat-value">{stats.coursesEnrolled}</div>
              <div className="stat-label">Enrolled Courses</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📚</div>
              <div className="stat-value">
                {stats.totalCourses === undefined
                  ? '...'
                  : (stats.totalCourses != null && !Number.isNaN(stats.totalCourses) ? stats.totalCourses : '–')}
              </div>
              <div className="stat-label">Total Courses</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">✅</div>
              <div className="stat-value">{stats.coursesCompleted}</div>
              <div className="stat-label">Completed</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⏱️</div>
              <div className="stat-value">{stats.hoursLearned}h</div>
              <div className="stat-label">Hours Learned</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🔥</div>
              <div className="stat-value">{stats.streak}</div>
              <div className="stat-label">Day Streak</div>
            </div>
          </div>
        </section>

        {/* Concept performance: Best / Average / Poor */}
        {hasConceptData && (
          <section className="dashboard-section concept-perf-section">
            <div className="concept-perf-card">
              <h2 className="concept-perf-title">📊 Your concept performance</h2>
              <p className="concept-perf-subtitle">Based on your test scores — which concept you are best, average, or poor in</p>
              <div className="concept-perf-grid">
                <div className="concept-perf-col best-col">
                  <div className="concept-perf-col-header">🌟 Best</div>
                  <div className="concept-perf-col-desc">80% and above</div>
                  <ul className="concept-perf-list">
                    {conceptPerformance.best.map((item, idx) => (
                      <li key={idx} onClick={() => navigate(`/student/courses/${item.courseId}`)}>
                        <span className="concept-name">{item.topic}</span>
                        <span className="concept-score best">{item.score}%</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="concept-perf-col average-col">
                  <div className="concept-perf-col-header">📗 Average</div>
                  <div className="concept-perf-col-desc">60% to 80%</div>
                  <ul className="concept-perf-list">
                    {conceptPerformance.average.map((item, idx) => (
                      <li key={idx} onClick={() => navigate(`/student/courses/${item.courseId}`)}>
                        <span className="concept-name">{item.topic}</span>
                        <span className="concept-score average">{item.score}%</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="concept-perf-col poor-col">
                  <div className="concept-perf-col-header">📕 Poor</div>
                  <div className="concept-perf-col-desc">Below 60%</div>
                  <ul className="concept-perf-list">
                    {conceptPerformance.poor.map((item, idx) => (
                      <li key={idx} onClick={() => navigate(`/student/courses/${item.courseId}`)}>
                        <span className="concept-name">{item.topic}</span>
                        <span className="concept-score poor">{item.score}%</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Continue Learning */}
        <section className="dashboard-section">
          <div className="section-header">
            <h2>Continue Learning</h2>
            <Link to="/student/courses" className="section-link">View All →</Link>
          </div>
          <div className="course-cards-grid">
            {continuelearning.map(course => (
              <div key={course.id} className="course-card-modern" onClick={() => navigate(`/student/courses/${course.id}`)}>
                <div className="course-thumbnail">
                  <CourseIcon course={course} />
                  {course.isCompleted && <div className="course-badge completed" style={{ background: '#52c41a', color: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '0.8rem', position: 'absolute', top: '10px', right: '10px' }}>Completed ✅</div>}
                </div>
                <div className="course-info">
                  <h3>{course.title}</h3>
                  <div className="progress-section">
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${course.progress}%`, background: course.isCompleted ? '#52c41a' : '' }}></div>
                    </div>
                    <span className="progress-text">{course.isCompleted ? '100% Complete' : `${course.progress}% Complete`}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recommendations */}
        <section className="dashboard-section">
          <div className="section-header">
            <h2>Recommended for You</h2>
            <Link to="/student/recommendations" className="section-link">See More →</Link>
          </div>
          <div className="course-cards-grid">
            {recommendations.map(course => (
              <div key={course.id} className="course-card-modern" onClick={() => navigate(`/student/courses/${course.id}`)}>
                <div className="course-thumbnail">
                  <CourseIcon course={course} />
                  <div className="course-badge">{course.level}</div>
                </div>
                <div className="course-info">
                  <h3>{course.title}</h3>
                  <div className="course-meta">
                    <span className="meta-item">⏱️ {course.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="dashboard-section">
          <div className="section-header">
            <h2>Quick Actions</h2>
          </div>
          <div className="quick-actions-grid">
            <Link to="/student/courses" className="action-card">
              <div className="action-icon">🔍</div>
              <div className="action-title">Browse Courses</div>
              <div className="action-desc">
                {totalCourses != null && !Number.isNaN(totalCourses) ? `Explore ${totalCourses} courses` : 'Explore courses'}
              </div>
            </Link>
            <Link to="/student/chatbot" className="action-card">
              <div className="action-icon">💬</div>
              <div className="action-title">AI Tutor</div>
              <div className="action-desc">Get instant help</div>
            </Link>
            <Link to="/student/recommendations" className="action-card">
              <div className="action-icon">🎯</div>
              <div className="action-title">My Goals</div>
              <div className="action-desc">Track your progress</div>
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}

import { useState, useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { getRecommendations, getCourses } from '../../services/api'
import { MOCK_COURSES } from '../../data/coursesData'
import './StudentModern.css'

const APP_COURSE_IDS = new Set(MOCK_COURSES.map((c) => c.id))

function filterAppCoursesOnly(list) {
  if (!list || !list.length) return []
  return list.filter((r) => {
    const id = r.courseIdStr || r.courseId
    return id && APP_COURSE_IDS.has(id)
  })
}

export default function StudentRecommendations() {
  const { user, logout, courseProgress } = useAuth()
  const navigate = useNavigate()
  const [recs, setRecs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const enrolled = user?.enrolledCourses || []
    const buildFromAppCatalog = () => {
      const notEnrolled = MOCK_COURSES.filter((c) => !enrolled.includes(c.id))
      return notEnrolled.slice(0, 10).map((c) => ({
        courseIdStr: c.id,
        courseTitle: c.courseTitle,
        subject: c.subject || 'General',
        score: 0.85,
        reasonCodes: ['based_on_progress', 'suggested_for_you'],
        explanationText:
          'Suggested based on your enrolled courses and progress. Complete tests to get even better recommendations.',
      }))
    }

    getRecommendations(10)
      .then((list) => {
        const filtered = filterAppCoursesOnly(list || [])
        if (filtered.length > 0) {
          setRecs(filtered)
        } else {
          return getCourses(0, 100).then((courses) => {
            const raw = courses?.content ?? courses ?? []
            const notEnrolled = raw.filter((c) => c && c.courseId && APP_COURSE_IDS.has(c.courseId) && !enrolled.includes(c.courseId))
            if (notEnrolled.length > 0) {
              setRecs(
                notEnrolled.slice(0, 10).map((c) => ({
                  courseIdStr: c.courseId,
                  courseTitle: c.courseTitle,
                  subject: c.subject || 'General',
                  score: 0.85,
                  reasonCodes: ['based_on_progress', 'suggested_for_you'],
                  explanationText:
                    'Suggested based on your enrolled courses and progress. Complete tests to get even better recommendations.',
                }))
              )
            } else {
              setRecs(buildFromAppCatalog())
            }
          })
        }
      })
      .catch(() => {
        setRecs(buildFromAppCatalog())
      })
      .finally(() => setLoading(false))
  }, [user?.enrolledCourses])

  // Performance: aggregate topic scores across ALL tests (every 3 weeks = 1 test). So 8 weeks = 2 tests, 9 weeks = 3 tests. Per-concept score = combined from all tests.
  const { performanceByCourse, strongTopics, reviewTopics, allConceptScores } = useMemo(() => {
    const weak = []
    const strong = []
    const byCourse = []
    const conceptMap = {} // { 'courseId|topic': { correct, total } } for aggregation
    Object.entries(courseProgress).forEach(([courseId, progress]) => {
      const assessments = progress?.assessments || []
      const completedWeeks = progress?.completedWeeks?.length || 0
      let totalScore = 0
      let count = 0
      assessments.forEach((a) => {
        if (a.score != null) {
          totalScore += Number(a.score)
          count++
        }
        Object.entries(a.topicsPerformance || {}).forEach(([topic, stat]) => {
          const key = `${courseId}|${topic}`
          if (!conceptMap[key]) conceptMap[key] = { courseId, topic, correct: 0, total: 0 }
          conceptMap[key].correct += stat.correct || 0
          conceptMap[key].total += stat.total || 0
        })
      })
      const avgScore = count ? (totalScore / count) : null
      byCourse.push({
        courseId,
        courseName: courseId.replace(/-/g, ' '),
        completedWeeks,
        testCount: assessments.length,
        avgScore: avgScore != null ? Math.round(avgScore) : null,
        passed: assessments.filter((a) => a.passed).length,
      })
    })
    // Build per-concept score (combined across all tests) and split strong / weak
    Object.values(conceptMap).forEach(({ courseId, topic, correct, total }) => {
      if (total === 0) return
      const pct = (correct / total) * 100
      const entry = { courseId, topic, score: Math.round(pct * 10) / 10 }
      if (pct >= 70) strong.push(entry)
      else if (pct < 60) weak.push(entry)
    })
    const allConceptScores = Object.values(conceptMap)
      .filter((v) => v.total > 0)
      .map((v) => ({
        courseId: v.courseId,
        topic: v.topic,
        score: Math.round((v.correct / v.total) * 1000) / 10,
      }))
      .sort((a, b) => b.score - a.score)
    return {
      performanceByCourse: byCourse,
      strongTopics: strong.sort((a, b) => b.score - a.score),
      reviewTopics: weak.sort((a, b) => a.score - b.score),
      allConceptScores,
    }
  }, [courseProgress])

  return (
    <div className="student-modern-layout">
      {/* ... header ... */}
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
          <Link to="/student/recommendations" className="nav-item active">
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
        <section className="recommendations-hero">
          <div className="hero-content">
            <h1>✨ Your Recommendations</h1>
            <p>Based on your enrolled courses, test scores, and where you are strong or need practice</p>
          </div>
          <div className="ai-badge">
            <span className="badge-icon">🤖</span>
            <div>
              <div className="badge-title">Personalized</div>
              <div className="badge-desc">Enrollment + test performance + strong/weak topics</div>
            </div>
          </div>
        </section>

        {performanceByCourse.length > 0 && (
          <section className="dashboard-section performance-section">
            <div className="section-header">
              <h2>📊 Your performance</h2>
              <span className="results-count">Enrolled courses · Tests every 3 weeks (e.g. 8 weeks = 2 tests, 9 weeks = 3 tests)</span>
            </div>
            <div className="performance-grid">
              {performanceByCourse.map((p, idx) => (
                <div
                  key={idx}
                  className="performance-card"
                  onClick={() => navigate(`/student/courses/${p.courseId}`)}
                >
                  <div className="perf-course-name">{p.courseName}</div>
                  <div className="perf-stats">
                    <span>Weeks completed: {p.completedWeeks}</span>
                    <span>Tests taken: {p.testCount}</span>
                    {p.avgScore != null && (
                      <span className="perf-score">Avg score: {p.avgScore}%</span>
                    )}
                    {p.testCount > 0 && <span>Passed: {p.passed}/{p.testCount}</span>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {allConceptScores.length > 0 && (
          <section className="dashboard-section concept-summary-section">
            <div className="section-header">
              <h2>📋 Concept-wise score (from your checkpoint tests)</h2>
              <span className="results-count">Every 3 weeks = 1 test. Scores combined from all tests.</span>
            </div>
            <p className="concept-summary-desc">Based on your test scores — which concept you scored more in and which you scored less in:</p>
            <div className="concept-score-table-wrap">
              <table className="concept-score-table">
                <thead>
                  <tr>
                    <th>Concept / Topic</th>
                    <th>Course</th>
                    <th>Score %</th>
                  </tr>
                </thead>
                <tbody>
                  {allConceptScores.map((row, idx) => (
                    <tr key={idx} onClick={() => navigate(`/student/courses/${row.courseId}`)}>
                      <td>{row.topic}</td>
                      <td>{row.courseId.replace(/-/g, ' ')}</td>
                      <td className={row.score >= 70 ? 'score-high' : row.score < 60 ? 'score-low' : ''}>{row.score}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {strongTopics.length > 0 && (
          <section className="dashboard-section strong-section">
            <div className="section-header">
              <h2>💪 Concepts where you scored more</h2>
              <span className="results-count">70% and above in these topics (from checkpoint tests)</span>
            </div>
            <div className="strong-grid">
              {strongTopics.map((item, idx) => (
                <div key={idx} className="strong-tag" onClick={() => navigate(`/student/courses/${item.courseId}`)}>
                  <span className="strong-topic">{item.topic}</span>
                  <span className="strong-pct">{item.score}%</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {reviewTopics.length > 0 && (
          <section className="dashboard-section review-section">
            <div className="section-header">
              <h2>🎯 Concepts where you scored less</h2>
              <span className="results-count">Below 60% — practice these to improve</span>
            </div>
            <div className="review-grid">
              {reviewTopics.map((item, idx) => (
                <div key={idx} className="review-card" onClick={() => navigate(`/student/courses/${item.courseId}`)}>
                  <div className="review-icon">⚠️</div>
                  <div className="review-info">
                    <h3>{item.topic}</h3>
                    <p>In <strong>{item.courseId.replace(/-/g, ' ')}</strong> — Score: <strong>{item.score}%</strong></p>
                    <div className="review-score-bar">
                      <div className="review-score-fill" style={{ width: `${Math.min(100, item.score)}%`, background: '#ff4d4f' }}></div>
                    </div>
                  </div>
                  <button className="review-btn">Review Topic</button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Recommendations Content */}
        <section className="dashboard-section">
          <div className="section-header">
            <h2>Recommended Courses for You</h2>
            {!loading && recs.length > 0 && (
              <span className="results-count">{recs.length} recommendations</span>
            )}
          </div>
          {/* ... existing loading and empty states ... */}
          {loading && (
            <div className="loading-state">
              <div className="spinner-large"></div>
              <p>Analyzing your learning profile...</p>
            </div>
          )}

          {!loading && recs.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📚</div>
              <h3>No Recommendations Yet</h3>
              <p>Complete some courses or update your profile to get personalized recommendations</p>
              <Link to="/student/courses" className="btn btn-primary">
                Browse Courses
              </Link>
            </div>
          )}

          {!loading && recs.length > 0 && (
            <div className="recommendations-grid">
              {recs.map((rec, i) => (
                <div
                  key={i}
                  className="recommendation-card"
                  onClick={() => navigate(`/student/courses/${rec.courseIdStr || rec.courseId || rec.courseTitle?.toLowerCase().replace(/\s+/g, '-')}`)}
                >
                  <div className="rec-header">
                    <div className="rec-thumbnail">
                      <div className="thumbnail-icon">{getIconForSubject(rec.subject)}</div>
                      <div className="rec-score">
                        {rec.score != null ? `${Number(rec.score) <= 1 ? (Number(rec.score) * 100).toFixed(0) : Number(rec.score).toFixed(0)}%` : 'NEW'}
                      </div>
                    </div>
                    <div className="rec-info">
                      <h3>{rec.courseTitle}</h3>
                      <div className="rec-meta">
                        <span className="meta-badge">{rec.subject}</span>
                      </div>
                    </div>
                  </div>

                  {rec.explanationText && (
                    <div className="rec-explanation">
                      <div className="explanation-label">💡 Why this course?</div>
                      <p>{rec.explanationText}</p>
                    </div>
                  )}

                  {rec.reasonCodes && rec.reasonCodes.length > 0 && (
                    <div className="rec-reasons">
                      {rec.reasonCodes.map((reason, idx) => (
                        <span key={idx} className="reason-tag">{reason}</span>
                      ))}
                    </div>
                  )}

                  <div className="rec-footer">
                    <button className="view-course-btn">View Course →</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

function getIconForSubject(subject) {
  const icons = {
    'CSE': '💻',
    'ECE': '⚡',
    'EEE': '🔌',
    'Civil': '🏗️',
    'Mechanical': '⚙️',
    'AIML': '🤖',
    'Management': '📊'
  };
  return icons[subject] || '📚';
}

import { useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { adminImportCsv } from '../../services/api'
import './AdminModern.css'

export default function AdminImport() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [file, setFile] = useState(null)
  const [defaultFile, setDefaultFile] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const fileInputRef = useRef(null)
  const defaultFileInputRef = useRef(null)

  const doUpload = async () => {
    if (!file) return
    setResult(null)
    setLoading(true)
    try {
      const data = await adminImportCsv(file)
      setResult({ ok: true, imported: data.imported })
      setFile(null) // Reset file input
      if (fileInputRef.current) fileInputRef.current.value = ''
    } catch (e) {
      setResult({ ok: false, error: e.message })
    } finally {
      setLoading(false)
    }
  }

  const handleDefaultFileChange = async (e) => {
    const selectedFile = e.target.files?.[0]
    if (!selectedFile) return
    
    setDefaultFile(selectedFile)
    setResult(null)
    setLoading(true)
    try {
      const data = await adminImportCsv(selectedFile)
      setResult({ 
        ok: true, 
        imported: data.imported,
        source: selectedFile.name,
        message: `File: ${selectedFile.name}`
      })
      setDefaultFile(null) // Reset file input
      if (defaultFileInputRef.current) defaultFileInputRef.current.value = ''
    } catch (e) {
      setResult({ ok: false, error: e.message })
    } finally {
      setLoading(false)
    }
  }

  const triggerDefaultFileInput = () => {
    if (defaultFileInputRef.current) {
      defaultFileInputRef.current.click()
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
          <Link to="/admin/import" className="nav-item active">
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
          <h1>📥 CSV Import</h1>
          <p>Upload course data from CSV files to populate the database</p>
        </section>

        <div className="import-container">
          <div className="import-card import-card-accent-purple">
            <div className="import-card-icon import-icon-purple">📤</div>
            <h2>Upload CSV File</h2>
            <p className="card-desc">
              Upload Udemy-style CSV with columns: course_id, course_title, url, is_paid, price,
              num_subscribers, num_reviews, num_lectures, level, content_duration, published_timestamp, subject
            </p>

            <div className="file-upload-area">
              <input
                type="file"
                accept=".csv"
                onChange={(e) => setFile(e.target.files?.[0])}
                id="csv-file"
                className="file-input"
              />
              <label htmlFor="csv-file" className="file-label">
                <span className="file-icon">📄</span>
                <span>{file ? file.name : 'Choose CSV file'}</span>
              </label>
            </div>

            <button
              onClick={doUpload}
              disabled={!file || loading}
              className="btn-primary-admin"
            >
              {loading ? '⏳ Importing...' : '📤 Upload CSV'}
            </button>
          </div>

          <div className="import-card import-card-accent-indigo">
            <div className="import-card-icon import-icon-indigo">📦</div>
            <h2>Quick Import</h2>
            <p className="card-desc">
              Choose a CSV file to import course data
            </p>

            <input
              type="file"
              accept=".csv"
              onChange={handleDefaultFileChange}
              ref={defaultFileInputRef}
              id="default-csv-file"
              className="file-input"
              style={{ display: 'none' }}
            />

            <div className="file-upload-area">
              <label htmlFor="default-csv-file" className="file-label" onClick={(e) => e.preventDefault()}>
                <span className="file-icon">📄</span>
                <span>{defaultFile ? defaultFile.name : 'Choose CSV file'}</span>
              </label>
            </div>

            <button
              onClick={triggerDefaultFileInput}
              disabled={loading}
              className="btn-secondary-admin"
            >
              {loading ? '⏳ Importing...' : '📦 Choose CSV File'}
            </button>
          </div>
        </div>

        {result && (
          <div className={`result-message ${result.ok ? 'success' : 'error'}`}>
            <span className="result-icon">{result.ok ? '✅' : '❌'}</span>
            <span className="result-text">
              {result.ok
                ? `Successfully imported ${result.imported} courses!${result.source ? ` (${result.source})` : ''}${result.message ? ` — ${result.message}` : ''}`
                : `Error: ${result.error}`}
            </span>
          </div>
        )}
      </main>
    </div>
  )
}

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

function getToken() {
  return localStorage.getItem('edumorph_token')
}

export async function login(email, password) {
  const res = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  if (!res.ok) {
    const e = await res.json().catch(() => ({}))
    throw new Error(e.error || 'Login failed')
  }
  return res.json()
}

export async function register(email, password, fullName, role) {
  const res = await fetch(`${BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, fullName, role: role || 'STUDENT' }),
  })
  if (!res.ok) {
    const e = await res.json().catch(() => ({}))
    throw new Error(e.error || 'Register failed')
  }
  return res.json()
}

export async function getCourses(page = 0, size = 20) {
  const token = getToken()
  const res = await fetch(`${BASE}/courses?page=${page}&size=${size}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  })
  if (!res.ok) throw new Error('Failed to load courses')
  return res.json()
}

export async function getCoursesCount() {
  const token = getToken()
  const res = await fetch(`${BASE}/courses/count`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  })
  if (!res.ok) throw new Error('Failed to load course count')
  return res.json()
}

export async function getRecommendations(topK = 10) {
  const token = getToken()
  if (!token) throw new Error('Unauthorized')
  const res = await fetch(`${BASE}/recommendations?top_k=${topK}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error('Failed to load recommendations')
  return res.json()
}

export async function postChat(message) {
  const token = getToken()
  if (!token) throw new Error('Unauthorized')
  const res = await fetch(`${BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ message }),
  })
  if (!res.ok) throw new Error('Chat failed')
  return res.json()
}

export async function postEvent(eventType, entityType, entityId, payload) {
  const token = getToken()
  if (!token) return
  await fetch(`${BASE}/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ eventType, entityType, entityId, payload }),
  })
}

export async function adminModelStatus() {
  const token = getToken()
  if (!token) throw new Error('Unauthorized')
  const res = await fetch(`${BASE}/admin/model/status`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error('Failed')
  return res.json()
}

export async function adminGetUsers() {
  const token = getToken()
  if (!token) throw new Error('Unauthorized')
  const res = await fetch(`${BASE}/admin/users`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error('Failed to load users')
  return res.json()
}

export async function adminDeleteUser(userId) {
  const token = getToken()
  if (!token) throw new Error('Unauthorized')
  const res = await fetch(`${BASE}/admin/users/${userId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) {
    const e = await res.json().catch(() => ({}))
    throw new Error(e.error || 'Failed to delete user')
  }
}

export async function adminGetCourses() {
  const token = getToken()
  if (!token) throw new Error('Unauthorized')
  const res = await fetch(`${BASE}/admin/courses`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error('Failed to load courses')
  return res.json()
}

export async function adminDeleteCourse(courseId) {
  const token = getToken()
  if (!token) throw new Error('Unauthorized')
  const res = await fetch(`${BASE}/admin/courses/${encodeURIComponent(courseId)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) {
    const e = await res.json().catch(() => ({}))
    throw new Error(e.error || 'Failed to delete course')
  }
  return res.json().catch(() => ({}))
}

export async function adminTriggerTrain() {
  const token = getToken()
  if (!token) throw new Error('Unauthorized')
  const res = await fetch(`${BASE}/admin/model/train`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error('Failed')
  return res.json()
}

export async function instructorDashboard() {
  const token = getToken()
  if (!token) throw new Error('Unauthorized')
  const res = await fetch(`${BASE}/instructor/dashboard`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error('Failed to load dashboard')
  return res.json()
}

export async function instructorStudentsPerformance() {
  const token = getToken()
  if (!token) throw new Error('Unauthorized')
  const res = await fetch(`${BASE}/instructor/students/performance`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error('Failed to load students performance')
  return res.json()
}

export async function adminImportCsv(file) {
  const token = getToken()
  if (!token) throw new Error('Unauthorized')
  const form = new FormData()
  form.append('file', file)
  const res = await fetch(`${BASE}/admin/import/csv`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: form,
  })
  if (!res.ok) throw new Error('Import failed')
  return res.json()
}

export async function adminImportDefault() {
  const token = getToken()
  if (!token) throw new Error('Unauthorized')
  const res = await fetch(`${BASE}/admin/import/csv/default`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error('Import failed')
  return res.json()
}

// Enrollment & Progress
export async function enroll(courseId) {
  const token = getToken()
  if (!token) throw new Error('Unauthorized')
  const res = await fetch(`${BASE}/enrollments/enroll/${courseId}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) {
    const e = await res.json().catch(() => ({}))
    throw new Error(e.error || 'Enrollment failed')
  }
  return res.json()
}

export async function updateProgress(courseId, completedWeeks, isCompleted) {
  const token = getToken()
  if (!token) throw new Error('Unauthorized')
  const res = await fetch(`${BASE}/enrollments/progress/${courseId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ completedWeeks: JSON.stringify(completedWeeks), isCompleted }),
  })
  if (!res.ok) throw new Error('Update progress failed')
  return res.json()
}

export async function getMyCourses() {
  const token = getToken()
  if (!token) throw new Error('Unauthorized')
  const res = await fetch(`${BASE}/enrollments/my-courses`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error('Failed to load your courses')
  return res.json()
}

export async function getCourseStats(courseId) {
  const token = getToken()
  const res = await fetch(`${BASE}/enrollments/stats/${courseId}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  })
  if (!res.ok) throw new Error('Failed to load stats')
  return res.json()
}

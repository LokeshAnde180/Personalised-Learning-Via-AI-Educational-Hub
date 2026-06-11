import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import * as api from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(() => localStorage.getItem('edumorph_token'))
  const [user, setUser] = useState(() => {
    try {
      const u = localStorage.getItem('edumorph_user')
      if (!u) return null
      const parsed = JSON.parse(u)
      return { ...parsed, enrolledCourses: parsed.enrolledCourses || [] }
    } catch { return null }
  })

  const [courseProgress, setCourseProgress] = useState(() => {
    try {
      const p = localStorage.getItem('edumorph_progress')
      return p ? JSON.parse(p) : {}
    } catch { return {} }
  })

  const setAuth = useCallback((newToken, newUser) => {
    setTokenState(newToken)
    const userWithEnrollment = newUser ? { ...newUser, enrolledCourses: newUser.enrolledCourses || [] } : null
    setUser(userWithEnrollment)

    if (newToken) {
      localStorage.setItem('edumorph_token', newToken)
    } else {
      localStorage.removeItem('edumorph_token')
      localStorage.removeItem('edumorph_progress')
      setCourseProgress({})
    }

    if (userWithEnrollment) localStorage.setItem('edumorph_user', JSON.stringify(userWithEnrollment))
    else localStorage.removeItem('edumorph_user')
  }, [])

  // Sync with backend on load
  useEffect(() => {
    if (token) {
      api.getMyCourses().then(enrollments => {
        const enrolledSlugs = enrollments.map(e => e.courseSlug)
        setUser(prev => prev ? { ...prev, enrolledCourses: enrolledSlugs } : null)

        const progressMap = {}
        enrollments.forEach(e => {
          progressMap[e.courseSlug] = {
            completedWeeks: JSON.parse(e.completedWeeks || '[]'),
            isCompleted: e.isCompleted
          }
        })
        setCourseProgress(progressMap)
        localStorage.setItem('edumorph_progress', JSON.stringify(progressMap))
      }).catch(console.error)
    }
  }, [token])

  const enrollInCourse = useCallback(async (courseId) => {
    try {
      await api.enroll(courseId)

      setUser(prevUser => {
        if (!prevUser) return null
        const updatedUser = {
          ...prevUser,
          enrolledCourses: [...new Set([...(prevUser.enrolledCourses || []), courseId])]
        }
        localStorage.setItem('edumorph_user', JSON.stringify(updatedUser))
        return updatedUser
      })

      setCourseProgress(prev => {
        if (prev[courseId]) return prev
        const updatedProgress = { ...prev, [courseId]: { completedWeeks: [], isCompleted: false, assessments: [] } }
        localStorage.setItem('edumorph_progress', JSON.stringify(updatedProgress))
        return updatedProgress
      })

      return { success: true }
    } catch (err) {
      console.error('Enrollment failed:', err)
      return { success: false, error: err.message }
    }
  }, [])

  const completeWeek = useCallback(async (courseId, weekIndex, totalWeeks) => {
    setCourseProgress(prev => {
      const courseProg = prev[courseId] || { completedWeeks: [] }
      if (courseProg.completedWeeks.includes(weekIndex)) return prev

      const updatedWeeks = [...courseProg.completedWeeks, weekIndex]
      const isCompleted = updatedWeeks.length >= totalWeeks

      const updatedProgress = {
        ...prev,
        [courseId]: {
          ...courseProg,
          completedWeeks: updatedWeeks,
          isCompleted
        }
      }

      // Sync to backend
      api.updateProgress(courseId, updatedWeeks, isCompleted).catch(console.error)

      localStorage.setItem('edumorph_progress', JSON.stringify(updatedProgress))
      return updatedProgress
    })
  }, [])

  const saveAssessmentResult = useCallback((courseId, result) => {
    setCourseProgress(prev => {
      const courseProg = prev[courseId] || { completedWeeks: [], assessments: [] }
      const updatedProgress = {
        ...prev,
        [courseId]: {
          ...courseProg,
          assessments: [...(courseProg.assessments || []), { ...result, date: new Date().toISOString() }]
        }
      }
      localStorage.setItem('edumorph_progress', JSON.stringify(updatedProgress))
      return updatedProgress
    })
  }, [])

  const logout = useCallback(() => setAuth(null, null), [setAuth])

  return (
    <AuthContext.Provider value={{ token, user, courseProgress, setAuth, logout, enrollInCourse, completeWeek, saveAssessmentResult }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

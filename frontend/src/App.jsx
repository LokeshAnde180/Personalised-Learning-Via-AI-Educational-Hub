import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'

import Login from './pages/Login'
import Register from './pages/Register'
import StudentDashboard from './pages/student/Dashboard'
import StudentCourses from './pages/student/Courses'
import StudentCourseDetails from './pages/student/CourseDetails'
import StudentRecommendations from './pages/student/Recommendations'
import StudentChatbot from './pages/student/Chatbot'
import AdminDashboard from './pages/admin/Dashboard'
import AdminImport from './pages/admin/Import'
import AdminModel from './pages/admin/Model'
import AdminUsers from './pages/admin/Users'
import AdminCourses from './pages/admin/Courses'
import InstructorDashboard from './pages/instructor/Dashboard'

function PrivateRoute({ children, allowedRoles }) {
  const { token, user } = useAuth()
  if (!token) return <Navigate to="/login" replace />
  if (allowedRoles && user?.role && !allowedRoles.includes(user.role))
    return <Navigate to="/login" replace />
  return children
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/student" element={<PrivateRoute allowedRoles={['STUDENT']}><StudentDashboard /></PrivateRoute>} />
          <Route path="/student/courses" element={<PrivateRoute allowedRoles={['STUDENT']}><StudentCourses /></PrivateRoute>} />
          <Route path="/student/courses/:courseId" element={<PrivateRoute allowedRoles={['STUDENT']}><StudentCourseDetails /></PrivateRoute>} />
          <Route path="/student/recommendations" element={<PrivateRoute allowedRoles={['STUDENT']}><StudentRecommendations /></PrivateRoute>} />
          <Route path="/student/chatbot" element={<PrivateRoute allowedRoles={['STUDENT']}><StudentChatbot /></PrivateRoute>} />
          <Route path="/admin" element={<PrivateRoute allowedRoles={['ADMIN']}><AdminDashboard /></PrivateRoute>} />
          <Route path="/admin/import" element={<PrivateRoute allowedRoles={['ADMIN']}><AdminImport /></PrivateRoute>} />
          <Route path="/admin/model" element={<PrivateRoute allowedRoles={['ADMIN']}><AdminModel /></PrivateRoute>} />
          <Route path="/admin/courses" element={<PrivateRoute allowedRoles={['ADMIN']}><AdminCourses /></PrivateRoute>} />
          <Route path="/admin/users" element={<PrivateRoute allowedRoles={['ADMIN']}><AdminUsers /></PrivateRoute>} />
          <Route path="/instructor" element={<PrivateRoute allowedRoles={['INSTRUCTOR', 'ADMIN']}><InstructorDashboard /></PrivateRoute>} />
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App

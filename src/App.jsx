import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import ProtectedRoute from './components/ProtectedRoute';

// Auth pages
import Login from './pages/auth/Login';

// Student pages
import StudentDashboard from './pages/student/StudentDashboard';
import StudentExam from './pages/student/StudentExam';
import StudentResults from './pages/student/StudentResults';
import StudentHistory from './pages/student/StudentHistory';

// Instructor pages
import InstructorDashboard from './pages/instructor/InstructorDashboard';
import InstructorExams from './pages/instructor/InstructorExams';
import InstructorStudents from './pages/instructor/InstructorStudents';
import CreateExam from './pages/instructor/CreateExam';
import MonitorExam from './pages/instructor/MonitorExam';
import ExamResults from './pages/instructor/ExamResults';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';

function App() {
  const { isAuthenticated } = useAuthStore();

  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to={isAuthenticated ? "/student/dashboard" : "/login"} replace />} />

        {/* Student routes */}
        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/exam/:examId"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentExam />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/results"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentResults />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/history"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentHistory />
            </ProtectedRoute>
          }
        />

        {/* Instructor routes */}
        <Route
          path="/instructor/dashboard"
          element={
            <ProtectedRoute requiredRole="instructor">
              <InstructorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/instructor/exams"
          element={
            <ProtectedRoute requiredRole="instructor">
              <InstructorExams />
            </ProtectedRoute>
          }
        />
        <Route
          path="/instructor/students"
          element={
            <ProtectedRoute requiredRole="instructor">
              <InstructorStudents />
            </ProtectedRoute>
          }
        />
        <Route
          path="/instructor/exam/create"
          element={
            <ProtectedRoute requiredRole="instructor">
              <CreateExam />
            </ProtectedRoute>
          }
        />
        <Route
          path="/instructor/exam/:examId/monitor"
          element={
            <ProtectedRoute requiredRole="instructor">
              <MonitorExam />
            </ProtectedRoute>
          }
        />
        <Route
          path="/instructor/exam/:examId/results"
          element={
            <ProtectedRoute requiredRole="instructor">
              <ExamResults />
            </ProtectedRoute>
          }
        />

        {/* Admin routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/analytics"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Catch all - redirect to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;

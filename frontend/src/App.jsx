import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import LandingPage from './pages/LandingPage';
import AdminDashboard from './pages/Admin/Dashboard';
import StudentManagement from './pages/Admin/StudentManagement';
import AdminAssessments from './pages/Admin/Assessments';
import AdminReports from './pages/Admin/Reports';
import AdminProfile from './pages/Admin/Profile';
import StudentDashboard from './pages/Student/Dashboard';
import StudentPerformance from './pages/Student/Performance';
import StudentProfile from './pages/Student/Profile';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

const App = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

  const handleLogin = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  const ProtectedRoute = ({ children, role }) => {
    if (!user) return <Navigate to="/login" />;
    if (role && user.role !== role) return <Navigate to={user.role === 'admin' ? '/admin' : '/student'} />;
    return children;
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={user ? <Navigate to={user.role === 'admin' ? '/admin' : '/student'} /> : <LoginPage onLogin={handleLogin} />} />
        
        {/* Admin Routes */}
        <Route path="/admin/*" element={
          <ProtectedRoute role="admin">
            <div className="flex bg-background min-h-screen">
              <Sidebar role="admin" />
              <div className="flex-1 ml-64">
                <Navbar title="Admin Panel" user={user} onLogout={handleLogout} />
                <main className="p-8">
                  <Routes>
                    <Route path="/" element={<AdminDashboard />} />
                    <Route path="/students" element={<StudentManagement />} />
                    <Route path="/assessments" element={<AdminAssessments />} />
                    <Route path="/reports" element={<AdminReports />} />
                    <Route path="/profile" element={<AdminProfile />} />
                  </Routes>
                </main>
              </div>
            </div>
          </ProtectedRoute>
        } />

        {/* Student Routes */}
        <Route path="/student/*" element={
          <ProtectedRoute role="student">
            <div className="flex bg-background min-h-screen">
              <Sidebar role="student" />
              <div className="flex-1 ml-64">
                <Navbar title="Student Panel" user={user} onLogout={handleLogout} />
                <main className="p-8">
                  <Routes>
                    <Route path="/" element={<StudentDashboard user={user} />} />
                    <Route path="/performance" element={<StudentPerformance user={user} />} />
                    <Route path="/profile" element={<StudentProfile user={user} />} />
                  </Routes>
                </main>
              </div>
            </div>
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

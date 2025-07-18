// App.js (Relevant parts only)
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Pages
import WelcomePage from './pages/WelcomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardScreen from './pages/DashboardScreen';
import Members from './pages/Members';
import Reports from './pages/Reports';
import ScheduleClass from './pages/ScheduleClass';
import Trainers from './pages/Trainers';
import NotFound from './pages/NotFound';

// Auth Context Provider
import { AuthProvider } from './hooks/useAuth';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('gymUserToken');
  if (!token) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <ToastContainer position="top-right" autoClose={3000} />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<WelcomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Dashboard Route with Nested Routes */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <DashboardScreen />
              </ProtectedRoute>
            }
          >
            {/* The DashboardScreen component uses <Outlet> */}
            <Route path="members" element={<Members />} />
            <Route path="reports" element={<Reports />} />
            <Route path="schedule" element={<ScheduleClass />} />
            <Route path="trainers" element={<Trainers />} />
            {/* Default/index route handled within DashboardScreen */}
          </Route>

          {/* Catch-all or Not Found Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ApplicantDashboardPage from './pages/ApplicantDashboardPage';
import MakerDashboardPage from './pages/MakerDashboardPage';
import CheckerDashboardPage from './pages/CheckerDashboardPage';
import LoanApplicationPage from './pages/LoanApplicationPage';
import ApplicationDetailsPage from './pages/ApplicationDetailsPage';
import ProtectedRoute from './components/ProtectedRoute';
import { isAuthenticated, getUserRole } from './utils/auth';

function App() {
  const getDashboardRoute = () => {
    if (!isAuthenticated()) return '/login';
    
    const role = getUserRole();
    switch (role) {
      case 'LOAN_APPLICANT':
        return '/applicant/dashboard';
      case 'MAKER':
        return '/maker/dashboard';
      case 'CHECKER':
        return '/checker/dashboard';
      default:
        return '/login';
    }
  };

  return (
    <Router>
      <div className="App">
        <Header />
        <Container fluid className="p-0">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route 
              path="/login" 
              element={
                isAuthenticated() ? 
                <Navigate to={getDashboardRoute()} replace /> : 
                <LoginPage />
              } 
            />
            <Route 
              path="/register" 
              element={
                isAuthenticated() ? 
                <Navigate to={getDashboardRoute()} replace /> : 
                <RegisterPage />
              } 
            />

            {/* Protected Routes - Applicant */}
            <Route 
              path="/applicant/dashboard" 
              element={
                <ProtectedRoute allowedRoles={['LOAN_APPLICANT']}>
                  <ApplicantDashboardPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/applicant/apply" 
              element={
                <ProtectedRoute allowedRoles={['LOAN_APPLICANT']}>
                  <LoanApplicationPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/applicant/application/:id" 
              element={
                <ProtectedRoute allowedRoles={['LOAN_APPLICANT']}>
                  <ApplicationDetailsPage userRole="LOAN_APPLICANT" />
                </ProtectedRoute>
              } 
            />

            {/* Protected Routes - Maker */}
            <Route 
              path="/maker/dashboard" 
              element={
                <ProtectedRoute allowedRoles={['MAKER']}>
                  <MakerDashboardPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/maker/application/:id" 
              element={
                <ProtectedRoute allowedRoles={['MAKER']}>
                  <ApplicationDetailsPage userRole="MAKER" />
                </ProtectedRoute>
              } 
            />

            {/* Protected Routes - Checker */}
            <Route 
              path="/checker/dashboard" 
              element={
                <ProtectedRoute allowedRoles={['CHECKER']}>
                  <CheckerDashboardPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/checker/application/:id" 
              element={
                <ProtectedRoute allowedRoles={['CHECKER']}>
                  <ApplicationDetailsPage userRole="CHECKER" />
                </ProtectedRoute>
              } 
            />

            {/* Redirect to appropriate dashboard */}
            <Route 
              path="/dashboard" 
              element={<Navigate to={getDashboardRoute()} replace />} 
            />

            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Container>
      </div>
    </Router>
  );
}

export default App;

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import ManageUsers from './pages/ManageUsers';
import UploadPage from './pages/UploadPage';
import { Toaster } from 'sonner';

// Placeholder common pages
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm min-h-[400px] flex flex-col items-center justify-center text-center max-w-4xl mx-auto mt-12">
    <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
      <span className="text-3xl text-indigo-600">🏗️</span>
    </div>
    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{title}</h1>
    <p className="text-slate-500 max-w-md mt-2">
      This specific feature is currently being integrated with the real-time analytics engine. 
      Check back soon for the full module.
    </p>
  </div>
);

const ProtectedRoute = ({ children, allowedRoles }: { children: React.ReactNode, allowedRoles?: string[] }) => {
  const { user, role, loading } = useAuth();

  if (loading) return null;

  if (!user) return <Navigate to="/login" replace />;

  if (allowedRoles && role && !allowedRoles.includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" richColors toastOptions={{
          style: { borderRadius: '16px' }
        }} />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected App Routes */}
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/students" element={
              <ProtectedRoute allowedRoles={['admin', 'teacher']}>
                <ManageUsers />
              </ProtectedRoute>
            } />
            <Route path="/teachers" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <ManageUsers />
              </ProtectedRoute>
            } />
            <Route path="/upload" element={
              <ProtectedRoute allowedRoles={['admin', 'teacher']}>
                <UploadPage />
              </ProtectedRoute>
            } />
            <Route path="/analytics" element={
              <ProtectedRoute allowedRoles={['admin', 'teacher']}>
                <Dashboard /> {/* Dashboard is the analytics center */}
              </ProtectedRoute>
            } />

            {/* Feature Modules placeholders */}
            <Route path="/marks" element={
              <ProtectedRoute allowedRoles={['teacher', 'student']}>
                <PlaceholderPage title="Academic Gradebook" />
              </ProtectedRoute>
            } />
            <Route path="/attendance" element={
              <ProtectedRoute allowedRoles={['teacher', 'student', 'admin']}>
                <PlaceholderPage title="Attendance Terminal" />
              </ProtectedRoute>
            } />
            <Route path="/assignments" element={
              <ProtectedRoute allowedRoles={['teacher', 'student']}>
                <PlaceholderPage title="Assignments & Submission" />
              </ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute>
                <PlaceholderPage title="User Profile Management" />
              </ProtectedRoute>
            } />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

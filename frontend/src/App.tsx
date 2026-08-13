import { Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { PhotoBackground } from './components/PhotoBackground';
import { ProtectedRoute } from './components/ProtectedRoute';
import { PublicOnlyRoute } from './components/PublicOnlyRoute';
import { ApplyPage } from './pages/ApplyPage';
import { CandidateDashboard } from './pages/CandidateDashboard';
import { CreateJobPage } from './pages/CreateJobPage';
import { HomePage } from './pages/HomePage';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { ProfilePage } from './pages/ProfilePage';
import { RecruiterApplicationsPage } from './pages/RecruiterApplicationsPage';
import { RecruiterJobsPage } from './pages/RecruiterJobsPage';
import { RegisterPage } from './pages/RegisterPage';

export default function App() {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-slate-950 text-slate-100">
      <PhotoBackground />

      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route
            path="/"
            element={
              <PublicOnlyRoute>
                <LandingPage />
              </PublicOnlyRoute>
            }
          />
          <Route path="/offres" element={<HomePage />} />
          <Route path="/offres/:id/postuler" element={<ApplyPage />} />
          <Route
            path="/login"
            element={
              <PublicOnlyRoute>
                <LoginPage />
              </PublicOnlyRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicOnlyRoute>
                <RegisterPage />
              </PublicOnlyRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute roles={['CANDIDATE']}>
                <CandidateDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/jobs/new"
            element={
              <ProtectedRoute roles={['RECRUITER']}>
                <CreateJobPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/recruiter/applications"
            element={
              <ProtectedRoute roles={['RECRUITER']}>
                <RecruiterApplicationsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/jobs/mes-offres"
            element={
              <ProtectedRoute roles={['RECRUITER']}>
                <RecruiterJobsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="*"
            element={
              <PublicOnlyRoute>
                <LandingPage />
              </PublicOnlyRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

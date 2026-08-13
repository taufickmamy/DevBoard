import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function PublicOnlyRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-slate-500">
        Chargement…
      </div>
    );
  }

  if (user) {
    const destination = user.role === 'RECRUITER' ? '/jobs/new' : '/dashboard';
    return <Navigate to={destination} replace />;
  }

  return <>{children}</>;
}

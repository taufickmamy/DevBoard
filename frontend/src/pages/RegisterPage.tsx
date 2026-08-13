import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { Role } from '../types';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('CANDIDATE');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(name, email, password, role);
      navigate(from ?? (role === 'RECRUITER' ? '/jobs/new' : '/offres'), { replace: true });
    } catch (err: any) {
      const message = err.response?.data?.message;
      setError(Array.isArray(message) ? message[0] : message ?? 'Inscription impossible.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative mx-auto mt-8 max-w-md animate-fade-up">
      <div className="card relative overflow-hidden p-8">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500" />
        <h1 className="text-2xl font-bold text-white">Créer un compte</h1>
        <p className="mt-1 text-sm text-slate-400">Rejoignez DevBoard en tant que candidat ou recruteur.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="label">Vous êtes…</label>
            <div className="grid grid-cols-2 gap-2">
              {(['CANDIDATE', 'RECRUITER'] as Role[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-95 ${
                    role === r
                      ? 'border-transparent bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-md shadow-blue-500/30'
                      : 'border-white/10 bg-white/5 text-slate-400 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10 hover:text-slate-200'
                  }`}
                >
                  {r === 'CANDIDATE' ? 'Candidat(e)' : 'Recruteur'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="label">Nom complet</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              className="input"
            />
          </div>

          <div>
            <label className="label">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@exemple.com"
              className="input"
            />
          </div>

          <div>
            <label className="label">Mot de passe</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="6 caractères minimum"
              className="input"
            />
          </div>

          {error && <p className="text-sm font-medium text-red-400 animate-fade-in">{error}</p>}

          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? 'Création…' : 'Créer mon compte'}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-slate-400">
          Déjà inscrit ?{' '}
          <Link to="/login" className="font-semibold text-cyan-300 hover:text-cyan-200">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}

import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { jobsApi } from '../api/jobs';
import type { ContractType, Job, JobStatus } from '../types';
import { CONTRACT_LABELS } from '../types';

const CONTRACT_STYLES: Record<ContractType, string> = {
  CDI: 'bg-emerald-500/15 text-emerald-300',
  CDD: 'bg-sky-500/15 text-sky-300',
  STAGE: 'bg-violet-500/15 text-violet-300',
  FREELANCE: 'bg-amber-500/15 text-amber-300',
};

const STATUS_STYLES: Record<JobStatus, string> = {
  ACTIVE: 'bg-emerald-500/15 text-emerald-300 ring-emerald-400/30',
  CLOSED: 'bg-red-500/15 text-red-300 ring-red-400/30',
};

const STATUS_LABELS: Record<JobStatus, string> = {
  ACTIVE: 'Active',
  CLOSED: 'Clôturée',
};

export function RecruiterJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(() => {
    jobsApi
      .mine()
      .then(setJobs)
      .catch(() => setError('Impossible de charger vos offres.'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(load, [load]);

  const toggleStatus = async (job: Job) => {
    const next: JobStatus = job.status === 'ACTIVE' ? 'CLOSED' : 'ACTIVE';
    try {
      const updated = await jobsApi.updateStatus(job.id, next);
      setJobs((prev) => prev.map((j) => (j.id === updated.id ? updated : j)));
    } catch {
      setError('Impossible de modifier le statut de l’offre.');
    }
  };

  const removeJob = async (job: Job) => {
    if (!window.confirm(`Supprimer définitivement l’offre « ${job.title} » ?`)) return;
    try {
      await jobsApi.remove(job.id);
      setJobs((prev) => prev.filter((j) => j.id !== job.id));
    } catch {
      setError('Impossible de supprimer l’offre.');
    }
  };

  if (loading) {
    return <div className="py-16 text-center text-slate-400">Chargement…</div>;
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">Mes offres</h1>
          <p className="text-sm text-slate-400">
            Gérez la disponibilité de vos offres ({jobs.length}).
          </p>
        </div>
        <Link to="/jobs/new" className="btn-primary">
          + Publier une offre
        </Link>
      </div>

      {error && <p className="text-sm font-medium text-red-400 animate-fade-in">{error}</p>}

      {jobs.length === 0 ? (
        <div className="card p-12 text-center animate-scale-in">
          <p className="text-lg font-semibold text-slate-200">Aucune offre publiée</p>
          <p className="mt-1 text-sm text-slate-400">
            Publiez votre première offre pour attirer des candidats.
          </p>
          <Link to="/jobs/new" className="btn-primary mt-6 inline-flex">
            Publier une offre
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {jobs.map((job, i) => (
            <div
              key={job.id}
              className={`card flex flex-col gap-4 p-5 transition-opacity duration-300 sm:flex-row sm:items-center sm:justify-between animate-fade-up ${
                job.status === 'CLOSED' ? 'opacity-70' : ''
              }`}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-bold text-slate-100">{job.title}</h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${STATUS_STYLES[job.status]}`}
                  >
                    {STATUS_LABELS[job.status]}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${CONTRACT_STYLES[job.contractType]}`}
                  >
                    {CONTRACT_LABELS[job.contractType]}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-400">
                  {job.company} · {job.location}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {job._count?.applications ?? 0} candidature
                  {(job._count?.applications ?? 0) > 1 ? 's' : ''} · Publiée le{' '}
                  {new Date(job.createdAt).toLocaleDateString('fr-FR')}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <Link
                  to="/recruiter/applications"
                  className="btn-secondary px-3 py-2 text-xs"
                >
                  Candidatures
                </Link>
                <button
                  onClick={() => toggleStatus(job)}
                  className={`px-3 py-2 text-xs font-semibold rounded-xl transition-all duration-200 active:scale-95 ${
                    job.status === 'ACTIVE'
                      ? 'bg-red-500/15 text-red-300 hover:bg-red-500/25'
                      : 'bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                  }`}
                >
                  {job.status === 'ACTIVE' ? 'Clôturer' : 'Rouvrir'}
                </button>
                <button
                  onClick={() => removeJob(job)}
                  className="px-3 py-2 text-xs font-semibold rounded-xl bg-white/5 text-slate-400 transition-colors duration-200 hover:bg-red-500/15 hover:text-red-400"
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

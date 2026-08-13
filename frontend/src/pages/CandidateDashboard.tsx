import { useEffect, useState } from 'react';
import { applicationsApi } from '../api/applications';
import { StatusBadge } from '../components/StatusBadge';
import type { Application } from '../types';

export function CandidateDashboard() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    applicationsApi
      .my()
      .then(setApplications)
      .catch(() => setError('Impossible de charger vos candidatures.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="py-16 text-center text-slate-400">Chargement…</div>;
  }

  if (error) {
    return <div className="py-16 text-center text-red-400">{error}</div>;
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Mes candidatures</h1>
          <p className="text-sm text-slate-400">
            Suivez l’avancement de vos candidatures ({applications.length}).
          </p>
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="card p-12 text-center animate-scale-in">
          <p className="text-lg font-semibold text-slate-200">Aucune candidature pour le moment</p>
          <p className="mt-1 text-sm text-slate-400">
            Parcourez les offres et postulez dès maintenant.
          </p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">Poste</th>
                  <th className="px-5 py-3">Entreprise</th>
                  <th className="px-5 py-3">CV</th>
                  <th className="hidden px-5 py-3 md:table-cell">Localisation</th>
                  <th className="hidden px-5 py-3 sm:table-cell">Date de candidature</th>
                  <th className="px-5 py-3">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {applications.map((app, i) => (
                  <tr
                    key={app.id}
                    className="transition-colors duration-200 animate-fade-in hover:bg-cyan-500/5"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    <td className="px-5 py-4 font-semibold text-slate-100">
                      {app.job.title}
                      <span className="mt-0.5 block text-xs font-normal text-slate-500 sm:hidden">
                        {app.job.company}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-300">{app.job.company}</td>
                    <td className="px-5 py-4">
                      <a
                        href={app.resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                      >
                        Voir le CV ↗
                      </a>
                    </td>
                    <td className="hidden px-5 py-4 text-slate-300 md:table-cell">
                      {app.job.location}
                    </td>
                    <td className="hidden px-5 py-4 text-slate-400 sm:table-cell">
                      {new Date(app.appliedAt).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={app.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

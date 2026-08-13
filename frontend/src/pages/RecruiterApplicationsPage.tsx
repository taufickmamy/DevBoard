import { useEffect, useState } from 'react';
import { applicationsApi } from '../api/applications';
import { StatusBadge } from '../components/StatusBadge';
import type { Application, ApplicationStatus } from '../types';

const STATUSES: ApplicationStatus[] = ['APPLIED', 'INTERVIEW', 'REJECTED', 'ACCEPTED'];

export function RecruiterApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    applicationsApi
      .recruiter()
      .then(setApplications)
      .catch(() => setError('Impossible de charger les candidatures.'))
      .finally(() => setLoading(false));
  }, []);

  const changeStatus = async (id: string, status: ApplicationStatus) => {
    try {
      const updated = await applicationsApi.updateStatus(id, status);
      setApplications((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
    } catch {
      setError('Impossible de mettre à jour le statut.');
    }
  };

  if (loading) {
    return <div className="py-16 text-center text-slate-400">Chargement…</div>;
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Candidatures reçues</h1>
        <p className="text-sm text-slate-400">
          Gérez les candidats de vos offres ({applications.length}).
        </p>
      </div>

      {error && <p className="text-sm font-medium text-red-400 animate-fade-in">{error}</p>}

      {applications.length === 0 ? (
        <div className="card p-12 text-center animate-scale-in">
          <p className="text-lg font-semibold text-slate-200">Aucune candidature reçue</p>
          <p className="mt-1 text-sm text-slate-400">
            Les candidatures à vos offres apparaîtront ici.
          </p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Candidat</th>
                    <th className="px-5 py-3">Poste</th>
                    <th className="px-5 py-3">CV</th>
                    <th className="hidden px-5 py-3 md:table-cell">Date</th>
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
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-100">{app.candidate?.name}</p>
                        <p className="text-xs text-slate-500">{app.candidate?.email}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-200">{app.job.title}</p>
                        <p className="text-xs text-slate-500">{app.job.company}</p>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex flex-wrap gap-2">
                          <a
                            href={app.resumeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                          >
                            Voir le CV ↗
                          </a>
                          {app.coverLetterUrl && (
                            <a
                              href={app.coverLetterUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs font-semibold text-violet-300 hover:text-violet-200"
                            >
                              Lettre de motivation ↗
                            </a>
                          )}
                        </div>
                      </td>
                      <td className="hidden px-5 py-4 text-slate-400 md:table-cell">
                        {new Date(app.appliedAt).toLocaleDateString('fr-FR')}
                      </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <StatusBadge status={app.status} />
                        <select
                          value={app.status}
                          onChange={(e) => changeStatus(app.id, e.target.value as ApplicationStatus)}
                          className="rounded-lg border border-white/10 bg-slate-900 px-2 py-1.5 text-xs text-slate-200 outline-none backdrop-blur transition focus:border-blue-400/60"
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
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

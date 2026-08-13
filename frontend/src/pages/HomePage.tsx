import { useEffect, useState } from 'react';
import { jobsApi } from '../api/jobs';
import { JobCard } from '../components/JobCard';
import { JobFilters, type FiltersState } from '../components/JobFilters';
import type { Job } from '../types';

const EMPTY_FILTERS: FiltersState = {
  search: '',
  contractType: '',
  location: '',
  tag: '',
};

export function HomePage() {
  const [filters, setFilters] = useState<FiltersState>(EMPTY_FILTERS);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      setLoading(true);
      jobsApi
        .list({
          search: filters.search || undefined,
          contractType: filters.contractType || undefined,
          location: filters.location || undefined,
          tags: filters.tag || undefined,
          page,
          limit: 9,
        })
        .then((res) => {
          if (!active) return;
          setJobs(res.data);
          setTotalPages(res.pagination.totalPages);
          setTotal(res.pagination.total);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 250);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [filters, page]);

  return (
    <div className="space-y-8">
      <section className="pt-6 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-cyan-300 shadow-sm backdrop-blur animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
          </span>
          {total > 0 ? `${total} offres disponibles` : 'Nouvelles opportunités chaque jour'}
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl animate-fade-up">
          Trouvez votre prochaine{' '}
          <span className="gradient-text animate-gradient-x">opportunité</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-400 animate-fade-up animate-delay-100">
          CDI, CDD, stages et missions freelance pour les développeurs.
        </p>
      </section>

      <div className="animate-fade-up animate-delay-200">
        <JobFilters
          filters={filters}
          onChange={(next) => {
            setFilters(next);
            setPage(1);
          }}
        />
      </div>

      <p className="text-sm text-slate-400">
        {loading ? 'Chargement…' : `${total} offre${total > 1 ? 's' : ''} trouvée${total > 1 ? 's' : ''}`}
      </p>

      {loading ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-48 rounded-2xl bg-slate-800/60 animate-pulse"
              style={{ animationDelay: `${i * 80}ms` }}
            />
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="card animate-scale-in p-12 text-center">
          <p className="text-lg font-semibold text-slate-200">
            Aucune offre ne correspond à vos filtres
          </p>
          <p className="mt-1 text-sm text-slate-400">
            Essayez d’élargir vos critères de recherche.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job, i) => (
            <div
              key={job.id}
              className="animate-fade-up"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <JobCard job={job} />
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 animate-fade-in">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="btn-secondary"
          >
            ← Précédent
          </button>
          <span className="text-sm text-slate-300">
            Page {page} / {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="btn-secondary"
          >
            Suivant →
          </button>
        </div>
      )}
    </div>
  );
}

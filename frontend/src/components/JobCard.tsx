import { useNavigate } from 'react-router-dom';
import type { ContractType, Job } from '../types';
import { CONTRACT_LABELS } from '../types';

const CONTRACT_STYLES: Record<ContractType, string> = {
  CDI: 'bg-emerald-500/15 text-emerald-300',
  CDD: 'bg-sky-500/15 text-sky-300',
  STAGE: 'bg-violet-500/15 text-violet-300',
  FREELANCE: 'bg-amber-500/15 text-amber-300',
};

export function JobCard({ job }: { job: Job }) {
  const navigate = useNavigate();

  return (
    <article className="card card-hover group relative flex h-full flex-col p-5">
      <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 rounded-t-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-transform duration-300 group-hover:scale-x-100" />

      <div className="mb-2 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-100 transition-colors group-hover:text-cyan-300">
            {job.title}
          </h3>
          <p className="mt-0.5 text-sm text-slate-400">
            {job.company} · {job.location}
          </p>
        </div>
        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold transition-transform duration-200 group-hover:scale-110 ${CONTRACT_STYLES[job.contractType]}`}
        >
          {CONTRACT_LABELS[job.contractType]}
        </span>
      </div>

      <p className="line-clamp-3 text-sm leading-relaxed text-slate-400">
        {job.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {job.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-white/5 px-2 py-0.5 text-xs font-medium text-slate-400 transition-colors group-hover:bg-cyan-500/10 group-hover:text-cyan-300"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4">
        <span className="text-xs text-slate-500">
          Publiée le {new Date(job.createdAt).toLocaleDateString('fr-FR')}
        </span>

        <button
          onClick={() => navigate(`/offres/${job.id}/postuler`)}
          disabled={job.status === 'CLOSED'}
          className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          {job.status === 'CLOSED' ? 'Indisponible' : 'Postuler'}
        </button>
      </div>
    </article>
  );
}

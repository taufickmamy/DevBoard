import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { applicationsApi } from '../api/applications';
import { jobsApi } from '../api/jobs';
import { useAuth } from '../context/AuthContext';
import type { ContractType, Job } from '../types';
import { CONTRACT_LABELS } from '../types';

const CONTRACT_STYLES: Record<ContractType, string> = {
  CDI: 'bg-emerald-500/15 text-emerald-300',
  CDD: 'bg-sky-500/15 text-sky-300',
  STAGE: 'bg-violet-500/15 text-violet-300',
  FREELANCE: 'bg-amber-500/15 text-amber-300',
};

const ACCEPTED_FILES = '.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document';

export function ApplyPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const resumeInputRef = useRef<HTMLInputElement>(null);
  const letterInputRef = useRef<HTMLInputElement>(null);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [letterFile, setLetterFile] = useState<File | null>(null);
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!id) return;
    let active = true;
    jobsApi
      .get(id)
      .then((res) => {
        if (active) setJob(res);
      })
      .catch(() => {
        if (active) setNotFound(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const pickFile = (e: ChangeEvent<HTMLInputElement>, type: 'resume' | 'letter') => {
    const file = e.target.files?.[0] ?? null;
    setError('');
    if (type === 'resume') setResumeFile(file);
    else setLetterFile(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!id) return;
    setError('');
    setSubmitting(true);
    try {
      await applicationsApi.create(id, resumeFile!, letterFile ?? undefined);
      setSuccess(true);
    } catch (err: any) {
      const message = err.response?.data?.message;
      setError(Array.isArray(message) ? message[0] : message ?? 'Impossible de postuler à cette offre.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="py-16 text-center text-slate-400">Chargement…</div>;
  }

  if (notFound || !job) {
    return (
      <div className="mx-auto mt-10 max-w-lg text-center animate-fade-in">
        <div className="card p-10">
          <p className="text-lg font-semibold text-slate-200">Offre introuvable</p>
          <p className="mt-1 text-sm text-slate-400">
            Cette offre n’existe plus ou a été supprimée.
          </p>
          <Link to="/offres" className="btn-primary mt-6 inline-flex">
            Retour aux offres
          </Link>
        </div>
      </div>
    );
  }

  const jobCard = (
    <div className="card p-5 animate-fade-up">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-100">{job.title}</h2>
          <p className="mt-0.5 text-sm text-slate-400">
            {job.company} · {job.location}
          </p>
        </div>
        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${CONTRACT_STYLES[job.contractType]}`}
        >
          {CONTRACT_LABELS[job.contractType]}
        </span>
      </div>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-400">{job.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {job.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-white/5 px-2 py-0.5 text-xs font-medium text-slate-400"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );

  if (job.status === 'CLOSED') {
    return (
      <div className="mx-auto mt-10 max-w-lg text-center animate-fade-in">
        <div className="card relative overflow-hidden p-10">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 via-orange-500 to-red-500" />
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-red-500/15 text-2xl">
            🚫
          </div>
          <p className="text-lg font-semibold text-slate-100">Offre indisponible</p>
          <p className="mt-1 text-sm text-slate-400">
            Le recruteur a clôturé les candidatures pour cette offre. Elle n’est plus
            disponible dans la liste des offres.
          </p>
          <Link to="/offres" className="btn-primary mt-6 inline-flex">
            Voir les offres disponibles
          </Link>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto mt-8 max-w-xl space-y-6 animate-fade-in">
        <h1 className="text-2xl font-bold text-white">Postuler à cette offre</h1>
        {jobCard}
        <div className="card p-8 text-center">
          <p className="text-lg font-semibold text-slate-200">Connectez-vous pour postuler</p>
          <p className="mt-1 text-sm text-slate-400">
            Créez un compte candidat gratuitement ou connectez-vous pour envoyer votre candidature.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Link
              to="/login"
              state={{ from: { pathname: location.pathname } }}
              className="btn-primary"
            >
              Se connecter
            </Link>
            <Link
              to="/register"
              state={{ from: { pathname: location.pathname } }}
              className="btn-secondary"
            >
              Créer un compte
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (user.role === 'RECRUITER') {
    return (
      <div className="mx-auto mt-10 max-w-lg text-center animate-fade-in">
        <div className="card p-10">
          <p className="text-lg font-semibold text-slate-200">Réservé aux candidats</p>
          <p className="mt-1 text-sm text-slate-400">
            Seuls les comptes candidats peuvent postuler à une offre.
          </p>
          <Link to="/offres" className="btn-primary mt-6 inline-flex">
            Retour aux offres
          </Link>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="mx-auto mt-10 max-w-lg text-center animate-scale-in">
        <div className="card p-10">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-emerald-500/15 text-2xl text-emerald-300">
            ✓
          </div>
          <p className="text-lg font-semibold text-slate-100">Candidature envoyée !</p>
          <p className="mt-1 text-sm text-slate-400">
            Votre candidature pour « {job.title} » a bien été transmise au recruteur.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Link to="/dashboard" className="btn-primary">
              Voir mes candidatures
            </Link>
            <Link to="/offres" className="btn-secondary">
              Parcourir d’autres offres
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto mt-6 max-w-xl space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-bold text-white">Postuler à cette offre</h1>
        <p className="mt-1 text-sm text-slate-400">
          Ajoutez votre CV et, si vous le souhaitez, votre lettre de candidature.
        </p>
      </div>

      {jobCard}

      <form onSubmit={handleSubmit} className="card relative space-y-5 overflow-hidden p-6">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500" />

        <div>
          <label className="label">CV (PDF)</label>
          <input
            ref={resumeInputRef}
            type="file"
            accept={ACCEPTED_FILES}
            className="hidden"
            onChange={(e) => pickFile(e, 'resume')}
          />
          <button
            type="button"
            onClick={() => resumeInputRef.current?.click()}
            className={`flex w-full items-center justify-between gap-3 rounded-xl border-2 border-dashed px-4 py-4 text-sm transition-all duration-200 ${
              resumeFile
                ? 'border-cyan-400/60 bg-cyan-500/10 text-cyan-200'
                : 'border-white/15 bg-white/5 text-slate-400 hover:border-cyan-400/40 hover:bg-white/10'
            }`}
          >
            <span className="flex items-center gap-2 font-medium">
              {resumeFile ? (
                <>
                  <span className="text-emerald-300">✓</span>
                  {resumeFile.name}
                </>
              ) : (
                <>📄 Ajouter mon CV</>
              )}
            </span>
            <span className="shrink-0 text-xs text-slate-500">PDF · 5 Mo max</span>
          </button>
        </div>

        <div>
          <label className="label">
            Lettre de candidature <span className="text-slate-500">(optionnel)</span>
          </label>
          <input
            ref={letterInputRef}
            type="file"
            accept={ACCEPTED_FILES}
            className="hidden"
            onChange={(e) => pickFile(e, 'letter')}
          />
          <button
            type="button"
            onClick={() => letterInputRef.current?.click()}
            className={`flex w-full items-center justify-between gap-3 rounded-xl border-2 border-dashed px-4 py-4 text-sm transition-all duration-200 ${
              letterFile
                ? 'border-cyan-400/60 bg-cyan-500/10 text-cyan-200'
                : 'border-white/15 bg-white/5 text-slate-400 hover:border-cyan-400/40 hover:bg-white/10'
            }`}
          >
            <span className="flex items-center gap-2 font-medium">
              {letterFile ? (
                <>
                  <span className="text-emerald-300">✓</span>
                  {letterFile.name}
                </>
              ) : (
                <>📝 Ajouter ma lettre de motivation</>
              )}
            </span>
            <span className="shrink-0 text-xs text-slate-500">PDF · DOC · DOCX</span>
          </button>
        </div>

        {error && <p className="text-sm font-medium text-red-400 animate-fade-in">{error}</p>}

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={submitting || !resumeFile}
            className="btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting ? 'Envoi…' : 'Envoyer ma candidature'}
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn-secondary"
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}

import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { jobsApi } from '../api/jobs';
import type { ContractType } from '../types';
import { CONTRACT_LABELS } from '../types';

const CONTRACTS: ContractType[] = ['CDI', 'CDD', 'STAGE', 'FREELANCE'];

export function CreateJobPage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [contractType, setContractType] = useState<ContractType>('CDI');
  const [tagsInput, setTagsInput] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await jobsApi.create({
        title,
        description,
        company,
        location,
        contractType,
        tags: tagsInput
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      });
      navigate('/offres', { replace: true });
    } catch (err: any) {
      const message = err.response?.data?.message;
      setError(Array.isArray(message) ? message[0] : message ?? 'Impossible de publier l’offre.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto mt-6 max-w-2xl animate-fade-up">
      <h1 className="text-2xl font-bold text-white">Publier une offre</h1>
      <p className="mt-1 text-sm text-slate-400">
        Renseignez les détails du poste. Elle sera visible immédiatement par les candidats.
      </p>

      <form onSubmit={handleSubmit} className="card relative mt-6 space-y-5 overflow-hidden p-6">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500" />
        <div>
          <label className="label">Titre du poste</label>
          <input
            type="text"
            required
            minLength={3}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Développeur Full-Stack (React / Node.js)"
            className="input"
          />
        </div>

        <div>
          <label className="label">Description</label>
          <textarea
            required
            minLength={20}
            rows={6}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Décrivez la mission, les technologies et le profil recherché…"
            className="input resize-y"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Entreprise</label>
            <input
              type="text"
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="TechNova"
              className="input"
            />
          </div>
          <div>
            <label className="label">Localisation</label>
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Paris (hybride), Remote…"
              className="input"
            />
          </div>
        </div>

        <div>
          <label className="label">Type de contrat</label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {CONTRACTS.map((contract) => (
              <button
                key={contract}
                type="button"
                onClick={() => setContractType(contract)}
                className={`rounded-xl border px-3 py-2 text-sm font-semibold transition-all duration-200 active:scale-95 ${
                  contractType === contract
                    ? 'border-transparent bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-md shadow-blue-500/30'
                    : 'border-white/10 bg-white/5 text-slate-400 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10 hover:text-slate-200'
                }`}
              >
                {CONTRACT_LABELS[contract]}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="label">Technologies (séparées par des virgules)</label>
          <input
            type="text"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            placeholder="react, typescript, node.js"
            className="input"
          />
        </div>

        {error && <p className="text-sm font-medium text-red-400">{error}</p>}

        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? 'Publication…' : 'Publier l’offre'}
        </button>
      </form>
    </div>
  );
}

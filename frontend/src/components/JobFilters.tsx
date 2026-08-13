import { useState } from 'react';
import type { ContractType } from '../types';
import { CONTRACT_LABELS } from '../types';

export interface FiltersState {
  search: string;
  contractType: ContractType | '';
  location: string;
  tag: string;
}

interface JobFiltersProps {
  filters: FiltersState;
  onChange: (filters: FiltersState) => void;
}

const CONTRACTS: ContractType[] = ['CDI', 'CDD', 'STAGE', 'FREELANCE'];

export function JobFilters({ filters, onChange }: JobFiltersProps) {
  const [activeTag, setActiveTag] = useState('');
  const popularTags = ['react', 'typescript', 'node.js', 'python', 'flutter', 'devops'];

  const update = (patch: Partial<FiltersState>) => {
    onChange({ ...filters, ...patch });
  };

  const toggleContract = (contract: ContractType) => {
    update({ contractType: filters.contractType === contract ? '' : contract });
  };

  const toggleTag = (tag: string) => {
    const next = activeTag === tag ? '' : tag;
    setActiveTag(next);
    update({ tag: next });
  };

  const clearAll = () => {
    setActiveTag('');
    onChange({ search: '', contractType: '', location: '', tag: '' });
  };

  const hasFilters = Boolean(
    filters.search || filters.contractType || filters.location || filters.tag,
  );

  return (
    <div className="card space-y-4 p-5">
      <div className="grid gap-3 md:grid-cols-[1fr_1fr_auto]">
        <input
          type="search"
          value={filters.search}
          onChange={(e) => update({ search: e.target.value })}
          placeholder="Rechercher un poste, une entreprise, une techno…"
          className="input"
        />
        <input
          type="search"
          value={filters.location}
          onChange={(e) => update({ location: e.target.value })}
          placeholder="Localisation (Paris, Remote…)"
          className="input"
        />
        <button
          onClick={clearAll}
          className={`btn-secondary ${hasFilters ? '' : 'invisible'}`}
        >
          Réinitialiser
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Contrat
        </span>
        {CONTRACTS.map((contract) => {
          const active = filters.contractType === contract;
          return (
            <button
              key={contract}
              onClick={() => toggleContract(contract)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-200 active:scale-90 ${
                active
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-md shadow-blue-500/30 scale-105'
                  : 'bg-white/5 text-slate-400 hover:-translate-y-0.5 hover:bg-white/10 hover:text-slate-200'
              }`}
            >
              {CONTRACT_LABELS[contract]}
            </button>
          );
        })}

        <span className="mx-1 hidden h-4 w-px bg-white/10 sm:block" />

        <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Technos
        </span>
        {popularTags.map((tag) => {
          const active = activeTag === tag;
          return (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-200 active:scale-90 ${
                active
                  ? 'bg-white text-slate-900 shadow-md shadow-white/20 scale-105'
                  : 'bg-white/5 text-slate-400 hover:-translate-y-0.5 hover:bg-white/10 hover:text-slate-200'
              }`}
            >
              #{tag}
            </button>
          );
        })}
      </div>
    </div>
  );
}

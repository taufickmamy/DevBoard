import type { ApplicationStatus } from '../types';

const STYLES: Record<ApplicationStatus, string> = {
  APPLIED: 'bg-blue-500/15 text-blue-300 ring-blue-400/30',
  INTERVIEW: 'bg-yellow-500/15 text-yellow-300 ring-yellow-400/30',
  ACCEPTED: 'bg-green-500/15 text-green-300 ring-green-400/30',
  REJECTED: 'bg-red-500/15 text-red-300 ring-red-400/30',
};

const LABELS: Record<ApplicationStatus, string> = {
  APPLIED: 'Candidature envoyée',
  INTERVIEW: 'Entretien',
  ACCEPTED: 'Acceptée',
  REJECTED: 'Refusée',
};

const DOT_COLORS: Record<ApplicationStatus, string> = {
  APPLIED: 'bg-blue-400',
  INTERVIEW: 'bg-yellow-400',
  ACCEPTED: 'bg-green-400',
  REJECTED: 'bg-red-400',
};

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 animate-scale-in ${STYLES[status]}`}
    >
      <span className={`relative flex h-1.5 w-1.5`}>
        <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${DOT_COLORS[status]}`} />
        <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${DOT_COLORS[status]}`} />
      </span>
      {LABELS[status]}
    </span>
  );
}

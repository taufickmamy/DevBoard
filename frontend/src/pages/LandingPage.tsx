import { Link } from 'react-router-dom';

const FEATURES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
        />
      </svg>
    ),
    title: 'Recherche ciblée',
    description:
      'Filtrez par type de contrat, localisation et technologies pour trouver l’offre qui vous correspond vraiment.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
        />
      </svg>
    ),
    title: 'Suivi en temps réel',
    description:
      'Suivez l’état de vos candidatures : envoyée, entretien, acceptée ou refusée, le tout depuis votre tableau de bord.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
        />
      </svg>
    ),
    title: 'Gestion pour recruteurs',
    description:
      'Publiez vos offres et pilotez les candidatures reçues grâce à des statuts simples et un pipeline clair.',
  },
];

const STATS = [
  { value: '100%', label: 'Dev-focused' },
  { value: '4', label: 'Types de contrat' },
  { value: '24/7', label: 'Disponible' },
];

export function LandingPage() {
  return (
    <div className="relative">
      <div className="space-y-16 py-6">
        <section className="pt-16 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-cyan-300 shadow-sm backdrop-blur animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            La plateforme des développeurs
          </div>

          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl animate-fade-up">
            Votre prochaine{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient-x">
              opportunité
            </span>
            <br />
            vous attend ici
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-300 animate-fade-up animate-delay-100">
            DevBoard connecte les développeurs aux meilleures opportunités : CDI, CDD, stages et
            missions freelance.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 animate-fade-up animate-delay-200">
            <Link to="/register" className="btn-primary px-6 py-3 text-base">
              Créer mon compte
            </Link>
            <Link to="/offres" className="btn-secondary px-6 py-3 text-base">
              Voir les offres
            </Link>
          </div>

          <p className="mt-4 text-sm text-slate-400 animate-fade-up animate-delay-300">
            Déjà inscrit ?{' '}
            <Link to="/login" className="font-semibold text-cyan-300 hover:text-cyan-200">
              Se connecter
            </Link>
          </p>
        </section>

        <section className="grid gap-5 md:grid-cols-3 animate-fade-up animate-delay-300">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="card card-hover group p-6">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/30 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-100">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{feature.description}</p>
            </div>
          ))}
        </section>

        <section className="card overflow-hidden p-8 text-center sm:p-10 animate-fade-up animate-delay-400">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Prêt à passer à la vitesse supérieure&nbsp;?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-slate-400">
            Créez un compte gratuitement et accédez immédiatement aux offres qui vous correspondent.
          </p>
          <div className="mt-6 flex items-center justify-center gap-8">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-3xl font-extrabold text-transparent">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/register" className="btn-primary px-6 py-3 text-base">
              S’inscrire gratuitement
            </Link>
            <Link to="/login" className="btn-secondary px-6 py-3 text-base">
              J’ai déjà un compte
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

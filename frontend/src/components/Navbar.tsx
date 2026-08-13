import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `relative text-sm transition-colors duration-200 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:rounded-full after:bg-gradient-to-r after:from-cyan-400 after:to-blue-500 after:transition-all after:duration-300 ${
    isActive
      ? 'font-semibold text-cyan-300 after:w-full'
      : 'text-slate-400 after:w-0 hover:text-slate-100 hover:after:w-full'
  }`;

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 glass shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          to="/"
          className="group flex items-center gap-2 text-xl font-extrabold tracking-tight"
        >
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-sm text-white shadow-md shadow-blue-500/30 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
            &lt;/&gt;
          </span>
          <span className="gradient-text">Dev</span>
          <span className="text-white">Board</span>
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6">
          <NavLink to="/offres" className={navLinkClass}>
            Offres
          </NavLink>

          {user?.role === 'CANDIDATE' && (
            <NavLink to="/dashboard" className={navLinkClass}>
              Mes candidatures
            </NavLink>
          )}

          {user?.role === 'RECRUITER' && (
            <>
              <NavLink to="/jobs/mes-offres" className={navLinkClass}>
                Mes offres
              </NavLink>
              <NavLink to="/jobs/new" className={navLinkClass}>
                Publier une offre
              </NavLink>
              <NavLink to="/recruiter/applications" className={navLinkClass}>
                Candidatures reçues
              </NavLink>
            </>
          )}

          {!user ? (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="rounded-xl px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                Connexion
              </Link>
              <Link to="/register" className="btn-primary px-4 py-2">
                Créer un compte
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/profile"
                className="group flex items-center gap-2 text-sm font-medium text-slate-200 transition-colors hover:text-white"
                title="Mon profil"
              >
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="h-7 w-7 rounded-full object-cover ring-2 ring-cyan-400/30 transition-transform duration-200 group-hover:scale-110"
                  />
                ) : (
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-xs font-bold text-white transition-transform duration-200 group-hover:scale-110">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                )}
                <span className="hidden sm:inline">{user.name}</span>
              </Link>
              <button
                onClick={logout}
                className="rounded-xl px-3 py-2 text-sm text-slate-400 transition-colors hover:bg-red-500/10 hover:text-red-400"
              >
                Déconnexion
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

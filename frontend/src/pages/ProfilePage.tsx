import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { usersApi } from '../api/users';

const ACCEPTED_IMAGES = '.png,.jpg,.jpeg,.gif,.webp,image/png,image/jpeg,image/gif,image/webp';

export function ProfilePage() {
  const { user, updateUser } = useAuth();
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(user?.name ?? '');
  const [avatar, setAvatar] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>(user?.avatarUrl ?? '');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setName(user?.name ?? '');
    setPreview(user?.avatarUrl ?? '');
  }, [user]);

  const pickAvatar = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setError('');
    setSaved(false);
    if (file) {
      setAvatar(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSaved(false);
    setSaving(true);
    try {
      const updated = await usersApi.updateProfile(name.trim(), avatar ?? undefined);
      updateUser(updated);
      setAvatar(null);
      setSaved(true);
    } catch (err: any) {
      const message = err.response?.data?.message;
      setError(Array.isArray(message) ? message[0] : message ?? 'Impossible de modifier le profil.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto mt-6 max-w-lg space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-bold text-white">Mon profil</h1>
        <p className="mt-1 text-sm text-slate-400">
          Gérez votre photo de profil et votre identité.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card relative space-y-6 overflow-hidden p-6">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500" />

        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            {preview ? (
              <img
                src={preview}
                alt="Photo de profil"
                className="h-28 w-28 rounded-full object-cover ring-4 ring-cyan-400/20"
              />
            ) : (
              <div className="grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-4xl font-bold text-white">
                {user?.name.charAt(0).toUpperCase()}
              </div>
            )}
            <button
              type="button"
              onClick={() => avatarInputRef.current?.click()}
              className="absolute -bottom-1 -right-1 grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-sm text-white shadow-lg shadow-blue-500/30 transition-transform duration-200 hover:scale-110 active:scale-95"
              title="Changer la photo"
            >
              📷
            </button>
          </div>
          <input
            ref={avatarInputRef}
            type="file"
            accept={ACCEPTED_IMAGES}
            className="hidden"
            onChange={pickAvatar}
          />
          <p className="text-xs text-slate-500">PNG, JPG, GIF ou WEBP · 5 Mo max</p>
        </div>

        <div>
          <label className="label">Nom complet</label>
          <input
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setSaved(false);
            }}
            placeholder="Jane Doe"
            className="input"
          />
        </div>

        <div>
          <label className="label">Email</label>
          <input
            type="email"
            value={user?.email ?? ''}
            disabled
            className="input cursor-not-allowed opacity-60"
          />
        </div>

        <div>
          <label className="label">Rôle</label>
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
              user?.role === 'RECRUITER'
                ? 'bg-violet-500/15 text-violet-300'
                : 'bg-cyan-500/15 text-cyan-300'
            }`}
          >
            {user?.role === 'RECRUITER' ? 'Recruteur' : 'Candidat(e)'}
          </span>
        </div>

        {error && <p className="text-sm font-medium text-red-400 animate-fade-in">{error}</p>}
        {saved && (
          <p className="text-sm font-medium text-emerald-300 animate-fade-in">
            ✓ Profil mis à jour avec succès.
          </p>
        )}

        <button type="submit" disabled={saving} className="btn-primary w-full">
          {saving ? 'Enregistrement…' : 'Enregistrer mes modifications'}
        </button>
      </form>
    </div>
  );
}

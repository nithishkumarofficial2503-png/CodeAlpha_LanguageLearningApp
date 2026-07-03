import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { getUserProfile, updateUserProfile } from '../../services/firestoreService.js';

export default function SettingsPage() {
  const { currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [settings, setSettings] = useState({ theme: 'dark', fontSize: 'normal', notifications: true, animations: true });
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (!currentUser) return;
    getUserProfile(currentUser.uid).then((data) => {
      setProfile(data);
      setSettings(data?.preferences || settings);
    });
  }, [currentUser]);

  async function handleSave() {
    setStatus('Saving settings...');
    await updateUserProfile(currentUser.uid, { preferences: settings });
    setStatus('Settings saved successfully.');
    setTimeout(() => setStatus(''), 2200);
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-8 shadow-soft">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Settings</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">Customize your LinguaGlow experience.</h1>
        <div className="mt-8 grid gap-6">
          <div className="rounded-[1.75rem] bg-slate-950/90 p-6">
            <p className="text-sm font-semibold text-slate-200">Theme</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {['dark', 'light'].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSettings((prev) => ({ ...prev, theme: option }))}
                  className={`rounded-3xl px-5 py-3 text-sm font-medium transition ${settings.theme === option ? 'bg-cyan-500/15 text-cyan-200' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[1.75rem] bg-slate-950/90 p-6">
            <p className="text-sm font-semibold text-slate-200">Font size</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {['small', 'normal', 'large'].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSettings((prev) => ({ ...prev, fontSize: option }))}
                  className={`rounded-3xl px-5 py-3 text-sm font-medium transition ${settings.fontSize === option ? 'bg-cyan-500/15 text-cyan-200' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[1.75rem] bg-slate-950/90 p-6">
            <p className="text-sm font-semibold text-slate-200">Preferences</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                { name: 'notifications', label: 'Enable notifications' },
                { name: 'animations', label: 'Smooth animations' }
              ].map((item) => (
                <label key={item.name} className="inline-flex items-center gap-3 rounded-3xl border border-slate-800/80 bg-slate-900/90 px-4 py-4">
                  <input
                    type="checkbox"
                    checked={settings[item.name]}
                    onChange={(e) => setSettings((prev) => ({ ...prev, [item.name]: e.target.checked }))}
                    className="h-5 w-5 rounded border-slate-700 bg-slate-950 text-cyan-400"
                  />
                  <span className="text-sm text-slate-200">{item.label}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="w-fit rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-7 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
          >
            Save preferences
          </button>
          {status && <p className="text-sm text-cyan-300">{status}</p>}
        </div>
      </div>
    </main>
  );
}

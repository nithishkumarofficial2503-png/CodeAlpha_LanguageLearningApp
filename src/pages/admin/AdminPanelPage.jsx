import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { fetchCollection, deleteDocument } from '../../services/firestoreService.js';

export default function AdminPanelPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchCollection('users').then(setUsers);
  }, []);

  async function removeUser(id) {
    await deleteDocument('users', id);
    setUsers((prev) => prev.filter((user) => user.id !== id));
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-8 shadow-soft"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Admin panel</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Manage users, lessons, and content.</h1>
          </div>
        </div>

        <div className="mt-10 grid gap-6">
          <div className="rounded-[2rem] border border-slate-800/80 bg-slate-950/90 p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Users</p>
            <div className="mt-6 space-y-4">
              {users.length === 0 ? (
                <p className="text-slate-400">No users available yet.</p>
              ) : (
                users.map((user) => (
                  <div key={user.id} className="flex flex-col gap-3 rounded-3xl border border-slate-800/80 bg-slate-900/80 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold text-white">{user.displayName || 'Learner'}</p>
                      <p className="text-sm text-slate-400">{user.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeUser(user.id)}
                      className="rounded-full bg-red-500/10 px-4 py-2 text-sm text-red-200 transition hover:bg-red-500/20"
                    >
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </motion.section>
    </main>
  );
}

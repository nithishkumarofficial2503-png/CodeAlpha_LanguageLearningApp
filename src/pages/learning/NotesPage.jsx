import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { addDocument, fetchCollection } from '../../services/firestoreService.js';

export default function NotesPage() {
  const { currentUser } = useAuth();
  const [note, setNote] = useState('');
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    if (!currentUser) return;
    fetchCollection('notes', { field: 'userId', operator: '==', value: currentUser.uid }).then(setNotes);
  }, [currentUser]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!note.trim()) return;
    const newNote = { userId: currentUser.uid, content: note.trim(), createdAt: new Date() };
    await addDocument('notes', newNote);
    setNotes((prev) => [newNote, ...prev]);
    setNote('');
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8">
        <section className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-8 shadow-soft">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Notes</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">Capture ideas and bookmark lesson highlights.</h1>
          <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={5}
              className="w-full rounded-[1.5rem] border border-slate-700/80 bg-slate-950/90 px-5 py-4 text-slate-100 outline-none focus:border-cyan-400"
              placeholder="Write something useful from your lesson..."
            />
            <button type="submit" className="w-full rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110">
              Save note
            </button>
          </form>
        </section>

        <section className="grid gap-4">
          {notes.length === 0 ? (
            <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-8 shadow-soft text-slate-400">
              You have no notes yet. Create one to keep track of new words and grammar tips.
            </div>
          ) : (
            notes.map((item, index) => (
              <article key={`${item.createdAt?.toString() || index}`} className="rounded-[2rem] border border-slate-800/80 bg-slate-900/80 p-6 shadow-soft">
                <p className="text-slate-200">{item.content}</p>
              </article>
            ))
          )}
        </section>
      </div>
    </main>
  );
}

// src/components/nurse/AddNoteModal.jsx
import React, { useEffect, useState } from 'react';

function _notesKey(id) { return `patient-notes-${id}`; }
function _readNotes(id) {
  try {
    const raw = localStorage.getItem(_notesKey(id));
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}
function _writeNotes(id, notes) {
  try {
    localStorage.setItem(_notesKey(id), JSON.stringify(notes));
  } catch {}
}

export default function AddNoteModal({ patient, open, onClose, onSaved }) {
  const [text, setText] = useState('');
  const [author, setAuthor] = useState('Nurse Joy');
  const [saving, setSaving] = useState(false);
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    if (open && patient) {
      setNotes(_readNotes(patient.id));
      setText('');
    }
  }, [open, patient]);

  if (!open || !patient) return null;

  async function handleSave(e) {
    e.preventDefault();
    if (!text.trim()) return alert('Please enter a note.');
    setSaving(true);
    await new Promise((r) => setTimeout(r, 300));
    const newNote = { id: `n-${Date.now()}`, text: text.trim(), author, when: new Date().toISOString() };
    const next = [newNote, ...notes];
    _writeNotes(patient.id, next);
    setNotes(next);
    setText('');
    setSaving(false);
    onSaved?.(newNote);
  }

  return (
    <>
      <div className={`slide-overlay ${open ? 'open' : ''}`} onClick={onClose} />
      <aside className={`slide-panel bg-white dark:bg-slate-800 rounded-l-xl p-6 ${open ? 'open' : ''}`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-lg font-semibold">Add Note — {patient.name}</div>
            <div className="text-xs text-slate-500">Notes are saved locally (mock)</div>
          </div>
          <div>
            <button onClick={onClose} className="text-sm px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700">Close</button>
          </div>
        </div>

        <form onSubmit={handleSave} className="flex-1 flex flex-col">
          <label className="block mb-2">
            <span className="text-sm">Author</span>
            <input value={author} onChange={(e) => setAuthor(e.target.value)} className="mt-1 block w-full rounded border px-3 py-2" />
          </label>

          <label className="block mb-3 flex-1">
            <span className="text-sm">Note</span>
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows={6}
              className="mt-1 block w-full rounded border px-3 py-2" />
          </label>

          <div className="flex gap-2">
            <button type="submit" disabled={saving} className="px-3 py-2 rounded bg-indigo-600 text-white">{saving ? 'Saving…' : 'Save note'}</button>
            <button type="button" onClick={() => { setText(''); }} className="px-3 py-2 rounded border">Clear</button>
          </div>

          <div className="mt-6 overflow-auto">
            <h4 className="text-sm font-semibold mb-2">Recent notes</h4>
            <div className="space-y-3">
              {notes.length === 0 && <div className="text-sm text-slate-500">No notes yet</div>}
              {notes.map((n) => (
                <div key={n.id} className="p-3 rounded border bg-slate-50 dark:bg-slate-900/40">
                  <div className="flex justify-between items-start">
                    <div className="text-sm font-medium">{n.author}</div>
                    <div className="text-xs text-slate-400">{new Date(n.when).toLocaleString()}</div>
                  </div>
                  <div className="mt-1 text-sm text-slate-600">{n.text}</div>
                </div>
              ))}
            </div>
          </div>
        </form>
      </aside>
    </>
  );
}

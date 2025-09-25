import React, { useEffect, useState } from 'react';

export default function RecordMedModal({ patient, open, onClose, onSaved }) {
  const [dose, setDose] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => { if (open) { setDose(''); setNotes(''); } }, [open]);

  if (!open) return null;

  async function handleSave() {
    setSaving(true);
    try {
      await new Promise((r) => setTimeout(r, 500));
      onSaved?.(patient, { dose, notes });
      onClose();
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e);
      alert('Failed to save (mock).');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl">
        <h3 className="text-lg font-semibold mb-2">Record medication — {patient?.name}</h3>
        <label className="block mb-2">
          <span className="text-sm">Dose</span>
          <input value={dose} onChange={(e) => setDose(e.target.value)} className="mt-1 block w-full rounded border px-3 py-2" />
        </label>
        <label className="block mb-4">
          <span className="text-sm">Notes</span>
          <textarea rows="3" value={notes} onChange={(e) => setNotes(e.target.value)} className="mt-1 block w-full rounded border px-3 py-2" />
        </label>
        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-3 py-1 rounded border">Cancel</button>
          <button disabled={saving} onClick={handleSave} className="px-3 py-1 rounded bg-emerald-600 text-white">{saving ? 'Saving…' : 'Save'}</button>
        </div>
      </div>
    </div>
  );
}

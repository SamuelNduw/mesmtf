// Utility functions for patient notes in localStorage
export function _notesKey(id) {
  return `patient-notes-${id}`;
}

export function readNotes(id) {
  try {
    const raw = localStorage.getItem(_notesKey(id));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

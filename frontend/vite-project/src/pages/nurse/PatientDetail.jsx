// src/pages/nurse/PatientDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import { PATIENTS } from '../../data/mock';
import AddNoteModal from '../../components/nurse/AddNoteModel';

function PrescriptionHTML(patient, items = []) {
  const now = new Date().toLocaleString();
  return `
  <html>
    <head>
      <meta charset="utf-8"/>
      <title>Prescription - ${patient.name}</title>
      <style>
        body{ font-family: Arial, Helvetica, sans-serif; padding:24px; color:#0f172a }
        .header { display:flex; justify-content:space-between; align-items:center; margin-bottom:16px }
        .clinic { font-size:18px; font-weight:700; color:#2563eb }
        .meta { text-align:right; font-size:12px; color:#475569 }
        .section { margin-top:12px; border-top:1px dashed #e6e9ef; padding-top:12px }
        .med { margin-bottom:8px }
        .footer { margin-top:24px; font-size:12px; color:#6b7280 }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="clinic">MESMTF • Ministry of Health</div>
        <div class="meta">Issued: ${now}</div>
      </div>

      <div><strong>Patient:</strong> ${patient.name} • Room ${patient.room} • Age ${patient.age}</div>

      <div class="section">
        <h3>Medications</h3>
        ${items.map((m) => `<div class="med"><strong>${m.name}</strong> — ${m.dose} — ${m.instructions || ''}</div>`).join('')}
        ${items.length === 0 ? '<div class="text-muted">No medications listed (mock)</div>' : ''}
      </div>

      <div class="footer">Prescriber: Dr. Lee — Contact: hospital ext. 1234</div>
    </body>
  </html>
  `;
}

export default function PatientDetailWrapper({ theme, onToggleTheme }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white">
      <Header onToggleTheme={onToggleTheme} theme={theme} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <PatientDetail />
        </main>
      </div>
    </div>
  );
}

// import note utilities from a separate file
import { _notesKey, readNotes } from '../../utils/noteUtils';

function PatientDetail() {
  const { id } = useParams();
  const patient = PATIENTS.find((p) => p.id === id);
  const [notes, setNotes] = useState([]);
  const [noteOpen, setNoteOpen] = useState(false);

  useEffect(() => {
    if (patient) setNotes(readNotes(patient.id));
  }, [patient]);

  if (!patient) return <div className="p-6">Patient not found</div>;

  function handleSaved(newNote) {
    setNotes((s) => [newNote, ...s]);
  }

  function openPrescriptionPreview() {
    const meds = []; // in future: wire real meds; mock empty for now
    const html = PrescriptionHTML(patient, meds);
    const w = window.open('', '_blank', 'width=800,height=900,scrollbars=yes');
    w.document.open();
    w.document.write(html);
    w.document.close();
    // automatically open print dialog for convenience
    setTimeout(() => w.print(), 400);
  }

  function downloadPrescriptionPDF() {
    // For cross-browser consistency: open print dialog; user selects "Save as PDF"
    openPrescriptionPreview();
  }

  const statusColor = patient.status === 'Critical' ? 'bg-red-600' : patient.status === 'Observation' ? 'bg-yellow-600' : 'bg-emerald-600';

  return (
    <div className="p-6">
      {/* header / breadcrumb */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <nav className="text-sm text-slate-500 mb-2">
            <Link to="/nurse/dashboard" className="hover:underline">Dashboard</Link>
            <span className="mx-2">/</span>
            <span className="text-slate-700 dark:text-slate-300">{patient.name}</span>
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-indigo-600 text-white flex items-center justify-center text-lg font-semibold">
                {patient.name.split(' ').map(n => n[0]).slice(0,2).join('')}
              </div>
              <div>
                <h1 className="text-2xl font-semibold">{patient.name}</h1>
                <div className="text-sm text-slate-500">Room {patient.room} • Age {patient.age}</div>
              </div>
            </div>

            <div className="ml-4">
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statusColor} text-white`}>{patient.status}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => setNoteOpen(true)} className="px-3 py-2 rounded bg-indigo-600 text-white">Add Note</button>
          <button onClick={openPrescriptionPreview} className="px-3 py-2 rounded bg-emerald-600 text-white">Print Prescription</button>
          <button onClick={downloadPrescriptionPDF} className="px-3 py-2 rounded border">Download (PDF)</button>
          <Link to="/nurse/dashboard" className="px-3 py-2 rounded bg-slate-100 dark:bg-slate-700">Back</Link>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <section className="col-span-2 bg-white dark:bg-slate-800 rounded-xl p-6 shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Medical Records</h3>
            <div className="text-sm text-slate-400">— mock data —</div>
          </div>

          <div className="space-y-4">
            <div className="border rounded-lg p-4 bg-slate-50 dark:bg-slate-900/40">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-sm font-medium">2025-09-20 — Vitals spike</div>
                  <div className="text-xs text-slate-500 mt-1">Observation advised — increased monitoring</div>
                </div>
                <div className="text-xs text-slate-400">Dr. Lee</div>
              </div>
            </div>
            {/* notes list */}
            <div className="mt-6">
              <h4 className="text-sm font-medium mb-3">Nursing Notes</h4>
              <div className="space-y-3">
                {notes.length === 0 && <div className="text-sm text-slate-500">No notes yet — click Add Note</div>}
                {notes.map((n) => (
                  <div key={n.id} className="p-3 rounded border bg-slate-50 dark:bg-slate-900/40">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-sm font-medium">{n.author}</div>
                        <div className="text-xs text-slate-400 mt-1">{new Date(n.when).toLocaleString()}</div>
                      </div>
                    </div>
                    <div className="mt-2 text-sm text-slate-600">{n.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow">
            <h4 className="font-semibold mb-2">Vitals</h4>
            <div className="text-sm text-slate-600">HR: <strong className="text-lg">{patient.vitals.hr}</strong></div>
            <div className="text-sm text-slate-600">BP: <strong className="text-lg">{patient.vitals.bp}</strong></div>
            <div className="mt-3 text-xs text-slate-400">Last updated: 2m ago (mock)</div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow">
            <h4 className="font-semibold mb-2">Last Medication</h4>
            {patient.lastMedication ? (
              <div className="text-sm text-slate-600">
                <div><strong>{patient.lastMedication.dose}</strong></div>
                <div className="text-xs text-slate-400 mt-1">{new Date(patient.lastMedication.when).toLocaleString()}</div>
                <div className="mt-2 text-sm">{patient.lastMedication.notes}</div>
              </div>
            ) : (
              <div className="text-sm text-slate-500">No recent medication recorded</div>
            )}
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-emerald-500 text-white p-4 rounded-xl shadow">
            <h4 className="font-semibold">Quick Actions</h4>
            <div className="mt-3 flex flex-col gap-2">
              <button className="px-3 py-2 rounded bg-white/20">Create Task</button>
              <button className="px-3 py-2 rounded bg-white/30">Notify Doctor</button>
              <button className="px-3 py-2 rounded bg-white/30">Mark Stable</button>
            </div>
          </div>
        </aside>
      </div>

      <AddNoteModal patient={patient} open={noteOpen} onClose={() => setNoteOpen(false)} onSaved={handleSaved} />
    </div>
  );
}

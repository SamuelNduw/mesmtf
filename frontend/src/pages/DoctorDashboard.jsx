import React from "react";

/**
 * DoctorDashboard.jsx
 * ------------------------------------------------------------
 * Drop this file in `src/pages/DoctorDashboard.jsx` and route to it.
 * Tailwind-only, no external UI libs.
 * Sections:
 * - Profile Overview (ID, specialization, schedule, quick stats)
 * - Appointments (today list + actions Confirm/Cancel/Reschedule)
 * - Patient Records (search + view/update notes)
 * - Diagnosis Module (enter symptoms, confirm/override AI result)
 * - Treatment & Prescriptions (create and submit to Pharmacy)
 * - Reporting (export summaries)
 *
 * Replace API STUBS with your Django REST calls.
 */

// -------------------------
// API STUBS (fixed warnings)
// -------------------------
const api = {
getMe: async () => ({
id: "D-79012",
name: "Dr. Smith",
specialization: "Malaria",
schedule: "Mon, Wed, Fri",
stats: { patientsToday: 7, pendingAppointments: 3 },
nextAppointment: { date: "2025-10-02", time: "09:00", patient: "Emily Johnson" },
}),
getAppointmentsToday: async () => ([
{ id: "A-101", time: "09:00", patient: "Emily Johnson", status: "pending" },
{ id: "A-102", time: "10:00", patient: "David Wilson", status: "pending" },
{ id: "A-103", time: "11:00", patient: "John Lee", status: "confirmed" },
]),
searchPatients: async (q) => {
const all = [
{ id: "P-123", name: "Emily Johnson", lastVisit: "2025-09-15" },
{ id: "P-456", name: "David Wilson", lastVisit: "2025-07-20" },
{ id: "P-789", name: "John Lee", lastVisit: "2025-08-01" },
];
return all.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()) || p.id.toLowerCase().includes(q.toLowerCase()));
},
// Prefix params with _ to silence unused variable warnings
getPatientRecord: async (_patientId) => {
    void _patientId; // <-- marks param as used for TS
    return {
      id: "stub",
      allergies: ["Penicillin"],
      notes: [
        { id: 1, date: "2025-09-15", text: "Fever resolved; continue hydration." },
        { id: 2, date: "2025-07-20", text: "Started on Amoxicillin 500mg." },
      ],
    };
  },
  addConsultNote: async (_patientId, _text) => {
    void _patientId; void _text; // <-- marks both as used
    return { ok: true, id: Math.random().toString(36).slice(2) };
  },
runDiagnosis: async (symptoms) => {
const s = symptoms.toLowerCase();
if (/(fever|chills).*mosquito|malaria/.test(s)) return { ai: "Malaria" };
if (/(fever|abdominal|diarrhea).*typh|salmonella/.test(s)) return { ai: "Typhoid" };
return { ai: "Other" };
},
  createPrescription: async (_payload) => {
    void _payload; // <-- marks as used
    return { ok: true, id: "RX-" + Math.floor(Math.random() * 9999) };
  },
};

// ---------------------------------
// Small building blocks / primitives
// ---------------------------------
function Card({ children, className = "" }) {
  return <div className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${className}`}>{children}</div>;
}
function SectionTitle({ title, action }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-lg font-semibold tracking-tight text-slate-800">{title}</h2>
      <div>{action}</div>
    </div>
  );
}
function PillButton({ children, className = "", ...props }) {
  return (
    <button
      className={`inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
function GhostButton({ children, className = "", ...props }) {
  return (
    <button
      className={`inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
function Badge({ tone = "gray", children }) {
  const palette = {
    gray: "bg-slate-100 text-slate-700 ring-slate-200",
    blue: "bg-blue-50 text-blue-700 ring-blue-200",
    green: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    amber: "bg-amber-50 text-amber-800 ring-amber-200",
    red: "bg-rose-50 text-rose-700 ring-rose-200",
  }[tone];
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs ring-1 ${palette}`}>{children}</span>;
}
const fmtDate = (d) => new Date(d).toLocaleDateString();

export default function DoctorDashboard() {
  const [me, setMe] = React.useState(null);
  const [appts, setAppts] = React.useState([]);

  const [patientQuery, setPatientQuery] = React.useState("");
  const [patientResults, setPatientResults] = React.useState([]);
  const [activePatient, setActivePatient] = React.useState(null);
  const [patientRecord, setPatientRecord] = React.useState(null);
  const [newNote, setNewNote] = React.useState("");

  const [diagSymptoms, setDiagSymptoms] = React.useState("");
  const [diagAI, setDiagAI] = React.useState(null);
  const [diagFinal, setDiagFinal] = React.useState(null);

  const [showReschedule, setShowReschedule] = React.useState(false);
  const [reschedule, setReschedule] = React.useState({ id: "", date: "", time: "" });

  const [showRx, setShowRx] = React.useState(false);
  const [rxForm, setRxForm] = React.useState({ patientId: "", drug: "", dose: "", duration: "", notes: "" });

  React.useEffect(() => {
    (async () => {
      const [u, a] = await Promise.all([api.getMe(), api.getAppointmentsToday()]);
      setMe(u); setAppts(a);
    })();
  }, []);

  async function handleSearchPatients() {
    const res = await api.searchPatients(patientQuery);
    setPatientResults(res);
  }
  async function selectPatient(p) {
    setActivePatient(p);
    setRxForm((f) => ({ ...f, patientId: p.id }));
    const rec = await api.getPatientRecord(p.id);
    setPatientRecord(rec);
  }
  async function saveNote() {
    if (!activePatient || !newNote.trim()) return;
    const res = await api.addConsultNote(activePatient.id, newNote.trim());
    if (res.ok) {
      setPatientRecord((prev) => ({ ...prev, notes: [{ id: res.id, date: new Date().toISOString(), text: newNote }, ...(prev?.notes || [])] }));
      setNewNote("");
    }
  }
  async function runAI() {
    const res = await api.runDiagnosis(diagSymptoms);
    setDiagAI(res.ai);
    if (!diagFinal) setDiagFinal(res.ai);
  }
  function confirmAppt(id) {
    setAppts((list) => list.map((a) => (a.id === id ? { ...a, status: "confirmed" } : a)));
  }
  function cancelAppt(id) {
    setAppts((list) => list.map((a) => (a.id === id ? { ...a, status: "cancelled" } : a)));
  }
  function openReschedule(a) {
    setReschedule({ id: a.id, date: "", time: "" });
    setShowReschedule(true);
  }
  function doReschedule() {
    setAppts((list) => list.map((a) => (a.id === reschedule.id ? { ...a, time: reschedule.time, date: reschedule.date, status: "confirmed" } : a)));
    setShowReschedule(false);
  }
  async function submitRx() {
    const ok = await api.createPrescription(rxForm);
    if (ok) {
      setShowRx(false);
      alert(`Prescription submitted to Pharmacy for ${rxForm.patientId}`);
      setRxForm({ patientId: activePatient?.id || "", drug: "", dose: "", duration: "", notes: "" });
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Bar */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-blue-600" />
            <span className="text-base font-semibold text-slate-900">MESMTF</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-slate-600 sm:block">{me?.name} · {me?.specialization}</span>
            <div className="h-9 w-9 rounded-full bg-slate-200" />
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <Card className="p-4">
            <nav className="flex flex-col gap-1">
              {["Dashboard","Appointments","Patient Records","Diagnosis","Treatment & Prescriptions","Reports"].map((item) => (
                <button key={item} className="group flex items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-50">
                  <span className="font-medium group-hover:text-slate-900">{item}</span>
                  <span className="text-slate-400">›</span>
                </button>
              ))}
            </nav>
          </Card>
        </aside>

        {/* Main */}
        <main className="lg:col-span-9">
          {/* Profile */}
          <Card className="p-5">
            <SectionTitle title="Profile Overview" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4">
                <div className="text-sm font-semibold text-slate-900">{me?.name ?? "—"}</div>
                <div className="mt-1 text-sm text-slate-600">Doctor ID: {me?.id ?? "—"}</div>
                <div className="mt-1 text-sm text-slate-600">Specialization: {me?.specialization ?? "—"}</div>
                <div className="mt-1 text-sm text-slate-600">Schedule: {me?.schedule ?? "—"}</div>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="text-xs text-slate-500">Patients Today</div>
                  <div className="mt-1 text-xl font-semibold text-slate-900">{me?.stats?.patientsToday ?? 0}</div>
                </div>
                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="text-xs text-slate-500">Pending Appointments</div>
                  <div className="mt-1 text-xl font-semibold text-slate-900">{me?.stats?.pendingAppointments ?? 0}</div>
                </div>
                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="text-xs text-slate-500">Next</div>
                  <div className="mt-1 font-semibold text-slate-900">{me?.nextAppointment ? `${me.nextAppointment.date} · ${me.nextAppointment.time}` : "—"}</div>
                </div>
              </div>
            </div>
          </Card>

          {/* Appointments */}
          <Card className="mt-6 p-5">
            <SectionTitle title="Appointments (Today)" />
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">Time</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">Patient</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">Status</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {appts.map((a) => (
                    <tr key={a.id}>
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-800">{a.time}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-700">{a.patient}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">
                        <Badge tone={a.status === 'confirmed' ? 'green' : a.status === 'pending' ? 'amber' : a.status === 'cancelled' ? 'red' : 'gray'}>{a.status}</Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex justify-end gap-2">
                          <PillButton onClick={() => confirmAppt(a.id)}>Confirm</PillButton>
                          <GhostButton onClick={() => openReschedule(a)}>Reschedule</GhostButton>
                          <GhostButton onClick={() => cancelAppt(a.id)}>Cancel</GhostButton>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Patient Records */}
          <Card className="mt-6 p-5">
            <SectionTitle title="Patient Records" />
            <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
              <input
                type="text"
                placeholder="Search by name or ID"
                value={patientQuery}
                onChange={(e) => setPatientQuery(e.target.value)}
                className="col-span-3 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400"
              />
              <PillButton onClick={handleSearchPatients}>Search</PillButton>
            </div>

            {patientResults.length > 0 && (
              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                {patientResults.map((p) => (
                  <div key={p.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div>
                      <div className="font-semibold text-slate-800">{p.name}</div>
                      <div className="text-sm text-slate-600">ID: {p.id} · Last visit {fmtDate(p.lastVisit)}</div>
                    </div>
                    <PillButton onClick={() => selectPatient(p)}>Open</PillButton>
                  </div>
                ))}
              </div>
            )}

            {activePatient && patientRecord && (
              <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <Card className="p-4">
                  <div className="text-sm font-semibold text-slate-900">{activePatient.name} <span className="font-normal text-slate-500">· {activePatient.id}</span></div>
                  <div className="mt-2 text-xs text-slate-500">Allergies: {patientRecord.allergies.join(', ') || '—'}</div>

                  <div className="mt-4">
                    <div className="text-sm font-semibold text-slate-800">Add Consultation Note</div>
                    <textarea
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      className="mt-2 min-h-[100px] w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:ring-2 focus:ring-blue-400"
                      placeholder="Write your note..."
                    />
                    <div className="mt-2 flex justify-end">
                      <PillButton onClick={saveNote}>Save Note</PillButton>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="mb-2 text-sm font-semibold text-slate-800">Past Notes</div>
                  <ul className="space-y-3">
                    {patientRecord.notes.map((n) => (
                      <li key={n.id} className="rounded-xl bg-slate-50 p-3">
                        <div className="text-xs text-slate-500">{fmtDate(n.date)}</div>
                        <div className="mt-1 text-sm text-slate-800">{n.text}</div>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            )}
          </Card>

          {/* Diagnosis Module */}
          <Card className="mt-6 p-5">
            <SectionTitle title="Diagnosis Module" />
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              <textarea
                className="min-h-[120px] rounded-xl border border-slate-300 p-3 text-sm outline-none focus:ring-2 focus:ring-blue-400 lg:col-span-2"
                placeholder="Enter symptoms (e.g., fever, chills after mosquito bites, abdominal pain)"
                value={diagSymptoms}
                onChange={(e) => setDiagSymptoms(e.target.value)}
              />
              <div className="flex flex-col gap-3">
                <PillButton onClick={runAI}>Run AI</PillButton>
                {diagAI && (
                  <div className="rounded-xl bg-slate-50 p-3 text-sm">
                    <div className="text-slate-500">AI Suggestion</div>
                    <div className="mt-1 text-base font-semibold text-slate-900">{diagAI}</div>
                  </div>
                )}
                <div className="rounded-xl border border-slate-200 p-3 text-sm">
                  <div className="text-slate-600">Final Diagnosis</div>
                  <select
                    className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400"
                    value={diagFinal ?? ""}
                    onChange={(e) => setDiagFinal(e.target.value)}
                  >
                    <option value="">Select...</option>
                    {['Malaria','Typhoid','Other'].map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <PillButton className="w-full" onClick={() => setShowRx(true)} disabled={!activePatient}>Create Prescription</PillButton>
              </div>
            </div>
          </Card>

          {/* Reporting */}
          <Card className="mt-6 p-5">
            <SectionTitle title="Reporting" />
            <div className="flex flex-wrap gap-3">
              <GhostButton onClick={() => window.print()}>Export Patient Summary</GhostButton>
              <GhostButton onClick={() => window.print()}>Export Prescription Report</GhostButton>
            </div>
          </Card>
        </main>
      </div>

      {/* Reschedule Modal */}
      {showReschedule && (
        <div className="fixed inset-0 z-20 grid place-items-center bg-black/30 p-4">
          <Card className="w-full max-w-lg p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">Reschedule Appointment</h3>
              <button className="text-slate-400 hover:text-slate-600" onClick={() => setShowReschedule(false)}>✕</button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs text-slate-500">Date</label>
                <input type="date" value={reschedule.date} onChange={(e) => setReschedule({ ...reschedule, date: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400" />
              </div>
              <div>
                <label className="text-xs text-slate-500">Time</label>
                <input type="time" value={reschedule.time} onChange={(e) => setReschedule({ ...reschedule, time: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400" />
              </div>
            </div>
            <div className="mt-5 flex items-center justify-end gap-3">
              <GhostButton onClick={() => setShowReschedule(false)}>Close</GhostButton>
              <PillButton onClick={doReschedule}>Save</PillButton>
            </div>
          </Card>
        </div>
      )}

      {/* Prescription Modal */}
      {showRx && (
        <div className="fixed inset-0 z-20 grid place-items-center bg-black/30 p-4">
          <Card className="w-full max-w-lg p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">Create Prescription</h3>
              <button className="text-slate-400 hover:text-slate-600" onClick={() => setShowRx(false)}>✕</button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-500">Patient ID</label>
                  <input value={rxForm.patientId} disabled className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-100 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-slate-500">Diagnosis</label>
                  <input value={diagFinal || diagAI || ''} disabled className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-100 px-3 py-2 text-sm" />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-500">Drug</label>
                <input value={rxForm.drug} onChange={(e) => setRxForm({ ...rxForm, drug: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-500">Dose</label>
                  <input value={rxForm.dose} onChange={(e) => setRxForm({ ...rxForm, dose: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400" />
                </div>
                <div>
                  <label className="text-xs text-slate-500">Duration</label>
                  <input value={rxForm.duration} onChange={(e) => setRxForm({ ...rxForm, duration: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400" />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-500">Notes</label>
                <textarea value={rxForm.notes} onChange={(e) => setRxForm({ ...rxForm, notes: e.target.value })} className="mt-1 min-h-[90px] w-full rounded-xl border border-slate-300 p-3 text-sm focus:ring-2 focus:ring-blue-400" />
              </div>
            </div>
            <div className="mt-5 flex items-center justify-end gap-3">
              <GhostButton onClick={() => setShowRx(false)}>Close</GhostButton>
              <PillButton onClick={submitRx} disabled={!rxForm.drug || !rxForm.dose}>Submit to Pharmacy</PillButton>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

// Routing example (in src/main.jsx)
// import DoctorDashboard from './pages/DoctorDashboard.jsx'
// <Route path="/doctor" element={<DoctorDashboard/>} />

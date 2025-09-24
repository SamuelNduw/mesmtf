import React, { useMemo, useState } from "react";

/**
 * PatientDashboard.jsx
 * ------------------------------------------------------------
 * Drop this file in `src/pages/PatientDashboard.jsx` and route to it.
 * Tailwind classes only; no external UI libs required.
 * All sections match the requested spec:
 * - Profile Overview (with quick stats)
 * - Medical Records (table + PDF download stub)
 * - Appointments (search doctors, book/modify/cancel)
 * - Diagnosis (AI Doctor form)
 * - Treatment & Prescriptions (list + simple calendar)
 * - Pharmacy Access (prescription statuses)
 * - Reports (print/download stubs)
 *
 * Notes for integration:
 * - Replace mock data & stubs under the `// API STUBS` region.
 * - Wire to your Django REST endpoints, e.g. using fetch/axios.
 */

// -------------------------
// API STUBS (replace later)
// -------------------------
const api = {
  getMe: async () => ({
    id: "P-123456",
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+264 81 234 5678",
    nextAppointment: {
      date: "2025-10-02",
      time: "10:30",
      doctor: "Dr. Smith",
    },
    lastDiagnosis: { label: "Typhoid Fever", date: "2025-09-14" },
    lastPrescription: { drug: "Chloramphenicol", date: "2025-09-15" },
  }),
  getMedicalRecords: async () => ([
    { id: 1, date: "2025-09-15", doctor: "Dr. White", notes: "Follow-up OK" },
    { id: 2, date: "2025-07-20", doctor: "Dr. Brown", notes: "Recovery improving" },
    { id: 3, date: "2025-06-05", doctor: "Dr. Johnson", notes: "Initial consult" },
  ]),
  searchDoctors: async (q, specialization) => {
    const all = [
      { id: "D-01", name: "Dr. Smith", specialization: "Malaria" },
      { id: "D-02", name: "Dr. Johnson", specialization: "Typhoid" },
      { id: "D-03", name: "Dr. Brown", specialization: "General" },
    ];
    return all.filter(
      (d) => d.name.toLowerCase().includes(q.toLowerCase()) &&
        (specialization === "All" || d.specialization === specialization)
    );
  },
  getPrescriptions: async () => ([
    { id: "RX-001", drug: "Amoxicillin", dose: "500 mg", schedule: "2× daily", month: "2025-09", status: "dispensed" },
    { id: "RX-002", drug: "Chloramphenicol", dose: "250 mg", schedule: "3× daily", month: "2025-10", status: "pending" },
  ]),
  getPharmacyStatuses: async () => ([
    { id: "RX-001", status: "dispensed", date: "2025-09-16" },
    { id: "RX-002", status: "pending", date: null },
  ]),
};

// ---------------------------------
// Small building blocks / primitives
// ---------------------------------
function Card({ children, className = "" }) {
  return (
    <div className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${className}`}>
      {children}
    </div>
  );
}

function SectionTitle({ title, action }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-lg font-semibold tracking-tight text-slate-800">{title}</h2>
      <div>{action}</div>
    </div>
  );
}

function Badge({ color = "blue", children }) {
  const palette = {
    blue: "bg-blue-50 text-blue-700 ring-blue-200",
    green: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    amber: "bg-amber-50 text-amber-800 ring-amber-200",
    gray: "bg-slate-100 text-slate-700 ring-slate-200",
    red: "bg-rose-50 text-rose-700 ring-rose-200",
  }[color];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs ring-1 ${palette}`}>
      {children}
    </span>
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

// ----------------
// Utility helpers
// ----------------
const monthName = (iso) => new Date(iso + "-01").toLocaleString(undefined, { month: "long", year: "numeric" });
const fmtDate = (d) => new Date(d).toLocaleDateString();

// -------------------------
// Patient Dashboard (page)
// -------------------------
export default function PatientDashboard() {
  const [me, setMe] = useState(null);
  const [records, setRecords] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [pharmacy, setPharmacy] = useState([]);

  const [doctorQuery, setDoctorQuery] = useState("");
  const [specialization, setSpecialization] = useState("All");
  const [doctorResults, setDoctorResults] = useState([]);

  const [showBookModal, setShowBookModal] = useState(false);
  const [booking, setBooking] = useState({ doctorId: "", date: "", time: "" });

  const [diagnosis, setDiagnosis] = useState({ symptoms: "", result: null });

  React.useEffect(() => {
    (async () => {
      const [u, r, p, ph] = await Promise.all([
        api.getMe(),
        api.getMedicalRecords(),
        api.getPrescriptions(),
        api.getPharmacyStatuses(),
      ]);
      setMe(u); setRecords(r); setPrescriptions(p); setPharmacy(ph);
    })();
  }, []);

  const quickStats = useMemo(() => me && ([
    { label: "Next Appointment", value: me.nextAppointment ? `${me.nextAppointment.date} · ${me.nextAppointment.time}` : "—", color: "blue" },
    { label: "Last Diagnosis", value: me.lastDiagnosis?.label ?? "—", color: "amber" },
    { label: "Last Prescription", value: me.lastPrescription?.drug ?? "—", color: "green" },
  ]), [me]);

  async function handleSearchDoctors() {
    const res = await api.searchDoctors(doctorQuery, specialization);
    setDoctorResults(res);
  }

  function handleOpenBooking(d) {
    setBooking({ doctorId: d.id, date: "", time: "" });
    setShowBookModal(true);
  }

  function handleConfirmBooking() {
    // TODO: POST to /appointments
    setShowBookModal(false);
    alert(`Appointment requested with ${booking.doctorId} on ${booking.date} at ${booking.time}`);
  }

  function handleCancelBooking(id) {
    // TODO: DELETE /appointments/:id
    alert(`Cancel appointment ${id}`);
  }

  function runDiagnosis() {
    // Very simple rule mock for demo purposes
    const s = diagnosis.symptoms.toLowerCase();
    let result = "Other";
    if (/(fever|chills).*mosquito|malaria/.test(s)) result = "Malaria";
    else if (/(fever|abdominal|diarrhea).*typh|salmonella/.test(s)) result = "Typhoid";
    setDiagnosis((prev) => ({ ...prev, result }));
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
            <span className="hidden text-sm text-slate-600 sm:block">{me ? me.email : ""}</span>
            <div className="h-9 w-9 rounded-full bg-slate-200" />
          </div>
        </div>
      </header>

      {/* Shell */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <Card className="p-4">
            <nav className="flex flex-col gap-1">
              {[
                "Dashboard",
                "Medical Records",
                "Appointments",
                "Diagnosis",
                "Treatment & Prescriptions",
                "Pharmacy",
                "Reports",
              ].map((item) => (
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
          {/* Profile Overview */}
          <Card className="p-5">
            <SectionTitle title="Profile Overview" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4">
                <div className="text-sm font-semibold text-slate-900">{me?.name ?? "—"}</div>
                <div className="mt-1 text-sm text-slate-600">Patient ID: {me?.id ?? "—"}</div>
                <div className="mt-1 text-sm text-slate-600">Email: {me?.email ?? "—"}</div>
                <div className="mt-1 text-sm text-slate-600">Phone: {me?.phone ?? "—"}</div>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {quickStats?.map((q) => (
                  <div key={q.label} className="rounded-xl bg-slate-50 p-4">
                    <div className="text-xs text-slate-500">{q.label}</div>
                    <div className="mt-1 font-semibold text-slate-900">{q.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Medical Records */}
          <Card className="mt-6 p-5">
            <SectionTitle
              title="Medical Records"
              action={<GhostButton onClick={() => window.print()}>Download PDF</GhostButton>}
            />
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">Doctor</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">Notes</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {records.map((r) => (
                    <tr key={r.id}>
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-800">{fmtDate(r.date)}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-700">{r.doctor}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">{r.notes}</td>
                      <td className="px-4 py-3 text-right"><GhostButton>View</GhostButton></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Appointments */}
          <Card className="mt-6 p-5">
            <SectionTitle title="Appointments" />
            <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
              <input
                type="text"
                placeholder="Search doctors by name"
                value={doctorQuery}
                onChange={(e) => setDoctorQuery(e.target.value)}
                className="col-span-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400"
              />
              <select
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400"
              >
                {['All','Malaria','Typhoid','General'].map(o => <option key={o} value={o}>{o}</option>)}
              </select>
              <PillButton onClick={handleSearchDoctors}>Search</PillButton>
            </div>

            {/* Results */}
            {doctorResults.length > 0 && (
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {doctorResults.map((d) => (
                  <div key={d.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div>
                      <div className="font-semibold text-slate-800">{d.name}</div>
                      <div className="text-sm text-slate-600">Specialization: {d.specialization}</div>
                    </div>
                    <PillButton onClick={() => handleOpenBooking(d)}>Book</PillButton>
                  </div>
                ))}
              </div>
            )}

            {/* Upcoming widget */}
            <div className="mt-4 rounded-xl bg-slate-50 p-4">
              <div className="text-sm text-slate-500">Upcoming</div>
              <div className="mt-1 text-sm text-slate-700">
                {me?.nextAppointment ? (
                  <>
                    {fmtDate(me.nextAppointment.date)} · {me.nextAppointment.time} with <span className="font-medium">{me.nextAppointment.doctor}</span>
                    <GhostButton className="ml-3" onClick={() => handleCancelBooking("APPT-123")}>Cancel</GhostButton>
                  </>
                ) : (
                  "No upcoming appointments"
                )}
              </div>
            </div>
          </Card>

          {/* Diagnosis */}
          <Card className="mt-6 p-5">
            <SectionTitle title="Diagnosis (AI Doctor)" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <textarea
                className="md:col-span-2 min-h-[120px] rounded-xl border border-slate-300 p-3 text-sm outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Describe your symptoms (e.g., fever, chills after mosquito bites, abdominal pain, diarrhea)"
                value={diagnosis.symptoms}
                onChange={(e) => setDiagnosis({ ...diagnosis, symptoms: e.target.value })}
              />
              <div className="flex flex-col gap-3">
                <PillButton onClick={runDiagnosis}>Run Diagnosis</PillButton>
                {diagnosis.result && (
                  <div className="rounded-xl bg-slate-50 p-3 text-sm">
                    <div className="text-slate-500">Result</div>
                    <div className="mt-1 text-base font-semibold text-slate-900">{diagnosis.result}</div>
                    <PillButton className="mt-3 w-full">Book Doctor Appointment</PillButton>
                  </div>
                )}
              </div>
            </div>
          </Card>

          {/* Prescriptions */}
          <Card className="mt-6 p-5">
            <SectionTitle title="Treatment & Prescriptions" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-3">
                {prescriptions.map((rx) => (
                  <div key={rx.id} className="flex items-start justify-between rounded-xl border border-slate-200 bg-white p-4">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{rx.drug} <span className="font-normal text-slate-500">· {rx.dose}</span></div>
                      <div className="mt-1 text-sm text-slate-600">Schedule: {rx.schedule}</div>
                      <div className="mt-1 text-xs text-slate-500">Month: {monthName(rx.month)}</div>
                    </div>
                    <Badge color={rx.status === 'dispensed' ? 'green' : 'amber'}>{rx.status}</Badge>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="text-sm font-semibold text-slate-800">Dosage Calendar (simple)</div>
                <div className="mt-3 grid grid-cols-7 gap-2 text-center text-xs text-slate-600">
                  {Array.from({ length: 35 }).map((_, i) => (
                    <div key={i} className="aspect-square rounded-lg bg-slate-50 p-2">
                      <div>{i + 1 <= 30 ? i + 1 : ''}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Pharmacy */}
          <Card className="mt-6 p-5">
            <SectionTitle title="Pharmacy Access" />
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {pharmacy.map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div>
                    <div className="text-sm font-semibold text-slate-800">{p.id}</div>
                    <div className="text-xs text-slate-500">{p.date ? `Updated ${fmtDate(p.date)}` : "Awaiting update"}</div>
                  </div>
                  <Badge color={p.status === 'dispensed' ? 'green' : p.status === 'pending' ? 'amber' : 'gray'}>{p.status}</Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* Reports */}
          <Card className="mt-6 p-5">
            <SectionTitle title="Reports" />
            <div className="flex flex-wrap gap-3">
              <GhostButton onClick={() => window.print()}>Print Visit Summary</GhostButton>
              <GhostButton onClick={() => window.print()}>Download Prescriptions</GhostButton>
              <GhostButton onClick={() => window.print()}>Export All PDF</GhostButton>
            </div>
          </Card>
        </main>
      </div>

      {/* Booking Modal */}
      {showBookModal && (
        <div className="fixed inset-0 z-20 grid place-items-center bg-black/30 p-4">
          <Card className="w-full max-w-lg p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">Book Appointment</h3>
              <button className="text-slate-400 hover:text-slate-600" onClick={() => setShowBookModal(false)}>✕</button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs text-slate-500">Doctor ID</label>
                <input value={booking.doctorId} disabled className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-100 px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="text-xs text-slate-500">Date</label>
                <input type="date" value={booking.date} onChange={(e) => setBooking({ ...booking, date: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400" />
              </div>
              <div>
                <label className="text-xs text-slate-500">Time</label>
                <input type="time" value={booking.time} onChange={(e) => setBooking({ ...booking, time: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400" />
              </div>
            </div>
            <div className="mt-5 flex items-center justify-end gap-3">
              <GhostButton onClick={() => setShowBookModal(false)}>Close</GhostButton>
              <PillButton onClick={handleConfirmBooking}>Confirm</PillButton>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

// -------------------------
// Example routing snippet
// -------------------------
// In your `src/main.jsx`:
//
// import React from 'react'
// import ReactDOM from 'react-dom/client'
// import { BrowserRouter, Routes, Route } from 'react-router-dom'
// import PatientDashboard from './pages/PatientDashboard.jsx'
// import './index.css'
//
// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<PatientDashboard />} />
//       </Routes>
//     </BrowserRouter>
//   </React.StrictMode>,
// )
//
// Tailwind setup (vite):
// - npm i -D tailwindcss postcss autoprefixer
// - npx tailwindcss init -p
// - tailwind.config.js: content: ["./index.html","./src/**/*.{js,jsx,ts,tsx}"]
// - src/index.css: @tailwind base; @tailwind components; @tailwind utilities;

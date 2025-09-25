import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import KPICard from '../../components/nurse/KPICard';
import PatientCard from '../../components/nurse/PatientCard';
import ActivityFeed from '../../components/nurse/ActivityFeed';
import ProgressRing from '../../components/nurse/ProgressRing';
import RecordMedModal from '../../components/nurse/RecordMedModal';
import { KPIS, PATIENTS as MOCK_PATIENTS, FEED as MOCK_FEED } from '../../data/mock';

export default function NurseDashboardWrapper({ theme, onToggleTheme }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white">
      <Header onToggleTheme={onToggleTheme} theme={theme} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <NurseDashboard />
        </main>
      </div>
    </div>
  );
}

function NurseDashboard() {
  const navigate = useNavigate();
  const [patients, setPatients] = useState(MOCK_PATIENTS);
  const [feed, setFeed] = useState(MOCK_FEED);
  const [kpis] = useState(KPIS);
  const [modalPatient, setModalPatient] = useState(null);

  function handleView(p) { navigate(`/nurse/patients/${p.id}`); }
  function handleRecord(p) { setModalPatient(p); }

  function handleSaved(patient, payload) {
    setFeed((f) => [{ id: Date.now(), text: `Recorded med: ${patient.name} — ${payload.dose || 'n/a'}`, urgent: false, time: 'now' }, ...f]);
    setPatients((prev) => prev.map((pt) => (pt.id === patient.id ? { ...pt, lastMedication: { dose: payload.dose, notes: payload.notes, when: new Date().toISOString() } } : pt)));
  }

  return (
  <div className="p-6 bg-gradient-to-br from-indigo-50 via-emerald-50 to-pink-50 min-h-screen">
  <div className="flex items-center justify-between mb-6 border-b-4 border-emerald-400 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-indigo-700 dark:text-indigo-300">MESMTF Nurse Dashboard</h2>
          <p className="text-sm text-emerald-600 dark:text-emerald-300">Medical Expert System for Malaria & Typhoid Fever</p>
          <div className="text-xs text-slate-500 mt-1">Ministry of Health and Social Services</div>
          {/* View Reports link removed; now in Sidebar */}
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm text-slate-500">Ward occupancy</div>
          <ProgressRing progress={0.72} />
        </div>
      </div>

      <div className="flex gap-4 mb-6">
        {kpis.map((k, i) => (
          <div className={i % 2 === 0 ? "bg-indigo-100 dark:bg-indigo-900" : "bg-emerald-100 dark:bg-emerald-900"}>
            <KPICard key={k.id} kpi={k} />
          </div>
        ))}
      </div>

  <div className="grid grid-cols-3 gap-6">
  <div className="col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-pink-600 dark:text-pink-300">Assigned Patients & Medical Records</h3>
            <div className="text-sm text-indigo-600 dark:text-indigo-300">{patients.length} total</div>
          </div>

          <div className="space-y-3">
            {patients.map((p, i) => (
              <div className={i % 2 === 0 ? "border-l-4 border-indigo-400" : "border-l-4 border-emerald-400"}>
                <PatientCard key={p.id} patient={p} onView={handleView} onRecord={handleRecord} />
                {/* Future: Add appointment, diagnosis, treatment, pharmacy, drug admin, reporting features here */}
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow">
            <h4 className="font-semibold mb-2">Activity Feed</h4>
            <ActivityFeed items={feed} />
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-emerald-500 text-white p-4 rounded-xl shadow">
            <h4 className="font-semibold">AI Tip</h4>
            <p className="text-sm mt-2">Patient John K. shows worsening BP trend. Recommend bedside check & notify Dr. Lee.</p>
            <div className="mt-3 flex gap-2">
              <button className="px-3 py-1 rounded bg-white/20">Create Task</button>
              <button className="px-3 py-1 rounded bg-white/30">Notify Doctor</button>
            </div>
          </div>
        </aside>
      </div>

      <RecordMedModal patient={modalPatient} open={!!modalPatient} onClose={() => setModalPatient(null)} onSaved={handleSaved} />
    </div>
  );
}

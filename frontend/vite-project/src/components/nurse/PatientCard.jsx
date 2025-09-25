import React from 'react';
import { Link } from 'react-router-dom';

export default function PatientCard({ patient, onView, onRecord }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-4 flex justify-between items-center">
      <div>
        <div className="font-semibold">
          <Link to={`/nurse/patients/${patient.id}`} className="hover:underline">{patient.name}</Link>
          <span className="text-xs text-slate-400"> ({patient.age})</span>
        </div>
        <div className="text-sm text-slate-500 dark:text-slate-300">Room: {patient.room} • {patient.status}</div>
        <div className="text-xs text-slate-400 mt-1">HR: {patient.vitals.hr} • BP: {patient.vitals.bp}</div>
      </div>

      <div className="flex flex-col gap-2">
        <button onClick={() => onView(patient)} className="px-3 py-1 rounded bg-indigo-600 text-white text-sm">View</button>
        <button onClick={() => onRecord(patient)} className="px-3 py-1 rounded bg-emerald-600 text-white text-sm">Record med</button>
      </div>
    </div>
  );
}

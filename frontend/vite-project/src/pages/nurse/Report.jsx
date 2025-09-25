// src/pages/nurse/Report.jsx
import React from "react";

export default function Report() {
  // Example mock data for demonstration
  const reports = [
    {
      id: 1,
      title: "Daily Patient Summary",
      date: "2025-09-25",
      author: "Nurse Joy",
      summary: "All patients stable except Room 12 (critical observation)."
    },
    {
      id: 2,
      title: "Medication Administration Log",
      date: "2025-09-25",
      author: "Nurse Lee",
      summary: "No missed doses. Room 8 received extra monitoring."
    }
  ];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Nurse Reports</h1>
      <div className="space-y-6">
        {reports.map((r) => (
          <div key={r.id} className="bg-white dark:bg-slate-800 rounded-xl shadow p-6">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-semibold">{r.title}</h2>
              <span className="text-xs text-slate-400">{r.date}</span>
            </div>
            <div className="text-sm text-slate-600 mb-2">{r.summary}</div>
            <div className="text-xs text-slate-400">Author: {r.author}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

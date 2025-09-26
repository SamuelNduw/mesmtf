import React from "react";

export default function MedicalRecords() {
  const [records, setRecords] = React.useState([]);

  React.useEffect(() => {
    // TODO: replace with GET /api/records (for the logged-in patient)
    setRecords([
      { id: 1, date: "2025-09-15", doctor: "Dr. White", notes: "Follow-up OK" },
      { id: 2, date: "2025-07-20", doctor: "Dr. Brown", notes: "Recovery improving" },
    ]);
  }, []);

  const fmtDate = (d) => new Date(d).toLocaleDateString();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight text-slate-800">Medical Records</h2>
        <button className="rounded-full border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50" onClick={() => window.print()}>
          Download PDF
        </button>
      </div>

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
                <td className="px-4 py-3 text-right">
                  <button className="rounded-full border border-slate-300 px-3 py-1.5 text-xs hover:bg-slate-50">View</button>
                </td>
              </tr>
            ))}
            {records.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-sm text-slate-500">No records yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

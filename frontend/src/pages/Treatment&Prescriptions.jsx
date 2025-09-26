import React from "react";

export default function TreatmentAndPrescriptions() {
  const [prescriptions, setPrescriptions] = React.useState([]);

  React.useEffect(() => {
    // TODO: GET /api/prescriptions (for the logged-in patient)
    setPrescriptions([
      { id: "RX-001", drug: "Amoxicillin", dose: "500 mg", schedule: "2× daily", month: "2025-09", status: "dispensed" },
      { id: "RX-002", drug: "Chloramphenicol", dose: "250 mg", schedule: "3× daily", month: "2025-10", status: "pending" },
    ]);
  }, []);

  const monthName = (iso) => new Date(iso + "-01").toLocaleString(undefined, { month: "long", year: "numeric" });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5">
      <h2 className="mb-3 text-lg font-semibold tracking-tight text-slate-800">Treatment & Prescriptions</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-3">
          {prescriptions.map((rx) => (
            <div key={rx.id} className="flex items-start justify-between rounded-xl border border-slate-200 bg-white p-4">
              <div>
                <div className="text-sm font-semibold text-slate-900">
                  {rx.drug} <span className="font-normal text-slate-500">· {rx.dose}</span>
                </div>
                <div className="mt-1 text-sm text-slate-600">Schedule: {rx.schedule}</div>
                <div className="mt-1 text-xs text-slate-500">Month: {monthName(rx.month)}</div>
              </div>
              <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs ring-1 ${
                rx.status === "dispensed"
                  ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                  : "bg-amber-50 text-amber-800 ring-amber-200"
              }`}>{rx.status}</span>
            </div>
          ))}
          {prescriptions.length === 0 && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">No prescriptions yet.</div>
          )}
        </div>
        <div className="rounded-xl border border-slate-200 p-4">
          <div className="text-sm font-semibold text-slate-800">Dosage Calendar (simple)</div>
          <div className="mt-3 grid grid-cols-7 gap-2 text-center text-xs text-slate-600">
            {Array.from({ length: 35 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-lg bg-slate-50 p-2">
                <div>{i + 1 <= 30 ? i + 1 : ""}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

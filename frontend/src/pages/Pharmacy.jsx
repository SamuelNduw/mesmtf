import React from "react";

export default function Pharmacy() {
  const [items, setItems] = React.useState([]);

  React.useEffect(() => {
    // TODO: GET /api/pharmacy/statuses
    setItems([
      { id: "RX-001", status: "dispensed", date: "2025-09-16" },
      { id: "RX-002", status: "pending", date: null },
    ]);
  }, []);

  const fmtDate = (d) => new Date(d).toLocaleDateString();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5">
      <h2 className="mb-3 text-lg font-semibold tracking-tight text-slate-800">Pharmacy</h2>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {items.map((p) => (
          <div key={p.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div>
              <div className="text-sm font-semibold text-slate-800">{p.id}</div>
              <div className="text-xs text-slate-500">{p.date ? `Updated ${fmtDate(p.date)}` : "Awaiting update"}</div>
            </div>
            <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs ring-1 ${
              p.status === "dispensed"
                ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                : p.status === "pending"
                ? "bg-amber-50 text-amber-800 ring-amber-200"
                : "bg-slate-100 text-slate-700 ring-slate-200"
            }`}>{p.status}</span>
          </div>
        ))}
        {items.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">No pharmacy updates yet.</div>
        )}
      </div>
    </div>
  );
}

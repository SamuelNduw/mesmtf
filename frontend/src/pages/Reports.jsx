import React from "react";

export default function Reports() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5">
      <h2 className="mb-3 text-lg font-semibold tracking-tight text-slate-800">Reports</h2>
      <div className="flex flex-wrap gap-3">
        <button className="rounded-full border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50" onClick={() => window.print()}>
          Print Visit Summary
        </button>
        <button className="rounded-full border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50" onClick={() => window.print()}>
          Download Prescriptions
        </button>
        <button className="rounded-full border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50" onClick={() => window.print()}>
          Export All PDF
        </button>
      </div>
    </div>
  );
}

import React from "react";

export default function Diagnosis() {
  const [symptoms, setSymptoms] = React.useState("");
  const [result, setResult] = React.useState(null);

  function run() {
    const s = symptoms.toLowerCase();
    let r = "Other";
    if (/(fever|chills).*mosquito|malaria/.test(s)) r = "Malaria";
    else if (/(fever|abdominal|diarrhea).*typh|salmonella/.test(s)) r = "Typhoid";
    setResult(r);
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5">
      <h2 className="mb-3 text-lg font-semibold tracking-tight text-slate-800">Diagnosis (AI Doctor)</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <textarea
          className="md:col-span-2 min-h-[120px] rounded-xl border border-slate-300 p-3 text-sm outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Describe your symptoms…"
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
        />
        <div className="flex flex-col gap-3">
          <button onClick={run} className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
            Run Diagnosis
          </button>
          {result && (
            <div className="rounded-xl bg-slate-50 p-3 text-sm">
              <div className="text-slate-500">Result</div>
              <div className="mt-1 text-base font-semibold text-slate-900">{result}</div>
              <button className="mt-3 w-full rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                Book Doctor Appointment
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

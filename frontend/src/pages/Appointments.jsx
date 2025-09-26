import React from "react";

export default function Appointments() {
  const [query, setQuery] = React.useState("");
  const [specialization, setSpecialization] = React.useState("All");
  const [results, setResults] = React.useState([]);
  const [showBook, setShowBook] = React.useState(false);
  const [booking, setBooking] = React.useState({ doctorId: "", date: "", time: "" });

  async function handleSearch() {
    // TODO: GET /api/doctors?name=&specialization=
    const all = [
      { id: "D-01", name: "Dr. Smith", specialization: "Malaria" },
      { id: "D-02", name: "Dr. Johnson", specialization: "Typhoid" },
      { id: "D-03", name: "Dr. Brown", specialization: "General" },
    ];
    const qq = query.toLowerCase();
    setResults(all.filter(d => d.name.toLowerCase().includes(qq) && (specialization === "All" || d.specialization === specialization)));
  }

  function openBooking(d) {
    setBooking({ doctorId: d.id, date: "", time: "" });
    setShowBook(true);
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5">
      <h2 className="mb-3 text-lg font-semibold tracking-tight text-slate-800">Appointments</h2>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
        <input
          type="text"
          placeholder="Search doctors by name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="col-span-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400"
        />
        <select
          value={specialization}
          onChange={(e) => setSpecialization(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400"
        >
          {["All", "Malaria", "Typhoid", "General"].map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <button onClick={handleSearch} className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          Search
        </button>
      </div>

      {results.length > 0 && (
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {results.map((d) => (
            <div key={d.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div>
                <div className="font-semibold text-slate-800">{d.name}</div>
                <div className="text-sm text-slate-600">Specialization: {d.specialization}</div>
              </div>
              <button className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700" onClick={() => openBooking(d)}>
                Book
              </button>
            </div>
          ))}
        </div>
      )}

      {showBook && (
        <div className="fixed inset-0 z-20 grid place-items-center bg-black/30 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">Book Appointment</h3>
              <button className="text-slate-400 hover:text-slate-600" onClick={() => setShowBook(false)}>✕</button>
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
              <div className="sm:col-span-2">
                <label className="text-xs text-slate-500">Time</label>
                <input type="time" value={booking.time} onChange={(e) => setBooking({ ...booking, time: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400" />
              </div>
            </div>
            <div className="mt-5 flex items-center justify-end gap-3">
              <button className="rounded-full border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50" onClick={() => setShowBook(false)}>Close</button>
              <button
                className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                onClick={() => { setShowBook(false); alert("Appointment requested"); /* TODO: POST /api/appointments */ }}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

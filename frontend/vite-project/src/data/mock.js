export const KPIS = [
  { id: 'inpatients', label: 'Inpatients', value: 42, delta: 3, spark: [2,3,4,5,4,6,5] },
  { id: 'pendingMeds', label: 'Pending Meds', value: 8, delta: -1, spark: [5,4,3,4,3,2,1] },
  { id: 'critical', label: 'Critical Alerts', value: 2, delta: 0, spark: [0,1,2,1,2,2,2] }
];

export const PATIENTS = [
  { id: 'p1', name: 'Anna M.', age: 68, room: 'B12', status: 'Stable', vitals: { hr: 74, bp: '120/78' } },
  { id: 'p2', name: 'John K.', age: 55, room: 'A03', status: 'Observation', vitals: { hr: 98, bp: '140/90' } },
  { id: 'p3', name: 'Mary S.', age: 82, room: 'C07', status: 'Critical', vitals: { hr: 120, bp: '90/60' } }
];

export const FEED = [
  { id: 1, type: 'med', text: 'Medication due: Anna M. (B12) — 10 mins', urgent: false, time: '2m' },
  { id: 2, type: 'vital', text: 'High HR detected: Mary S. (C07) — 120 bpm', urgent: true, time: '1m' },
  { id: 3, type: 'appt', text: 'Appointment: Dr. Lee in 30m for John K.', urgent: false, time: '5m' },
];

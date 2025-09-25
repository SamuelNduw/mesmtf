import React, { useEffect, useState } from 'react';

export default function KPICard({ kpi }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let raf = null;
    const start = performance.now();
    const from = 0;
    const to = Number(kpi.value || 0);
    const duration = 700;
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      setCount(Math.round(from + (to - from) * t));
      if (t < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => { if (raf) cancelAnimationFrame(raf); };
  }, [kpi.value]);

  return (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow flex-1 min-w-[160px]">
      <div className="flex justify-between items-start">
        <div>
          <div className="text-sm text-slate-500 dark:text-slate-300">{kpi.label}</div>
          <div className="text-2xl font-semibold">{count}</div>
        </div>
        <div className={`text-sm ${kpi.delta > 0 ? 'text-green-500' : kpi.delta < 0 ? 'text-red-500' : 'text-slate-400'}`}>
          {kpi.delta > 0 ? `+${kpi.delta}` : kpi.delta}
        </div>
      </div>
    </div>
  );
}

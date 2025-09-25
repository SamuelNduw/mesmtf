import React from 'react';
import { motion } from 'framer-motion';

export default function ActivityFeed({ items }) {
  return (
    <div className="space-y-2">
      {items.map((it) => (
        <motion.div key={it.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.28 }}
          className={`p-3 rounded-lg border ${it.urgent ? 'border-red-400 bg-red-50 dark:bg-red-900/30' : 'border-slate-200 bg-white dark:bg-slate-800'}`}>
          <div className="flex justify-between items-start">
            <div>
              <div className="text-sm">{it.text}</div>
              <div className="text-xs text-slate-400 mt-1">• {it.time} ago</div>
            </div>
            {it.urgent ? <motion.span className="inline-block w-3 h-3 rounded-full bg-red-500 ml-3"
              animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }} transition={{ repeat: Infinity, duration: 1.2 }} /> : null}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

import React from 'react';

export default function Header({ onToggleTheme, theme }) {
  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white dark:bg-slate-800 border-b">
      <div className="flex items-center gap-4">
        <div className="font-bold text-indigo-600">MESMTF</div>
        <div className="hidden md:block text-sm text-slate-500">Nurse Dashboard</div>
      </div>

      <div className="flex items-center gap-4">
        <button onClick={onToggleTheme} aria-label="Toggle theme" className="p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700">
          {theme === 'dark' ? '🌞' : '🌙'}
        </button>
        <div className="flex items-center gap-2 px-3 py-1 rounded bg-slate-100 dark:bg-slate-700">
          <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center text-sm">N</div>
          <div className="text-sm">
            <div className="font-medium">Nurse Joy</div>
            <div className="text-xs text-slate-400">Ward B</div>
          </div>
        </div>
      </div>
    </header>
  );
}

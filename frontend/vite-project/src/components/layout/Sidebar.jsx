import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const NavItem = ({ to, children, active }) => (
  <Link to={to} className={`flex items-center gap-3 p-3 rounded ${active ? 'bg-indigo-50 dark:bg-slate-700' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
    {children}
  </Link>
);

export default function Sidebar() {
  const loc = useLocation();
  return (
    <aside className="w-64 hidden md:flex flex-col gap-2 bg-transparent p-4">
      <nav className="flex flex-col gap-1">
        <NavItem to="/nurse/dashboard" active={loc.pathname === '/nurse/dashboard'}>
          <span className="text-sm">Dashboard</span>
        </NavItem>
        <NavItem to="/nurse/patients" active={loc.pathname.startsWith('/nurse/patients')}>
          <span className="text-sm">Patients</span>
        </NavItem>
        <NavItem to="/nurse/report" active={loc.pathname === '/nurse/report'}>
          <span className="text-sm">Reports</span>
        </NavItem>
      </nav>
      <div className="mt-8 px-4">
        <Link to="/login" className="block w-full px-4 py-2 rounded bg-red-600 text-white text-center font-bold hover:bg-red-700 transition">Logout</Link>
      </div>

      <div className="mt-auto text-xs text-slate-400 px-3">
        Version 0.1 • Mock demo
      </div>
    </aside>
  );
}

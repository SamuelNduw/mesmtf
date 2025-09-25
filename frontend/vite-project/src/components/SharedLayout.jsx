import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SharedLayout(){
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white">
      <header className="bg-white dark:bg-slate-800 shadow p-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Link to="/" className="font-bold">MESMTF</Link>
          <nav className="hidden md:flex gap-3">
            <Link to="/nurse/dashboard" className="text-sm">Dashboard</Link>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm">Hi, {user?.name || user?.username}</span>
          <button className="px-3 py-1 rounded bg-red-500 text-white text-sm" onClick={logout}>Logout</button>
        </div>
      </header>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}

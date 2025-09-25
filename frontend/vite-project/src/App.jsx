import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import NurseDashboardWrapper from './pages/Nurse/NurseDashboard';
import PatientDetail from './pages/nurse/PatientDetail';

import Report from './pages/nurse/Report';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/nurse/dashboard" element={<NurseDashboardWrapper theme={theme} onToggleTheme={toggleTheme} />} />
      <Route path="/nurse/patients/:id" element={<PatientDetail />} />
      <Route path="/nurse/patients" element={<Navigate to="/nurse/dashboard" replace />} />

    <Route path="/nurse/report" element={<Report />} />

      <Route path="*" element={<div className="p-8">404 — Not found</div>} />
    </Routes>
  );
}

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ username: '', password: '', role: 'nurse', name: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onChange = (e) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form);
      navigate('/login');
    } catch (err) {
      setError(err?.response?.data?.detail ?? 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={onSubmit} className="w-full max-w-md bg-white dark:bg-slate-800 rounded-xl p-6 shadow">
        <h2 className="text-2xl font-semibold mb-4 text-center">Register</h2>

        {error && <div className="mb-3 text-red-600">{error}</div>}

        <label className="block mb-2">
          <span className="text-sm">Full name</span>
          <input name="name" value={form.name} onChange={onChange} className="mt-1 block w-full rounded border px-3 py-2" />
        </label>

        <label className="block mb-2">
          <span className="text-sm">Username</span>
          <input name="username" value={form.username} onChange={onChange} className="mt-1 block w-full rounded border px-3 py-2" />
        </label>

        <label className="block mb-2">
          <span className="text-sm">Password</span>
          <input name="password" type="password" value={form.password} onChange={onChange} className="mt-1 block w-full rounded border px-3 py-2" />
        </label>

        <label className="block mb-4">
          <span className="text-sm">Role</span>
          <select name="role" value={form.role} onChange={onChange} className="mt-1 block w-full rounded border px-3 py-2">
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
            <option value="nurse">Nurse</option>
            <option value="pharmacist">Pharmacist</option>
            <option value="admin">Admin</option>
          </select>
        </label>

        <button type="submit" disabled={loading} className="w-full py-2 bg-indigo-600 text-white rounded">
          {loading ? 'Creating…' : 'Register'}
        </button>
      </form>
    </div>
  );
}

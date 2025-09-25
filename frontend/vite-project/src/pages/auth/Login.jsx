import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onChange = (e) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(form);
      if (user?.role === 'nurse') navigate('/nurse/dashboard');
      else navigate('/');
    } catch (err) {
      setError(err?.response?.data?.detail ?? 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-slate-50 to-slate-100">
      <form onSubmit={onSubmit} className="w-full max-w-md bg-white dark:bg-slate-800 rounded-xl p-6 shadow">
        <h2 className="text-2xl font-semibold mb-4 text-center">Log in</h2>

        {error && <div className="mb-3 text-red-600">{error}</div>}

        <label className="block mb-2">
          <span className="text-sm">Username</span>
          <input name="username" value={form.username} onChange={onChange}
            className="mt-1 block w-full rounded border px-3 py-2" />
        </label>

        <label className="block mb-4">
          <span className="text-sm">Password</span>
          <input name="password" type="password" value={form.password} onChange={onChange}
            className="mt-1 block w-full rounded border px-3 py-2" />
        </label>

        <button type="submit" disabled={loading} className="w-full py-2 bg-indigo-600 text-white rounded">
          {loading ? 'Logging in…' : 'Login'}
        </button>

        <div className="mt-4 text-center text-sm">
          <Link to="/register" className="text-indigo-500">Create account</Link>
        </div>
      </form>
    </div>
  );
}

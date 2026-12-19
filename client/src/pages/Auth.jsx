import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export function Auth() {
  const [mode, setMode] = useState('register');
  const [form, setForm] = useState({ name: '', email: '', password: '', grade: 10, medium: 'bilingual' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
        navigate('/dashboard');
      } else {
        await register(form);
        navigate('/assessment');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex rounded-lg bg-slate-100 p-1 text-sm font-semibold">
          <button type="button" onClick={() => setMode('register')} className={`flex-1 rounded-md py-2 ${mode === 'register' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}>Create Account</button>
          <button type="button" onClick={() => setMode('login')} className={`flex-1 rounded-md py-2 ${mode === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}>Sign In</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">Full Name</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Aarav Shrestha" />
            </div>
          )}
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Email</label>
            <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="student@school.edu.np" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Password</label>
            <input type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="••••••" />
          </div>
          {mode === 'register' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Grade / कक्षा</label>
                <select value={form.grade} onChange={(e) => setForm({ ...form, grade: Number(e.target.value) })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
                  {[6, 7, 8, 9, 10, 11, 12].map((g) => (<option key={g} value={g}>Grade {g}</option>))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Medium / माध्यम</label>
                <select value={form.medium} onChange={(e) => setForm({ ...form, medium: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
                  <option value="bilingual">Bilingual (EN + ने)</option>
                  <option value="nepali">Nepali Medium</option>
                  <option value="english">English Medium</option>
                </select>
              </div>
            </div>
          )}
          {error && <p className="rounded-lg bg-red-50 p-2.5 text-xs font-medium text-red-700">{error}</p>}
          <button type="submit" disabled={submitting} className="w-full rounded-lg bg-crimson-600 py-2.5 text-sm font-semibold text-white hover:bg-crimson-700 disabled:opacity-60">
            {submitting ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Student Profile'}
          </button>
        </form>
      </div>
    </main>
  );
}

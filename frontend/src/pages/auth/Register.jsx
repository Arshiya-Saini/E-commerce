import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

const Register = () => {
  const navigate = useNavigate();
  const { register, isAuthenticated, loading } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  if (isAuthenticated) {
    navigate('/');
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      await register(form);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to register');
    }
  };

  return (
    <section className="container-shell py-16">
      <div className="mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-3xl font-extrabold text-ink dark:text-white">Create your Velora account</h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Register to save favorites, track orders, and use the full shopping experience.</p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          {error && <p className="rounded-lg bg-coral/10 px-4 py-3 text-sm text-coral">{error}</p>}
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
            Full name
            <input
              type="text"
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              required
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet focus:ring-2 focus:ring-violet/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              placeholder="Your full name"
            />
          </label>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
            Email
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              required
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet focus:ring-2 focus:ring-violet/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              placeholder="you@example.com"
            />
          </label>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
            Password
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              required
              minLength={6}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet focus:ring-2 focus:ring-violet/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              placeholder="At least 6 characters"
            />
          </label>
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? 'Creating account…' : 'Create account'}
          </Button>
        </form>

        <p className="mt-6 text-sm text-slate-600 dark:text-slate-300">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-violet hover:text-mint">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Register;

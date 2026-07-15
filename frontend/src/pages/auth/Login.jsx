import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated, loading } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate(location.state?.from?.pathname || '/', { replace: true });
    }
  }, [isAuthenticated, loading, navigate, location.state]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      await login(form);
      navigate(location.state?.from?.pathname || '/', { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to login');
    }
  };

  return (
    <section className="container-shell py-16">
      <div className="mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-3xl font-extrabold text-ink dark:text-white">Sign in to Velora</h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Access your wishlist, cart, orders, and personalized recommendations.</p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          {error && <p className="rounded-lg bg-coral/10 px-4 py-3 text-sm text-coral">{error}</p>}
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
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet focus:ring-2 focus:ring-violet/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              placeholder="••••••••"
            />
          </label>
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>

        <p className="mt-6 text-sm text-slate-600 dark:text-slate-300">
          New to Velora?{' '}
          <Link to="/register" className="font-semibold text-violet hover:text-mint">
            Create an account
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Login;

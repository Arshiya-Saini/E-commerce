import { useEffect, useState } from 'react';
import { BarChart3, ShoppingBag, Sparkles, Users } from 'lucide-react';
import api from '../../api/axios.js';
import SectionHeader from '../../components/common/SectionHeader.jsx';
import { formatCurrency } from '../../utils/formatters.js';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/admin/dashboard');
        setStats(data.metrics);
      } catch {
        setStats(null);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <section className="container-shell py-16">
      <SectionHeader eyebrow="Admin" title="Dashboard overview" description="Live business metrics for orders, revenue, users, and product availability." />
      {loading ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <p className="text-center text-slate-500 dark:text-slate-400">Loading analytics…</p>
        </div>
      ) : stats ? (
        <div className="grid gap-6 lg:grid-cols-4">
          {[
            { label: 'Revenue', value: formatCurrency(stats.revenue), icon: BarChart3 },
            { label: 'Orders', value: stats.orders, icon: ShoppingBag },
            { label: 'Users', value: stats.users, icon: Users },
            { label: 'Products', value: stats.products, icon: Sparkles }
          ].map((item) => (
            <div key={item.label} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <item.icon size={24} className="text-violet dark:text-mint" />
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">{item.label}</p>
                  <p className="mt-2 text-2xl font-bold text-ink dark:text-white">{item.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <p className="text-center text-slate-500 dark:text-slate-400">Unable to load admin metrics.</p>
        </div>
      )}
    </section>
  );
};

export default AdminDashboard;

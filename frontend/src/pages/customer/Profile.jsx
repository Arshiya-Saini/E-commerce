import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import api from '../../api/axios.js';
import Button from '../../components/common/Button.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import { formatCurrency, formatDate } from '../../utils/formatters.js';

const Profile = () => {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get('/orders/mine');
        setOrders(data.orders);
      } catch {
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <section className="container-shell py-16">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-violet dark:text-mint">Profile</p>
                <h1 className="mt-3 text-3xl font-extrabold text-ink dark:text-white">{user?.name}</h1>
              </div>
              <Button variant="secondary" onClick={logout}>Logout</Button>
            </div>
            <div className="mt-8 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Email</p>
                <p>{user?.email}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Role</p>
                <p>{user?.role}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Phone</p>
                <p>{user?.phone || 'Not set'}</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-violet dark:text-mint">Orders</p>
                <h2 className="mt-3 text-2xl font-extrabold text-ink dark:text-white">Your recent orders</h2>
              </div>
            </div>

            {loading ? (
              <p className="mt-6 text-slate-500 dark:text-slate-400">Loading orders…</p>
            ) : orders.length ? (
              <div className="mt-6 space-y-4">
                {orders.map((order) => (
                  <div key={order._id} className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="font-semibold text-ink dark:text-white">Order #{order.orderNumber || order._id.slice(-6).toUpperCase()}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{formatDate(order.createdAt)}</p>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-200">Status: {order.status}</span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-200">Payment: {order.paymentMethod || 'demo'}</span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-200">Total: {formatCurrency(order.total)}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6">
                <EmptyState title="No orders yet" message="Place your first order and it will appear here." actionLabel="Start shopping" actionTo="/products" />
              </div>
            )}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs uppercase tracking-[0.3em] text-violet dark:text-mint">Help</p>
            <h3 className="mt-3 text-lg font-bold text-ink dark:text-white">Need order support?</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Use the contact details in the footer or reach out if you need help with returns, tracking, or delivery.</p>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Profile;

import { BarChart3, Boxes, LayoutDashboard, Percent, ShoppingBag, Star, Tags, Users } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import Logo from '../common/Logo.jsx';

const links = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Products', to: '/admin/products', icon: Boxes },
  { label: 'Categories', to: '/admin/categories', icon: Tags },
  { label: 'Orders', to: '/admin/orders', icon: ShoppingBag },
  { label: 'Users', to: '/admin/users', icon: Users },
  { label: 'Coupons', to: '/admin/coupons', icon: Percent },
  { label: 'Reviews', to: '/admin/reviews', icon: Star },
  { label: 'Analytics', to: '/admin/analytics', icon: BarChart3 }
];

const AdminLayout = () => (
  <div className="container-shell grid gap-6 py-8 lg:grid-cols-[260px_1fr]">
    <aside className="h-max rounded-lg bg-white p-4 shadow-soft ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800">
      <Logo />
      <nav className="mt-8 space-y-1">
        {links.map(({ label, to, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                isActive
                  ? 'bg-ink text-white dark:bg-white dark:text-ink'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`
            }
          >
            <Icon size={18} /> {label}
          </NavLink>
        ))}
      </nav>
    </aside>
    <main className="min-w-0">
      <Outlet />
    </main>
  </div>
);

export default AdminLayout;

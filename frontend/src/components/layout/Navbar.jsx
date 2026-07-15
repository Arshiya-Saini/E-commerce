import {
  Heart,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  User,
  X
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import api from '../../api/axios.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import Logo from '../common/Logo.jsx';

const navLinks = [
  { label: 'Shop', to: '/products' },
  { label: 'Trending', to: '/products?sort=popularity' },
  { label: 'New Arrivals', to: '/products?sort=newest' }
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [trending, setTrending] = useState(['wireless sneakers', 'smartwatch', 'linen blazer']);
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { activeCount } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const history = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('velora_search_history') || '[]');
    } catch {
      return [];
    }
  }, [query]);

  useEffect(() => {
    const timeout = setTimeout(async () => {
      if (!query.trim()) {
        setSuggestions([]);
        return;
      }

      try {
        const { data } = await api.get(`/products/suggestions?q=${encodeURIComponent(query)}`);
        setSuggestions(data.suggestions || []);
        setTrending(data.trendingSearches || trending);
      } catch {
        setSuggestions([]);
      }
    }, 250);

    return () => clearTimeout(timeout);
  }, [query]);

  const submitSearch = (value = query) => {
    const clean = value.trim();
    if (!clean) return;
    const nextHistory = [clean, ...history.filter((item) => item !== clean)].slice(0, 5);
    localStorage.setItem('velora_search_history', JSON.stringify(nextHistory));
    setQuery('');
    navigate(`/products?search=${encodeURIComponent(clean)}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/40 bg-white/86 backdrop-blur-2xl dark:border-slate-800 dark:bg-ink/86">
      <div className="container-shell flex h-[72px] items-center gap-4">
        <Logo />
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-semibold transition hover:text-violet dark:hover:text-mint ${
                  isActive ? 'text-violet dark:text-mint' : 'text-slate-600 dark:text-slate-300'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="relative ml-auto hidden flex-1 max-w-xl md:block">
          <form onSubmit={(event) => { event.preventDefault(); submitSearch(); }}>
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search sneakers, smartwatches, luxe home..."
              className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm outline-none transition focus:border-violet focus:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-mint"
            />
          </form>
          {query && (
            <div className="absolute left-0 right-0 top-[52px] rounded-lg border border-slate-200 bg-white p-3 shadow-soft dark:border-slate-700 dark:bg-slate-900">
              {suggestions.map((item) => (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => navigate(`/products/${item.slug}`)}
                  className="flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <img src={item.images?.[0]?.url} alt={item.name} className="h-10 w-10 rounded-md object-cover" />
                  <span className="text-sm font-semibold text-ink dark:text-white">{item.name}</span>
                </button>
              ))}
              <div className="mt-2 flex flex-wrap gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                {[...history, ...trending].slice(0, 6).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => submitSearch(item)}
                    className="rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600 hover:bg-violet hover:text-white dark:bg-slate-800 dark:text-slate-200"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="grid h-10 w-10 place-items-center rounded-lg bg-slate-100 text-slate-700 transition hover:bg-violet hover:text-white dark:bg-slate-800 dark:text-slate-200"
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link
            to="/wishlist"
            className="relative grid h-10 w-10 place-items-center rounded-lg bg-slate-100 text-slate-700 transition hover:bg-violet hover:text-white dark:bg-slate-800 dark:text-slate-200"
            aria-label="Wishlist"
          >
            <Heart size={18} />
            {wishlistCount > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-coral px-1.5 text-[10px] font-bold text-white">{wishlistCount}</span>}
          </Link>
          <Link
            to="/cart"
            className="relative grid h-10 w-10 place-items-center rounded-lg bg-slate-100 text-slate-700 transition hover:bg-violet hover:text-white dark:bg-slate-800 dark:text-slate-200"
            aria-label="Cart"
          >
            <ShoppingBag size={18} />
            {activeCount > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-mint px-1.5 text-[10px] font-bold text-ink">{activeCount}</span>}
          </Link>
          <Link
            to={isAuthenticated ? '/profile' : '/login'}
            className="hidden h-10 items-center gap-2 rounded-lg bg-ink px-3 text-sm font-semibold text-white transition hover:bg-violet dark:bg-white dark:text-ink dark:hover:bg-mint sm:inline-flex"
          >
            <User size={17} /> {isAuthenticated ? user.name.split(' ')[0] : 'Login'}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-lg bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 lg:hidden"
            aria-label="Open menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-ink lg:hidden">
          <form className="mb-4" onSubmit={(event) => { event.preventDefault(); submitSearch(); setOpen(false); }}>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products"
              className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </form>
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link key={link.label} to={link.to} onClick={() => setOpen(false)} className="font-semibold text-slate-700 dark:text-slate-200">
                {link.label}
              </Link>
            ))}
            {isAdmin && <Link to="/admin" onClick={() => setOpen(false)} className="font-semibold text-violet dark:text-mint">Admin Dashboard</Link>}
            {isAuthenticated && <button type="button" onClick={logout} className="text-left font-semibold text-coral">Logout</button>}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

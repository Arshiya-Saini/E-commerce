import { Route, Routes } from 'react-router-dom';
import ShopMateWidget from './components/ai/ShopMateWidget.jsx';
import ProtectedRoute from './components/layout/ProtectedRoute.jsx';
import Footer from './components/layout/Footer.jsx';
import Navbar from './components/layout/Navbar.jsx';
import Home from './pages/customer/Home.jsx';
import ProductListing from './pages/customer/ProductListing.jsx';
import Cart from './pages/customer/Cart.jsx';
import Wishlist from './pages/customer/Wishlist.jsx';
import Profile from './pages/customer/Profile.jsx';
import Checkout from './pages/customer/Checkout.jsx';
import ProductDetail from './pages/customer/ProductDetail.jsx';
import Login from './pages/auth/Login.jsx';
import Register from './pages/auth/Register.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import { useAuth } from './context/AuthContext.jsx';

const PlaceholderPage = ({ title, description }) => (
  <section className="container-shell py-16">
    <div className="rounded-2xl border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet dark:text-mint">Velora</p>
      <h1 className="mt-3 font-display text-3xl font-extrabold text-ink dark:text-white">{title}</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">{description}</p>
    </div>
  </section>
);

const App = () => {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm font-semibold text-slate-600 dark:bg-ink dark:text-slate-300">
        Preparing Velora...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-ink dark:bg-ink dark:text-white">
      <Navbar />
      <main className="min-h-[70vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductListing />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
          <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
          <Route path="*" element={<PlaceholderPage title="Page not found" description="The route you requested is not available yet. Head back to the storefront to continue exploring." />} />
        </Routes>
      </main>
      <Footer />
      <ShopMateWidget />
    </div>
  );
};

export default App;

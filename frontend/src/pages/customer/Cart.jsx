import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { formatCurrency, getPrimaryImage } from '../../utils/formatters.js';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, totals, loading, updateItem, removeItem, saveForLater } = useCart();

  const cartItems = useMemo(() => cart.items?.filter((item) => !item.savedForLater) || [], [cart.items]);

  if (loading) {
    return (
      <section className="container-shell py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <p className="text-center text-slate-500 dark:text-slate-400">Loading your cart…</p>
        </div>
      </section>
    );
  }

  if (!cartItems.length) {
    return (
      <section className="container-shell py-16">
        <EmptyState
          title="Your cart is empty"
          message="Add products to your cart and then come back here to start checkout."
          actionLabel="Continue shopping"
          actionTo="/products"
        />
      </section>
    );
  }

  return (
    <section className="container-shell py-16">
      <div className="grid gap-8 lg:grid-cols-[1.8fr_1fr]">
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div key={item._id} className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-[140px_1fr]">
              <div className="overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-800">
                <img src={getPrimaryImage(item.product)} alt={item.product.name} className="h-full w-full object-cover" />
              </div>
              <div className="space-y-3">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <Link to={`/products/${item.product.slug}`} className="font-display text-lg font-bold text-ink hover:text-violet dark:text-white">
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.product.brand}</p>
                  </div>
                  <span className="text-lg font-semibold text-ink dark:text-white">{formatCurrency(item.product.price)}</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-[120px_1fr]">
                  <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800">
                    <button type="button" onClick={() => updateItem(item._id, item.quantity - 1)} disabled={item.quantity <= 1} className="text-xl leading-none text-slate-500 hover:text-violet disabled:cursor-not-allowed disabled:text-slate-300 dark:text-slate-300">
                      –
                    </button>
                    <span className="font-semibold">{item.quantity}</span>
                    <button type="button" onClick={() => updateItem(item._id, item.quantity + 1)} className="text-xl leading-none text-slate-500 hover:text-violet dark:text-slate-300">
                      +
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="secondary" size="sm" onClick={() => saveForLater(item._id)}>
                      Save for later
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => removeItem(item._id)}>
                      Remove
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <aside className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-2xl font-bold text-ink dark:text-white">Order summary</h2>
          <div className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex justify-between font-semibold"><span>Subtotal</span><span>{formatCurrency(totals.subtotal)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{formatCurrency(totals.shipping)}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>{formatCurrency(totals.tax)}</span></div>
            <div className="flex justify-between"><span>Discount</span><span>-{formatCurrency(totals.discount)}</span></div>
            <div className="flex justify-between text-base font-bold text-ink dark:text-white"><span>Total</span><span>{formatCurrency(totals.total)}</span></div>
          </div>
          <Button className="mt-6 w-full" onClick={() => navigate('/checkout')}>
            Continue to checkout
          </Button>
          <Button variant="secondary" className="mt-3 w-full" onClick={() => navigate('/products')}>
            Continue shopping
          </Button>
        </aside>
      </div>
    </section>
  );
};

export default Cart;

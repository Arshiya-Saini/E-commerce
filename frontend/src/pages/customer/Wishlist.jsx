import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import { formatCurrency, getPrimaryImage } from '../../utils/formatters.js';

const Wishlist = () => {
  const navigate = useNavigate();
  const { wishlist, loading, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const items = useMemo(() => wishlist.items || [], [wishlist.items]);

  if (loading) {
    return (
      <section className="container-shell py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <p className="text-center text-slate-500 dark:text-slate-400">Loading your wishlist…</p>
        </div>
      </section>
    );
  }

  if (!items.length) {
    return (
      <section className="container-shell py-16">
        <EmptyState
          title="Your wishlist is empty"
          message="Save products you love and then move them to cart when you're ready."
          actionLabel="Browse products"
          actionTo="/products"
        />
      </section>
    );
  }

  return (
    <section className="container-shell py-16">
      <div className="space-y-4">
        {items.map((item) => (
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
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" onClick={async () => { await addToCart({ productId: item.product._id, quantity: 1 }); removeFromWishlist(item.product._id); }}>
                  Move to cart
                </Button>
                <Button variant="ghost" onClick={() => removeFromWishlist(item.product._id)}>
                  Remove
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 text-right">
        <Button onClick={() => navigate('/products')}>Continue shopping</Button>
      </div>
    </section>
  );
};

export default Wishlist;

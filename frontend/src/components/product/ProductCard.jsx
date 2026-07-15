import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Button from '../common/Button.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import { formatCurrency, getPrimaryImage } from '../../utils/formatters.js';

const ProductCard = ({ product }) => {
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();
  const navigate = useNavigate();
  const wishlisted = isWishlisted(product._id);

  const requireAuth = () => {
    if (!isAuthenticated) {
      toast.error('Please log in first');
      navigate('/login');
      return false;
    }
    return true;
  };

  const handleCart = async () => {
    if (!requireAuth()) return;
    await addToCart({ productId: product._id, quantity: 1 });
  };

  const handleWishlist = async () => {
    if (!requireAuth()) return;
    if (wishlisted) {
      await removeFromWishlist(product._id);
    } else {
      await addToWishlist(product._id);
    }
  };

  return (
    <article className="group overflow-hidden rounded-lg bg-white shadow-soft ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1 hover:shadow-glow dark:bg-slate-900 dark:ring-slate-800">
      <Link to={`/products/${product.slug || product._id}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-slate-100 dark:bg-slate-800">
          <img
            src={getPrimaryImage(product)}
            alt={product.images?.[0]?.alt || product.name}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            loading="lazy"
          />
          {product.discount > 0 && (
            <span className="absolute left-3 top-3 rounded-md bg-coral px-2 py-1 text-xs font-bold text-white">
              {product.discount}% OFF
            </span>
          )}
        </div>
      </Link>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase text-violet dark:text-mint">{product.brand}</p>
            <Link
              to={`/products/${product.slug || product._id}`}
              className="mt-1 block font-display text-base font-bold text-ink transition hover:text-violet dark:text-white"
            >
              {product.name}
            </Link>
          </div>
          <button
            type="button"
            onClick={handleWishlist}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-700 transition hover:bg-violet hover:text-white dark:bg-slate-800 dark:text-slate-200"
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="font-display text-lg font-extrabold text-ink dark:text-white">
              {formatCurrency(product.price)}
            </span>
            {product.compareAtPrice > product.price && (
              <span className="ml-2 text-sm text-slate-400 line-through">
                {formatCurrency(product.compareAtPrice)}
              </span>
            )}
          </div>
          <span className="inline-flex items-center gap-1 rounded-md bg-amber-100/70 px-2 py-1 text-xs font-bold text-amber-700 dark:bg-amber-300/20 dark:text-amber-300">
            <Star size={14} fill="currentColor" className="text-amber-500 dark:text-amber-300" /> {product.ratingAverage || 'New'}
          </span>
        </div>
        <Button variant="secondary" className="w-full" onClick={handleCart}>
          <ShoppingBag size={17} /> Add to Cart
        </Button>
      </div>
    </article>
  );
};

export default ProductCard;

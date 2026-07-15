import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Star, ShoppingBag, Heart } from 'lucide-react';
import Button from '../../components/common/Button.jsx';
import api from '../../api/axios.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import { formatCurrency, getPrimaryImage } from '../../utils/formatters.js';

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const { data } = await api.get(`/products/${slug}`);
        setProduct(data.product);
      } catch (err) {
        setError(err.message || 'Product not found');
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [slug]);

  const handleCart = async () => {
    if (!isAuthenticated) {
      setError('Please log in to add items to cart.');
      navigate('/login');
      return;
    }

    try {
      await addToCart({ productId: product._id, quantity: 1 });
      setError('');
      navigate('/cart');
    } catch (err) {
      setError(err.message || 'Could not add to cart');
    }
  };

  const handleWishlist = async () => {
    if (!isAuthenticated) {
      setError('Please log in to save items to wishlist.');
      navigate('/login');
      return;
    }

    try {
      if (isWishlisted(product._id)) {
        await removeFromWishlist(product._id);
      } else {
        await addToWishlist(product._id);
      }
      setError('');
    } catch (err) {
      setError(err.message || 'Could not update wishlist');
    }
  };

  if (loading) {
    return (
      <section className="container-shell py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <p className="text-center text-slate-500 dark:text-slate-400">Loading product details…</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="container-shell py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <p className="text-center text-coral dark:text-coral">{error}</p>
          <div className="mt-6 text-center">
            <Button onClick={() => navigate('/products')}>Back to shop</Button>
          </div>
        </div>
      </section>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <section className="container-shell py-16">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900 dark:ring-1 dark:ring-slate-800">
          <img src={getPrimaryImage(product)} alt={product.name} className="w-full rounded-[2rem] object-cover" />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {product.images?.slice(1, 5).map((image, index) => (
              <img key={index} src={image.url} alt={image.alt || product.name} className="h-48 w-full rounded-3xl object-cover" />
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet dark:text-mint">{product.category?.name || 'Product'}</p>
            <h1 className="mt-3 text-4xl font-extrabold text-ink dark:text-white">{product.name}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-100/80 px-3 py-1 text-sm font-semibold text-amber-700 dark:bg-amber-300/20 dark:text-amber-300">
                <Star size={14} fill="currentColor" className="text-amber-500 dark:text-amber-300" /> {product.ratingAverage?.toFixed(1) || 'New'}
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400">{product.brand}</span>
            </div>
            <div className="mt-6 flex items-center gap-4">
              <p className="text-4xl font-extrabold text-ink dark:text-white">{formatCurrency(product.price)}</p>
              {product.compareAtPrice > product.price && (
                <p className="text-sm text-slate-400 line-through">{formatCurrency(product.compareAtPrice)}</p>
              )}
            </div>
            <p className="mt-6 text-slate-600 dark:text-slate-300">{product.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" onClick={handleCart}>
                <ShoppingBag size={18} /> Add to cart
              </Button>
              <Button variant="secondary" size="lg" onClick={handleWishlist}>
                <Heart size={18} /> {isWishlisted(product._id) ? 'Remove from wishlist' : 'Save to wishlist'}
              </Button>
            </div>
          </div>

          <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-2xl font-bold text-ink dark:text-white">Product details</h2>
            <div className="mt-5 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <p><span className="font-semibold text-ink dark:text-white">Availability:</span> {product.stock > 0 ? 'In stock' : 'Out of stock'}</p>
              <p><span className="font-semibold text-ink dark:text-white">Discount:</span> {product.discount || 0}% off</p>
              <p><span className="font-semibold text-ink dark:text-white">Category:</span> {product.category?.name || 'N/A'}</p>
              <p><span className="font-semibold text-ink dark:text-white">Brand:</span> {product.brand}</p>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;

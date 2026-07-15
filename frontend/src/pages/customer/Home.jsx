import { ArrowRight, Clock, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../../api/axios.js';
import Button from '../../components/common/Button.jsx';
import SectionHeader from '../../components/common/SectionHeader.jsx';
import { ProductSkeleton } from '../../components/common/Skeleton.jsx';
import ProductCard from '../../components/product/ProductCard.jsx';
import { brand, fallbackCategories, fallbackProducts } from '../../data/brand.js';

const ProductRail = ({ eyebrow, title, products, loading }) => (
  <section className="container-shell py-8">
    <SectionHeader
      eyebrow={eyebrow}
      title={title}
      action={
        <Link to="/products" className="text-sm font-bold text-violet dark:text-mint">
          View all
        </Link>
      }
    />
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {loading
        ? Array.from({ length: 4 }).map((_, index) => <ProductSkeleton key={index} />)
        : products.slice(0, 4).map((product) => <ProductCard key={product._id} product={product} />)}
    </div>
  </section>
);

const Home = () => {
  const [collections, setCollections] = useState({
    featured: fallbackProducts.filter((p) => p.tags?.includes('featured')),
    trending: fallbackProducts.filter((p) => p.tags?.includes('trending')),
    bestSellers: fallbackProducts.filter((p) => p.tags?.includes('best-seller')),
    newArrivals: fallbackProducts.filter((p) => p.tags?.includes('new-arrival')),
    flashSale: fallbackProducts.filter((p) => p.discount >= 20)
  });
  const [categories, setCategories] = useState(fallbackCategories);
  const [categoryPreviews, setCategoryPreviews] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHome = async () => {
      try {
        const [collectionsResponse, categoriesResponse] = await Promise.all([
          api.get('/products/collections'),
          api.get('/categories')
        ]);
        setCollections(collectionsResponse.data);
        setCategories(categoriesResponse.data.categories);

        try {
          const cats = categoriesResponse.data.categories.slice(0, 6);
          const previews = await Promise.all(
            cats.map((cat) =>
              api
                .get(`/products?category=${cat.slug}&limit=3`)
                .then((r) => ({ slug: cat.slug, products: r.data.products || [] }))
                .catch(() => ({ slug: cat.slug, products: [] }))
            )
          );
          const map = {};
          previews.forEach((p) => {
            map[p.slug] = p.products;
          });
          setCategoryPreviews(map);
        } catch {
          // ignore preview failures
        }
      } catch {
        setCollections({
          featured: fallbackProducts.filter((p) => p.tags?.includes('featured')),
          trending: fallbackProducts.filter((p) => p.tags?.includes('trending')),
          bestSellers: fallbackProducts.filter((p) => p.tags?.includes('best-seller')),
          newArrivals: fallbackProducts.filter((p) => p.tags?.includes('new-arrival')),
          flashSale: fallbackProducts.filter((p) => p.discount >= 20)
        });
      } finally {
        setLoading(false);
      }
    };

    loadHome();
  }, []);

  // Deduplicate across collections in priority order: featured > trending > bestSellers > newArrivals
  const uniqueCollections = useMemo(() => {
    const seen = new Set();

    const pick = (products = []) => {
      const result = [];
      for (const p of products) {
        const id = p._id?.toString();
        if (id && !seen.has(id)) {
          seen.add(id);
          result.push(p);
        }
      }
      return result;
    };

    const featured = pick(collections.featured);
    const trending = pick(collections.trending);
    const bestSellers = pick(collections.bestSellers);
    const newArrivals = pick(collections.newArrivals);

    return { featured, trending, bestSellers, newArrivals };
  }, [collections]);

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=85"
            alt="Premium fashion shopping"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/76 to-ink/20" />
        </div>
        <div className="container-shell relative grid min-h-[620px] items-center py-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl text-white"
          >
            <p className="mb-4 inline-flex items-center gap-2 rounded-lg bg-white/12 px-3 py-2 text-xs font-bold uppercase backdrop-blur">
              <Sparkles size={16} /> {brand.slogan}
            </p>
            <h1 className="font-display text-5xl font-extrabold leading-tight md:text-7xl">
              Velora
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/82">
              A premium AI-powered marketplace for fashion, electronics, home, beauty, activewear,
              and travel essentials.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button as={Link} to="/products" size="lg" variant="accent">
                Start Shopping <ArrowRight size={18} />
              </Button>
              <Button as={Link} to="/products?sort=popularity" size="lg" variant="secondary">
                Explore Trending
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container-shell -mt-10 relative z-10 grid gap-4 md:grid-cols-3">
        {[
          { icon: Truck, title: 'Fast premium delivery', text: 'Free shipping over Rs. 5,000' },
          { icon: ShieldCheck, title: 'Secure checkout', text: 'JWT protected account and orders' },
          { icon: Clock, title: 'Demo payments ready', text: 'Razorpay structure included' }
        ].map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-lg bg-white p-5 shadow-soft ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800"
          >
            <Icon className="text-violet dark:text-mint" />
            <h3 className="mt-3 font-display font-bold text-ink dark:text-white">{title}</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{text}</p>
          </div>
        ))}
      </section>

      <section className="container-shell py-12">
        <SectionHeader
          eyebrow="Categories"
          title="Shop by lifestyle"
          description="A curated store structure built for quick scanning and high-intent discovery."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {categories.slice(0, 6).map((category) => (
            <Link
              key={category._id}
              to={`/products?category=${category.slug}`}
              className="group relative min-h-[220px] overflow-hidden rounded-lg shadow-soft"
            >
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              <div className="absolute bottom-0 p-5 text-white drop-shadow-lg">
                <h3 className="font-display text-2xl font-extrabold">{category.name}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-white/90">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-shell py-8">
        <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="relative min-h-[270px] overflow-hidden rounded-lg bg-ink p-8 text-white">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=85"
              alt="store promotion"
              className="absolute inset-0 h-full w-full object-cover opacity-45"
            />
            <div className="relative">
              <p className="text-xs font-bold uppercase text-mint">Flash Sale</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold">
                Luxury picks up to 25% off
              </h2>
              <p className="mt-3 max-w-md text-sm text-white/78">
                Limited-time pricing across sneakers, luggage, audio, and daily essentials.
              </p>
            </div>
          </div>
          <div className="relative min-h-[270px] overflow-hidden rounded-lg bg-violet p-8 text-white">
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85"
              alt="home and lifestyle promotion"
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="relative">
              <p className="text-xs font-bold uppercase text-champagne">Recommended</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold">
                AI-guided bundles for better carts
              </h2>
              <p className="mt-3 max-w-md text-sm text-white/82">
                Frequently bought together logic is ready for smarter upsell flows.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ProductRail
        eyebrow="Featured"
        title="Editorial picks"
        products={uniqueCollections.featured.length ? uniqueCollections.featured : fallbackProducts}
        loading={loading}
      />
      <ProductRail
        eyebrow="Trending"
        title="What shoppers want now"
        products={uniqueCollections.trending.length ? uniqueCollections.trending : fallbackProducts}
        loading={loading}
      />
      <ProductRail
        eyebrow="Best Sellers"
        title="Proven favorites"
        products={
          uniqueCollections.bestSellers.length ? uniqueCollections.bestSellers : fallbackProducts
        }
        loading={loading}
      />
      <ProductRail
        eyebrow="New Arrivals"
        title="Fresh in store"
        products={
          uniqueCollections.newArrivals.length ? uniqueCollections.newArrivals : fallbackProducts
        }
        loading={loading}
      />

      <section className="container-shell py-10">
        <SectionHeader eyebrow="Reviews" title="Loved by modern shoppers" />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            'Premium UX and catalog depth.',
            'Checkout felt clean and trustworthy.',
            'ShopMate AI helped narrow choices quickly.'
          ].map((text, index) => (
            <div
              key={text}
              className="rounded-lg bg-white p-6 shadow-soft ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800"
            >
              <p className="text-champagne">★★★★★</p>
              <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
              <p className="mt-5 font-bold text-ink dark:text-white">Customer {index + 1}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;

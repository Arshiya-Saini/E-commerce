import { Filter, Grid2X2, SlidersHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../../api/axios.js';
import Button from '../../components/common/Button.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import SectionHeader from '../../components/common/SectionHeader.jsx';
import { ProductSkeleton } from '../../components/common/Skeleton.jsx';
import ProductCard from '../../components/product/ProductCard.jsx';
import { fallbackCategories, fallbackProducts } from '../../data/brand.js';

const ProductListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({ brands: [], categories: fallbackCategories });
  const [loading, setLoading] = useState(true);
  const [mobileFilters, setMobileFilters] = useState(false);
  const [draft, setDraft] = useState({
    category: searchParams.get('category') || '',
    brand: searchParams.get('brand') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    rating: searchParams.get('rating') || '',
    availability: searchParams.get('availability') || '',
    discount: searchParams.get('discount') || ''
  });

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/products?${searchParams.toString()}`);
        setProducts(data.products);
        setFilters(data.filters || filters);
      } catch {
        setProducts(fallbackProducts);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [searchParams]);

  useEffect(() => {
    setDraft({
      category: searchParams.get('category') || '',
      brand: searchParams.get('brand') || '',
      minPrice: searchParams.get('minPrice') || '',
      maxPrice: searchParams.get('maxPrice') || '',
      rating: searchParams.get('rating') || '',
      availability: searchParams.get('availability') || '',
      discount: searchParams.get('discount') || ''
    });
  }, [searchParams]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete('page');
    setSearchParams(next);
  };

  const applyFilters = () => {
    const next = new URLSearchParams(searchParams);
    Object.entries(draft).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    setSearchParams(next);
    setMobileFilters(false);
  };

  const clearFilters = () => {
    setDraft({ category: '', brand: '', minPrice: '', maxPrice: '', rating: '', availability: '', discount: '' });
    const keepSearch = searchParams.get('search');
    setSearchParams(keepSearch ? { search: keepSearch } : {});
  };

  const FilterPanel = (
    <aside className="space-y-5 rounded-lg bg-white p-5 shadow-soft ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-ink dark:text-white">Filters</h2>
        <Filter size={18} className="text-violet dark:text-mint" />
      </div>
      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
        Category
        <select
          value={draft.category}
          onChange={(event) => setDraft((current) => ({ ...current, category: event.target.value }))}
          className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 dark:border-slate-700 dark:bg-slate-800"
        >
          <option value="">All categories</option>
          {filters.categories?.map((category) => (
            <option key={category._id} value={category.slug}>{category.name}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
        Brand
        <select
          value={draft.brand}
          onChange={(event) => setDraft((current) => ({ ...current, brand: event.target.value }))}
          className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 dark:border-slate-700 dark:bg-slate-800"
        >
          <option value="">All brands</option>
          {filters.brands?.map((brand) => (
            <option key={brand} value={brand}>{brand}</option>
          ))}
        </select>
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          Min price
          <input
            value={draft.minPrice}
            onChange={(event) => setDraft((current) => ({ ...current, minPrice: event.target.value }))}
            className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 dark:border-slate-700 dark:bg-slate-800"
            inputMode="numeric"
          />
        </label>
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          Max price
          <input
            value={draft.maxPrice}
            onChange={(event) => setDraft((current) => ({ ...current, maxPrice: event.target.value }))}
            className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 dark:border-slate-700 dark:bg-slate-800"
            inputMode="numeric"
          />
        </label>
      </div>
      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
        Rating
        <select
          value={draft.rating}
          onChange={(event) => setDraft((current) => ({ ...current, rating: event.target.value }))}
          className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 dark:border-slate-700 dark:bg-slate-800"
        >
          <option value="">Any rating</option>
          <option value="4">4 stars and above</option>
          <option value="3">3 stars and above</option>
        </select>
      </label>
      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
        Availability
        <select
          value={draft.availability}
          onChange={(event) => setDraft((current) => ({ ...current, availability: event.target.value }))}
          className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 dark:border-slate-700 dark:bg-slate-800"
        >
          <option value="">All stock</option>
          <option value="in-stock">In stock</option>
          <option value="out-of-stock">Out of stock</option>
        </select>
      </label>
      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
        Discount
        <select
          value={draft.discount}
          onChange={(event) => setDraft((current) => ({ ...current, discount: event.target.value }))}
          className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 dark:border-slate-700 dark:bg-slate-800"
        >
          <option value="">Any discount</option>
          <option value="10">10% or more</option>
          <option value="20">20% or more</option>
          <option value="30">30% or more</option>
        </select>
      </label>
      <div className="grid grid-cols-2 gap-2">
        <Button onClick={applyFilters}>Apply</Button>
        <Button variant="secondary" onClick={clearFilters}>Clear</Button>
      </div>
    </aside>
  );

  return (
    <div className="container-shell py-8">
      <SectionHeader
        eyebrow="Shop"
        title={searchParams.get('search') ? `Results for "${searchParams.get('search')}"` : 'Explore Velora'}
        description="Search, filter, and sort premium products by category, brand, price, rating, availability, and discount."
      />
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Button variant="secondary" className="lg:hidden" onClick={() => setMobileFilters((value) => !value)}>
          <SlidersHorizontal size={18} /> Filters
        </Button>
        <div className="ml-auto flex items-center gap-2">
          <Grid2X2 size={18} className="text-slate-400" />
          <select
            value={searchParams.get('sort') || ''}
            onChange={(event) => updateParam('sort', event.target.value)}
            className="h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            <option value="">Recommended</option>
            <option value="price-low-high">Price Low to High</option>
            <option value="price-high-low">Price High to Low</option>
            <option value="popularity">Popularity</option>
            <option value="newest">Newest</option>
            <option value="best-rated">Best Rated</option>
          </select>
        </div>
      </div>
      {mobileFilters && <div className="mb-5 lg:hidden">{FilterPanel}</div>}
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="hidden lg:block">{FilterPanel}</div>
        <div>
          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => <ProductSkeleton key={index} />)}
            </div>
          ) : products.length ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => <ProductCard key={product._id} product={product} />)}
            </div>
          ) : (
            <EmptyState title="No products found" message="Try removing a filter or searching for another product." actionLabel="Reset shop" actionTo="/products" />
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductListing;

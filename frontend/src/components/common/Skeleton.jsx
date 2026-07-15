export const ProductSkeleton = () => (
  <div className="overflow-hidden rounded-lg bg-white shadow-soft ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800">
    <div className="skeleton h-64 animate-shimmer" />
    <div className="space-y-3 p-4">
      <div className="skeleton h-4 w-24 animate-shimmer rounded" />
      <div className="skeleton h-5 w-3/4 animate-shimmer rounded" />
      <div className="skeleton h-4 w-1/2 animate-shimmer rounded" />
      <div className="skeleton h-10 w-full animate-shimmer rounded-lg" />
    </div>
  </div>
);

export const LineSkeleton = ({ className = '' }) => (
  <div className={`skeleton animate-shimmer rounded ${className}`} />
);

import { PackageOpen } from 'lucide-react';
import Button from './Button.jsx';

const EmptyState = ({ title, message, actionLabel, actionTo }) => (
  <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center shadow-soft dark:border-slate-700 dark:bg-slate-900">
    <PackageOpen className="mx-auto mb-4 text-violet dark:text-mint" size={42} />
    <h3 className="font-display text-xl font-bold text-ink dark:text-white">{title}</h3>
    <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">{message}</p>
    {actionLabel && actionTo && (
      <Button as="a" href={actionTo} className="mt-6">
        {actionLabel}
      </Button>
    )}
  </div>
);

export default EmptyState;

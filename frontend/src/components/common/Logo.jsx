import { Gem } from 'lucide-react';
import { Link } from 'react-router-dom';
import { brand } from '../../data/brand.js';

const Logo = ({ compact = false }) => (
  <Link to="/" className="flex items-center gap-2" aria-label="Velora home">
    <span className="grid h-10 w-10 place-items-center rounded-lg bg-ink text-white shadow-glow dark:bg-white dark:text-ink">
      <Gem size={22} strokeWidth={2.4} />
    </span>
    {!compact && (
      <span>
        <span className="block font-display text-xl font-extrabold leading-none text-ink dark:text-white">
          {brand.name}
        </span>
        <span className="hidden text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400 sm:block">
          AI Commerce
        </span>
      </span>
    )}
  </Link>
);

export default Logo;

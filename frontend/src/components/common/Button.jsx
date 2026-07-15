const variants = {
  primary:
    'bg-ink text-white hover:bg-violet focus:ring-violet dark:bg-white dark:text-ink dark:hover:bg-mint',
  secondary:
    'bg-white text-ink ring-1 ring-slate-200 hover:bg-slate-50 focus:ring-violet dark:bg-slate-900 dark:text-white dark:ring-slate-700 dark:hover:bg-slate-800',
  ghost:
    'bg-transparent text-slate-700 hover:bg-slate-100 focus:ring-violet dark:text-slate-200 dark:hover:bg-slate-800',
  accent: 'bg-mint text-ink hover:bg-champagne focus:ring-mint'
};

const Button = ({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const sizes = {
    sm: 'h-9 px-3 text-sm',
    md: 'h-11 px-5 text-sm',
    lg: 'h-12 px-6 text-base'
  };

  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:focus:ring-offset-ink ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Button;

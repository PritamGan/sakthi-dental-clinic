import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-brand-600 text-white shadow-[0_12px_24px_-10px_rgba(115,86,179,0.7)] hover:bg-brand-700 hover:-translate-y-0.5 dark:bg-brand-500 dark:hover:bg-brand-400',
  secondary:
    'bg-white text-slate-800 shadow-xs ring-1 ring-slate-200 hover:bg-slate-50 hover:-translate-y-0.5 dark:bg-white/10 dark:text-white dark:ring-white/15 dark:hover:bg-white/15',
  accent:
    'bg-accent-500 text-white shadow-[0_12px_24px_-10px_rgba(245,73,138,0.7)] hover:bg-accent-600 hover:-translate-y-0.5',
  ghost:
    'text-brand-700 hover:bg-brand-50 dark:text-brand-200 dark:hover:bg-white/10',
  // For coloured / dark backgrounds
  outline: 'text-white ring-1 ring-white/40 hover:bg-white/10 hover:-translate-y-0.5',
  inverse: 'bg-white text-slate-900 shadow-xs hover:bg-brand-50 hover:-translate-y-0.5',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-[15px]',
  lg: 'px-7 py-3.5 text-base',
};

/**
 * One component for all buttons / links.
 *  - `to`      -> internal link (React Router)
 *  - `href`    -> external link, phone, mail
 *  - neither   -> <button>
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}) {
  const classes = [
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
    'active:translate-y-0 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60',
    VARIANTS[variant],
    SIZES[size],
    className,
  ].join(' ');

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}

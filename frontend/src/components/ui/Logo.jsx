import { Link } from 'react-router-dom';
import { SITE } from '../../data/site';

export default function Logo({ className = '' }) {
  return (
    <Link to="/" className={`group inline-flex items-center gap-3 ${className}`} aria-label={`${SITE.name} home`}>
      <span className="relative grid size-11 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-brand-500 to-accent-500 shadow-[0_8px_20px_-8px_rgba(115,86,179,0.6)] transition-transform duration-200 group-hover:scale-105">
        <svg viewBox="0 0 64 64" className="size-7" aria-hidden="true">
          <path
            d="M40.4 13.3c-3.4 0-5.4 1.8-8.4 1.8s-5-1.8-8.4-1.8c-6.4 0-10.6 4.8-10.6 11 0 4 1.6 6.8 3.2 9.8 1.6 3.2 2.4 7 2.8 11.4.2 3 1.8 4.8 4 4.8 2.6 0 3.6-2 4.4-5 .8-3.2 1.8-5.8 4.6-5.8s3.8 2.6 4.6 5.8c.8 3 1.8 5 4.4 5 2.2 0 3.8-1.8 4-4.8.4-4.4 1.2-8.2 2.8-11.4 1.6-3 3.2-5.8 3.2-9.8 0-6.2-4.2-11-10.6-11z"
            fill="#fff"
          />
        </svg>
        <span
          className="absolute -right-1 -top-1 size-2.5 rounded-full bg-accent-300 ring-2 ring-white dark:ring-night-950"
          aria-hidden="true"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold tracking-tight text-ink">{SITE.shortName}</span>
        <span className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-ink-muted">
          Dental Clinic
        </span>
      </span>
    </Link>
  );
}

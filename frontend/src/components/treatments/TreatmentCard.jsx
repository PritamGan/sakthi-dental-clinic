import { ChevronDown } from 'lucide-react';
import { CATEGORIES } from '../../data/treatments';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import RichText from '../ui/RichText';

/**
 * One treatment card. The full description is collapsed by default and opens
 * with the "Read more" button (and when linked with /treatments#slug).
 */
export default function TreatmentCard({ treatment, isExpanded, onToggle, delay = 0 }) {
  const category = CATEGORIES.find((c) => c.id === treatment.category);

  return (
    <Reveal delay={delay} className="h-full">
      <article
        id={treatment.slug}
        className="flex h-full scroll-mt-28 flex-col rounded-3xl bg-white p-7 shadow-card ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-soft dark:bg-night-900 dark:ring-night-700"
      >
        <div className="flex items-start gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-brand-100 to-accent-100 text-brand-700 dark:from-brand-500/25 dark:to-accent-500/25 dark:text-brand-200">
            <Icon name={treatment.icon} className="size-7" />
          </span>
          <div className="min-w-0">
            <span className="inline-block rounded-full bg-surface-soft px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-700 dark:bg-night-800 dark:text-brand-300">
              {category ? category.label : ''}
            </span>
            <h3 className="mt-2 text-xl font-bold text-ink">{treatment.name}</h3>
          </div>
        </div>

        <p className="mt-4 leading-relaxed text-ink-muted">{treatment.short}</p>

        <div id={`${treatment.slug}-details`} className={`grid transition-[grid-template-rows] duration-300 ease-out ${isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
          <div className="overflow-hidden">
            <p className="pt-4 text-[15px] leading-relaxed text-ink">
              <RichText text={treatment.description} />
            </p>
          </div>
        </div>

        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={`${treatment.slug}-details`}
          onClick={onToggle}
          className="mt-auto inline-flex cursor-pointer items-center gap-1.5 pt-4 text-sm font-semibold text-brand-700 hover:text-brand-800 dark:text-brand-300 dark:hover:text-brand-200"
        >
          {isExpanded ? 'Show less' : 'Read more'}
          <ChevronDown className={`size-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </article>
    </Reveal>
  );
}

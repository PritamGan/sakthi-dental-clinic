import Reveal from './Reveal';

/**
 * Section title block used on every page.
 *  - eyebrow: small label above the title
 *  - title:   the <h2>
 *  - lead:    optional paragraph under the title
 */
export default function SectionHeading({ eyebrow, title, lead, align = 'center', className = '' }) {
  return (
    <Reveal className={`mx-auto max-w-2xl ${align === 'center' ? 'text-center' : 'text-left'} ${className}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-700 dark:bg-brand-500/15 dark:text-brand-200">
          <span className="size-1.5 rounded-full bg-accent-500" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{title}</h2>
      {lead && <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">{lead}</p>}
    </Reveal>
  );
}

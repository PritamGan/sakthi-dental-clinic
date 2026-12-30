import Container from './Container';
import Reveal from './Reveal';

/**
 * Header block for inner pages (About, Treatments, FAQ, Contact...).
 * `image` (optional) is shown faintly behind the text.
 */
export default function PageHero({ eyebrow, title, lead, image, children }) {
  return (
    <section className="relative isolate overflow-hidden bg-surface-alt">
      {image && (
        <>
          <img
            src={image}
            alt=""
            className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25 dark:opacity-20"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-surface-alt via-surface-alt/85 to-surface-alt" />
        </>
      )}

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-brand-200/50 blur-3xl dark:bg-brand-500/15" />
        <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-accent-200/40 blur-3xl dark:bg-accent-500/10" />
      </div>

      <Container className="py-16 text-center sm:py-24">
        <Reveal className="mx-auto max-w-3xl">
          {eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-700 ring-1 ring-brand-200 dark:bg-white/5 dark:text-brand-200 dark:ring-white/10">
              {eyebrow}
            </span>
          )}
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">{title}</h1>
          {lead && <p className="mt-5 text-lg leading-relaxed text-ink-muted">{lead}</p>}
          {children}
        </Reveal>
      </Container>
    </section>
  );
}

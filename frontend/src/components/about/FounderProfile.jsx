import { Quote } from 'lucide-react';
import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import RichText from '../ui/RichText';
import SectionHeading from '../ui/SectionHeading';
import { FOUNDER } from '../../data/about';

export default function FounderProfile() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-md pb-10 lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute inset-4 -z-10 rounded-[3rem] bg-linear-to-tr from-brand-200/70 to-accent-200/70 blur-2xl dark:from-brand-500/20 dark:to-accent-500/20"
            />
            {FOUNDER.photo ? (
              <div className="overflow-hidden rounded-b-[2.5rem] rounded-t-[999px] shadow-soft ring-8 ring-white dark:ring-night-800">
                <img
                  src={FOUNDER.photo}
                  width="800"
                  height="1000"
                  alt={`${FOUNDER.name}, founder of Sakthi Dental Clinic`}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-cover"
                />
              </div>
            ) : (
              <FounderCard />
            )}
            <div className="absolute bottom-0 left-6 rounded-2xl bg-white px-5 py-4 shadow-card ring-1 ring-line sm:left-auto sm:right-6 dark:bg-night-900 dark:ring-night-700">
              <p className="font-display text-base font-bold text-ink">{FOUNDER.name}</p>
              <p className="text-xs text-ink-muted">{FOUNDER.role}</p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionHeading align="left" eyebrow="About us" title={FOUNDER.sectionTitle} lead={FOUNDER.subtitle} />
            </Reveal>
            <Reveal delay={100}>
              {FOUNDER.paragraphs.map((paragraph) => (
                <RichText
                  key={paragraph.slice(0, 32)}
                  as="p"
                  text={paragraph}
                  className="mt-4 text-[17px] leading-relaxed text-ink-muted"
                />
              ))}
            </Reveal>

            <Reveal delay={150}>
              <ol className="mt-10 grid gap-4 sm:grid-cols-3">
                {FOUNDER.milestones.map((milestone, index) => (
                  <li
                    key={milestone.label}
                    className="relative rounded-2xl bg-surface-alt p-5 ring-1 ring-line dark:bg-night-900 dark:ring-night-700"
                  >
                    <span className="absolute right-4 top-3 font-display text-4xl font-extrabold text-brand-200/60 dark:text-brand-500/20" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <p className="relative font-display text-2xl font-bold text-ink">{milestone.value}</p>
                    <p className="relative text-sm text-ink-muted">{milestone.label}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

// Shown when no real photo of the founder is available yet: a quote card that
// does not put a stock model's face on a real person's name.
function FounderCard() {
  return (
    <div className="relative flex aspect-[4/5] flex-col items-center justify-center gap-6 overflow-hidden rounded-b-[2.5rem] rounded-t-[999px] bg-linear-to-br from-brand-700 via-brand-600 to-accent-500 px-10 pt-20 text-center text-white shadow-soft ring-8 ring-white dark:ring-night-800 sm:px-12">
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute -right-16 -top-16 size-56 rounded-full bg-white/10" />
        <div className="absolute -bottom-24 -left-12 size-72 rounded-full bg-white/10" />
      </div>
      <Quote className="relative size-12 text-white/50" aria-hidden="true" />
      <p className="relative font-display text-2xl font-bold leading-snug sm:text-3xl">
        &ldquo;{FOUNDER.quote}&rdquo;
      </p>
      <p className="relative text-xs font-bold uppercase tracking-[0.18em] text-white/85">
        {FOUNDER.name} &middot; Founder
      </p>
    </div>
  );
}

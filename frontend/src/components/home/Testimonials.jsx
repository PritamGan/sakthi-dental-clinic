import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import Container from '../ui/Container';
import InitialsAvatar from '../ui/InitialsAvatar';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import { TESTIMONIALS } from '../../data/testimonials';

const ROTATE_EVERY_MS = 6000;

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = TESTIMONIALS.length;

  const prefersReducedMotion = useMemo(
    () => Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches),
    []
  );

  // Rotate the highlighted quote automatically; pauses while hovered or focused
  useEffect(() => {
    if (paused || prefersReducedMotion) return undefined;
    const id = setInterval(() => setActive((current) => (current + 1) % count), ROTATE_EVERY_MS);
    return () => clearInterval(id);
  }, [paused, prefersReducedMotion, count]);

  const goTo = (index) => setActive((index + count) % count);

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Patients Say"
          lead="Real stories from families who trust us with their smiles."
        />

        <Reveal>
          <div
            role="group"
            aria-roledescription="carousel"
            aria-label="Patient testimonials"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {TESTIMONIALS.map((item, index) => {
                const isActive = index === active;
                return (
                  <article
                    key={item.name}
                    aria-hidden={!isActive ? 'true' : undefined}   // only the active card is shown on small screens
                    className={`relative flex flex-col rounded-3xl p-7 transition-all duration-500 sm:p-8 ${
                      isActive
                        ? 'bg-white shadow-soft ring-2 ring-brand-400 lg:-translate-y-2 dark:bg-night-900'
                        : 'hidden bg-white shadow-card ring-1 ring-line lg:block dark:bg-night-900 dark:ring-night-700'
                    }`}
                  >
                    <Quote className="size-9 text-accent-400" aria-hidden="true" />
                    <p className="mt-4 flex-1 text-lg leading-relaxed text-ink">“{item.quote}”</p>
                    <div className="mt-6 flex items-center gap-3">
                      <InitialsAvatar name={item.name} />
                      <div>
                        <p className="font-semibold text-ink">- {item.name}</p>
                        <p className="text-sm text-ink-muted">{item.role}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-10 flex items-center justify-center gap-6">
              <button
                type="button"
                onClick={() => goTo(active - 1)}
                aria-label="Previous testimonial"
                className="grid size-11 cursor-pointer place-items-center rounded-full bg-white text-ink shadow-xs ring-1 ring-line transition hover:bg-brand-50 hover:text-brand-700 active:scale-95 dark:bg-night-900 dark:ring-night-700 dark:hover:bg-white/10 dark:hover:text-brand-300"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>

              <div className="flex gap-2" role="tablist" aria-label="Choose testimonial">
                {TESTIMONIALS.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    role="tab"
                    aria-selected={index === active}
                    aria-label={`Testimonial ${index + 1}`}
                    onClick={() => goTo(index)}
                    className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                      index === active ? 'w-8 bg-brand-600 dark:bg-brand-400' : 'w-2.5 bg-slate-300 hover:bg-brand-300 dark:bg-night-700 dark:hover:bg-night-600'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => goTo(active + 1)}
                aria-label="Next testimonial"
                className="grid size-11 cursor-pointer place-items-center rounded-full bg-white text-ink shadow-xs ring-1 ring-line transition hover:bg-brand-50 hover:text-brand-700 active:scale-95 dark:bg-night-900 dark:ring-night-700 dark:hover:bg-white/10 dark:hover:text-brand-300"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

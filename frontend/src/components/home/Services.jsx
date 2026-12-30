import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../ui/Button';
import Container from '../ui/Container';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import { FEATURED_TREATMENTS } from '../../data/treatments';

export default function Services() {
  return (
    <section className="bg-surface-alt py-20 sm:py-28 dark:bg-night-950">
      <Container>
        <SectionHeading
          eyebrow="Our core treatments"
          title="Explore Our Services"
          lead="From routine cleanings to braces and implants, every treatment is delivered with the same gentle, careful approach."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_TREATMENTS.map((treatment, index) => (
            <Reveal key={treatment.slug} delay={index * 80}>
              <Link
                to={`/treatments#${treatment.slug}`}
                className="group block h-full rounded-3xl bg-white p-7 shadow-card ring-1 ring-line transition duration-300 hover:-translate-y-1.5 hover:shadow-soft dark:bg-night-900 dark:ring-night-700"
              >
                <span className="grid size-14 place-items-center rounded-2xl bg-linear-to-br from-brand-100 to-accent-100 text-brand-700 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3 dark:from-brand-500/25 dark:to-accent-500/25 dark:text-brand-200">
                  <Icon name={treatment.icon} className="size-7" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-ink">{treatment.featuredName}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{treatment.short}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 dark:text-brand-300">
                  Learn more
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <Button to="/treatments" variant="secondary" size="lg">
            View Full List of Treatments <ArrowRight className="size-5" aria-hidden="true" />
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}

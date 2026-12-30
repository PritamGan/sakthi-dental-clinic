import { ArrowUpRight } from 'lucide-react';
import Container from '../ui/Container';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import { AMENITIES, SITE } from '../../data/site';

export default function Amenities() {
  return (
    <section className="bg-surface-alt py-20 sm:py-28 dark:bg-night-950">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1">
            <SectionHeading
              align="left"
              eyebrow="Clinic highlights"
              title="Clinic Facilities"
              lead="A calm, accessible clinic in central Hosur, designed around your comfort."
            />
            <ul className="mt-8 space-y-3">
              {AMENITIES.map((amenity) => (
                <li
                  key={amenity.title}
                  className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-xs ring-1 ring-line dark:bg-night-900 dark:ring-night-700"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-200">
                    <Icon name={amenity.icon} className="size-6" />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{amenity.title}</p>
                    {amenity.text && <p className="text-sm text-ink-muted">{amenity.text}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={150} className="relative order-1 pb-14 lg:order-2">
            <div className="overflow-hidden rounded-[2.5rem] shadow-soft ring-1 ring-line dark:ring-night-700">
              <img
                src="/images/clinic-interior-teal.webp"
                width="1200"
                height="804"
                alt="Bright, modern treatment room at the clinic"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute inset-x-6 bottom-0 rounded-3xl bg-white p-5 shadow-soft ring-1 ring-line sm:left-auto sm:right-6 sm:w-80 dark:bg-night-900 dark:ring-night-700">
              <p className="font-display text-lg font-bold text-ink">{SITE.address.line2.split(',')[0]}, Tamil Nadu</p>
              <p className="mt-1 text-sm text-ink-muted">{SITE.address.line1}</p>
              <a
                href={SITE.address.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300"
              >
                Get directions <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

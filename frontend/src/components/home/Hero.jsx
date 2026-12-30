import { CalendarCheck, Clock, HeartHandshake, Phone, Sparkles } from 'lucide-react';
import Button from '../ui/Button';
import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import { HERO_STATS, primaryPhone, SITE } from '../../data/site';

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Soft pastel colour washes behind the hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 right-[-12%] h-[38rem] w-[38rem] rounded-full bg-brand-100/80 blur-3xl dark:bg-brand-500/15" />
        <div className="absolute bottom-[-25%] left-[-12%] h-[30rem] w-[30rem] rounded-full bg-accent-100/70 blur-3xl dark:bg-accent-500/10" />
      </div>

      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:py-24">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-sm font-semibold text-brand-700 ring-1 ring-brand-200 backdrop-blur dark:bg-white/5 dark:text-brand-200 dark:ring-white/10">
            <Sparkles className="size-4 text-accent-500" aria-hidden="true" />
            Gentle dental care in {SITE.city}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl xl:text-6xl">
            Specialized Dental Care for{' '}
            <span className="bg-linear-to-r from-brand-600 via-brand-500 to-accent-500 bg-clip-text text-transparent dark:from-brand-300 dark:via-brand-300 dark:to-accent-300">
              Women, Children &amp; Families
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
            Experience compassionate, expert-led dental services tailored to your needs, all in a
            modern and welcoming environment.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button to="/contact?intent=appointment" size="lg">
              <CalendarCheck className="size-5" aria-hidden="true" /> Fix an Appointment
            </Button>
            <Button href={primaryPhone.href} variant="secondary" size="lg">
              <Phone className="size-5" aria-hidden="true" /> Emergency Dental Support
            </Button>
          </div>

          <dl className="mt-12 grid grid-cols-3 divide-x divide-line border-t border-line pt-6 dark:divide-night-700 dark:border-night-700">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col px-3 text-center first:pl-0 sm:px-6">
                <dt className="order-2 mt-1 block text-xs leading-snug text-ink-muted sm:text-sm">{stat.label}</dt>
                <dd className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={150} className="relative mx-auto w-full max-w-md lg:ml-auto lg:max-w-lg">
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rounded-[3rem] bg-linear-to-tr from-brand-200/70 to-accent-200/70 blur-2xl dark:from-brand-500/20 dark:to-accent-500/20"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-b-[2.5rem] rounded-t-[999px] shadow-soft ring-8 ring-white/70 dark:ring-white/10">
            <img
              src="/images/doctor-portrait.webp"
              width="900"
              height="1125"
              alt="A smiling Indian woman doctor in a white coat with a stethoscope, arms crossed"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="absolute -left-4 top-12 hidden animate-float items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-card ring-1 ring-line backdrop-blur sm:flex dark:bg-night-800/95 dark:ring-night-700">
            <span className="grid size-10 place-items-center rounded-xl bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-200">
              <Clock className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Open all days</p>
              <p className="text-xs text-ink-muted">{SITE.timings.days}</p>
            </div>
          </div>

          <div className="absolute -right-4 bottom-14 hidden animate-float items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-card ring-1 ring-line backdrop-blur [animation-delay:2s] sm:flex dark:bg-night-800/95 dark:ring-night-700">
            <span className="grid size-10 place-items-center rounded-xl bg-accent-100 text-accent-600 dark:bg-accent-500/20 dark:text-accent-300">
              <HeartHandshake className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Women &amp; child friendly</p>
              <p className="text-xs text-ink-muted">Personalized patient care</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

import { CalendarCheck, Phone } from 'lucide-react';
import Button from './Button';
import Container from './Container';
import Reveal from './Reveal';
import { primaryPhone } from '../../data/site';

/**
 * "Book a visit" banner reused at the bottom of most pages.
 */
export default function CtaBand({
  title = 'Ready for a healthier, brighter smile?',
  text = "Book a visit with our friendly team and experience dental care that's gentle, modern and tailored to you.",
}) {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-linear-to-br from-brand-700 via-brand-600 to-accent-500 px-6 py-14 text-center shadow-soft sm:px-16">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute -left-16 -top-16 size-56 rounded-full bg-white/10" />
              <div className="absolute -bottom-24 -right-10 size-72 rounded-full bg-white/10" />
              <div className="absolute right-24 top-8 size-3 rounded-full bg-white/40" />
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/85">{text}</p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button to="/contact?intent=appointment" variant="inverse" size="lg">
                <CalendarCheck className="size-5" /> Fix an Appointment
              </Button>
              <Button href={primaryPhone.href} variant="outline" size="lg">
                <Phone className="size-5" /> Call {primaryPhone.label}
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

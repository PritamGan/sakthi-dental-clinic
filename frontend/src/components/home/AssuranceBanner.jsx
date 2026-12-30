import { Phone, ShieldCheck } from 'lucide-react';
import Button from '../ui/Button';
import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import { primaryPhone } from '../../data/site';

// Welcome / assurance banner with the exact message from the clinic.
export default function AssuranceBanner() {
  return (
    <section aria-label="Welcome message" className="relative isolate overflow-hidden">
      <img
        src="/images/clinic-interior-wide.webp"
        alt=""
        width="1920"
        height="640"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-brand-800/95 via-brand-700/90 to-accent-600/85" />

      <Container className="py-14 sm:py-20">
        <Reveal className="flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
          <div className="flex flex-col items-center gap-6 lg:flex-row">
            <span className="hidden size-16 shrink-0 place-items-center rounded-2xl bg-white/15 text-white ring-1 ring-white/25 sm:grid">
              <ShieldCheck className="size-8" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">Welcome to Sakthi Dental Clinic</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                You are always in safe hands.
              </h2>
              <p className="mt-2 text-lg text-white/85">We are ready to help, anytime.</p>
            </div>
          </div>
          <Button href={primaryPhone.href} variant="inverse" size="lg" className="shrink-0">
            <Phone className="size-5" aria-hidden="true" /> Call us now
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}

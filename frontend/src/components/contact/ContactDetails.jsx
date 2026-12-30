import { ArrowUpRight, Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { SITE } from '../../data/site';

const detailClass = 'flex gap-4';

function IconTile({ children }) {
  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-200">
      {children}
    </span>
  );
}

// "Reach us" – address, email, phone and timings with matching icons.
export default function ContactDetails() {
  return (
    <div className="rounded-[2rem] bg-surface-alt p-6 ring-1 ring-line sm:p-8 dark:bg-night-900 dark:ring-night-700">
      <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">Reach us</h2>
      <p className="mt-2 text-ink-muted">Call, write or drop by, we are happy to help.</p>

      <ul className="mt-7 space-y-6 text-[15px] text-ink">
        <li className={detailClass}>
          <IconTile>
            <MapPin className="size-6" aria-hidden="true" />
          </IconTile>
          <div>
            <p className="font-semibold">Address:</p>
            <p className="mt-1 leading-relaxed text-ink-muted">
              {SITE.address.line1}
              <br />
              {SITE.address.line2}
            </p>
            <a
              href={SITE.address.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300"
            >
              <Navigation className="size-4" aria-hidden="true" /> Open in Google Maps
            </a>
          </div>
        </li>

        <li className={detailClass}>
          <IconTile>
            <Mail className="size-6" aria-hidden="true" />
          </IconTile>
          <div>
            <p className="font-semibold">Email:</p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-1 block text-ink-muted transition-colors hover:text-brand-700 dark:hover:text-brand-300"
            >
              {SITE.email}
            </a>
          </div>
        </li>

        <li className={detailClass}>
          <IconTile>
            <Phone className="size-6" aria-hidden="true" />
          </IconTile>
          <div>
            <p className="font-semibold">Phone:</p>
            {SITE.phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="mt-1 block text-ink-muted transition-colors hover:text-brand-700 dark:hover:text-brand-300"
              >
                {phone.label}
              </a>
            ))}
          </div>
        </li>

        <li className={detailClass}>
          <IconTile>
            <Clock className="size-6" aria-hidden="true" />
          </IconTile>
          <div>
            <p className="font-semibold">Timings:</p>
            <p className="mt-1 text-ink-muted">
              <strong className="font-semibold text-ink">{SITE.timings.days}</strong>: {SITE.timings.hours}
            </p>
          </div>
        </li>
      </ul>

      {/* Stylised map card (keeps the page fast: no third-party map script) */}
      <a
        href={SITE.address.mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="group relative mt-8 block overflow-hidden rounded-3xl bg-linear-to-br from-brand-100 via-white to-accent-100 p-6 ring-1 ring-line transition hover:shadow-card dark:from-brand-500/20 dark:via-night-800 dark:to-accent-500/20 dark:ring-night-700"
      >
        <div aria-hidden="true" className="absolute inset-0 opacity-50 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:28px_28px] dark:opacity-30" />
        <div className="relative flex items-center gap-4">
          <span className="grid size-12 place-items-center rounded-full bg-white text-accent-500 shadow-card dark:bg-night-900">
            <MapPin className="size-6" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-lg font-bold text-ink">Find us on the map</p>
            <p className="text-sm text-ink-muted">Sakthi Dental Clinic, {SITE.address.line1}</p>
          </div>
          <ArrowUpRight
            className="ml-auto size-6 text-brand-700 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-brand-300"
            aria-hidden="true"
          />
        </div>
      </a>
    </div>
  );
}

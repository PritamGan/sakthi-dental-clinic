import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Container from '../ui/Container';
import Logo from '../ui/Logo';
import SocialIcon from '../ui/SocialIcons';
import { SITE, SOCIALS } from '../../data/site';
import { TREATMENTS } from '../../data/treatments';

const KEY_TREATMENTS = [
  'teeth-cleaning-scaling',
  'tooth-filling',
  'dental-implants',
  'root-canal-therapy',
  'orthodontic-braces',
  'teeth-whitening-bleaching',
].map((slug) => TREATMENTS.find((t) => t.slug === slug));

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/treatments', label: 'Treatments' },
  { to: '/faq', label: 'FAQs' },
  { to: '/privacy', label: 'Privacy Policy' },
];

const linkClass = 'text-ink-muted transition-colors hover:text-brand-700 dark:hover:text-brand-300';

export default function Footer() {
  const year = new Date().getFullYear();
  const socialLinks = SOCIALS.filter((social) => social.href && social.href !== '#');

  return (
    <footer className="border-t border-line bg-surface-alt dark:bg-night-950">
      <Container className="py-14 lg:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-muted">
              Trusted dental care for women, children and families in Hosur, from general
              consultations to advanced procedures like implants and orthodontics.
            </p>
            {socialLinks.length > 0 && (
              <ul className="mt-6 flex gap-2" aria-label="Social media">
                {socialLinks.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className="grid size-11 place-items-center rounded-full bg-white text-ink-muted shadow-xs ring-1 ring-line transition hover:-translate-y-0.5 hover:text-brand-700 dark:bg-night-800 dark:ring-night-700 dark:hover:text-brand-300"
                    >
                      <SocialIcon name={social.icon} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav className="lg:col-span-2" aria-label="Footer quick links">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ink">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-[15px]">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ink">Key Treatments</h3>
            <ul className="mt-5 space-y-3 text-[15px]">
              {KEY_TREATMENTS.map((treatment) => (
                <li key={treatment.slug}>
                  <Link to={`/treatments#${treatment.slug}`} className={linkClass}>
                    {treatment.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ink">Contact</h3>
            <ul className="mt-5 space-y-4 text-[15px] text-ink-muted">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-brand-600 dark:text-brand-300" aria-hidden="true" />
                <span>
                  {SITE.address.line1}
                  <br />
                  {SITE.address.line2}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-5 shrink-0 text-brand-600 dark:text-brand-300" aria-hidden="true" />
                <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-brand-700 dark:hover:text-brand-300">
                  {SITE.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-brand-600 dark:text-brand-300" aria-hidden="true" />
                <span className="flex flex-col">
                  {SITE.phones.map((phone) => (
                    <a key={phone.href} href={phone.href} className="transition-colors hover:text-brand-700 dark:hover:text-brand-300">
                      {phone.label}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-brand-600 dark:text-brand-300" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-ink">Timings:</strong>
                  <br />
                  {SITE.timings.days}: {SITE.timings.hours}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between dark:border-night-700">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p className="flex gap-5">
            <Link to="/privacy" className={linkClass}>
              Privacy Policy
            </Link>
            <Link to="/admin" className={linkClass}>
              Staff inbox
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}

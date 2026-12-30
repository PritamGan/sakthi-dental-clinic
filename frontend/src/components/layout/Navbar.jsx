import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { CalendarCheck, Menu, Phone, X } from 'lucide-react';
import Button from '../ui/Button';
import Container from '../ui/Container';
import Logo from '../ui/Logo';
import ThemeToggle from './ThemeToggle';
import { NAV_LINKS, primaryPhone } from '../../data/site';

const linkClass = ({ isActive }) =>
  [
    'rounded-full px-4 py-2 text-[15px] font-medium transition-colors',
    isActive
      ? 'bg-brand-50 font-semibold text-brand-700 dark:bg-brand-500/15 dark:text-brand-200'
      : 'text-ink-muted hover:bg-surface-soft hover:text-ink dark:hover:bg-white/10',
  ].join(' ');

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Solid, blurred header once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock page scroll while the mobile menu is open, close it with Escape
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const isSolid = scrolled || menuOpen;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        isSolid
          ? 'border-line bg-surface/85 shadow-sm backdrop-blur-xl dark:bg-night-950/80'
          : 'border-transparent bg-transparent'
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-[76px]">
        <Logo />

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <div className="hidden sm:block">
            <Button to="/contact?intent=appointment" size="sm">
              <CalendarCheck className="size-4" /> Fix an Appointment
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="grid size-11 cursor-pointer place-items-center rounded-full text-ink transition-colors hover:bg-surface-soft lg:hidden dark:hover:bg-white/10"
          >
            {menuOpen ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full h-[calc(100dvh-4rem)] origin-top overflow-y-auto border-t border-line bg-surface transition-all duration-300 lg:hidden dark:border-night-700 dark:bg-night-950 ${
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <Container className="flex flex-col gap-1 py-6">
          {NAV_LINKS.map((link, index) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                [
                  'flex items-center justify-between rounded-2xl px-4 py-4 font-display text-xl font-semibold transition-colors',
                  isActive
                    ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-200'
                    : 'text-ink hover:bg-surface-soft dark:hover:bg-white/10',
                ].join(' ')
              }
            >
              {link.label}
            </NavLink>
          ))}

          <div className="mt-6 flex flex-col gap-3 border-t border-line pt-6 dark:border-night-700">
            <Button to="/contact?intent=appointment" size="lg">
              <CalendarCheck className="size-5" /> Fix an Appointment
            </Button>
            <Button href={primaryPhone.href} variant="secondary" size="lg">
              <Phone className="size-5" /> {primaryPhone.label}
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}

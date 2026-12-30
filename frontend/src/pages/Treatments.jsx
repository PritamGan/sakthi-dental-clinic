import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import CategoryFilter from '../components/treatments/CategoryFilter';
import TreatmentCard from '../components/treatments/TreatmentCard';
import CtaBand from '../components/ui/CtaBand';
import Container from '../components/ui/Container';
import PageHero from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import { CATEGORIES, getTreatment, TREATMENTS } from '../data/treatments';
import usePageMeta from '../lib/usePageMeta';

export default function Treatments() {
  const [category, setCategory] = useState('all');
  const [expanded, setExpanded] = useState(() => new Set());
  const { hash } = useLocation();

  usePageMeta({
    title: 'Treatments',
    description:
      'Explore all 15 treatments at Sakthi Dental Clinic, Hosur: cleaning & scaling, fillings, root canal, implants, dentures, laser dentistry, braces, clear aligners, whitening and more.',
  });

  const counts = useMemo(
    () =>
      CATEGORIES.reduce((acc, item) => {
        acc[item.id] = item.id === 'all' ? TREATMENTS.length : TREATMENTS.filter((t) => t.category === item.id).length;
        return acc;
      }, {}),
    []
  );

  const visibleTreatments = category === 'all' ? TREATMENTS : TREATMENTS.filter((t) => t.category === category);

  // Deep link (/treatments#veneers or from the footer): show all treatments,
  // expand that card and scroll to it.
  useEffect(() => {
    if (!hash) return;
    const slug = hash.slice(1);
    if (!getTreatment(slug)) return;

    setCategory('all');
    setExpanded((current) => new Set(current).add(slug));

    const timer = setTimeout(() => {
      const element = document.getElementById(slug);
      if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => clearTimeout(timer);
  }, [hash]);

  const toggle = (slug) =>
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });

  return (
    <>
      <PageHero
        eyebrow="Treatments"
        title="Explore Our Services"
        lead="Every treatment is explained clearly, so you know what to expect before you sit in the chair."
        image="/images/dental-exam.webp"
      />

      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <CategoryFilter active={category} onChange={setCategory} counts={counts} />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3" aria-live="polite">
            {visibleTreatments.map((treatment, index) => (
              <TreatmentCard
                key={treatment.slug}
                treatment={treatment}
                isExpanded={expanded.has(treatment.slug)}
                onToggle={() => toggle(treatment.slug)}
                delay={(index % 3) * 80}
              />
            ))}
          </div>

          <Reveal className="mt-12 text-center text-ink-muted">
            Not sure which treatment you need?{' '}
            <span className="font-semibold text-brand-700 dark:text-brand-300">Book a consultation and we will guide you.</span>
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}

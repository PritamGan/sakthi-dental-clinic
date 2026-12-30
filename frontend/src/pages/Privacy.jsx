import { Mail, MapPin, Phone } from 'lucide-react';
import Container from '../components/ui/Container';
import PageHero from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import RichText from '../components/ui/RichText';
import { PRIVACY } from '../data/privacy';
import { SITE } from '../data/site';
import usePageMeta from '../lib/usePageMeta';

function ContactBlock() {
  return (
    <ul className="mt-4 space-y-2 text-ink">
      <li className="flex gap-3">
        <MapPin className="mt-1 size-4 shrink-0 text-brand-600 dark:text-brand-300" aria-hidden="true" />
        <span>
          <strong className="font-semibold">Address:</strong> {SITE.address.full}
        </span>
      </li>
      <li className="flex gap-3">
        <Mail className="mt-1 size-4 shrink-0 text-brand-600 dark:text-brand-300" aria-hidden="true" />
        <span>
          <strong className="font-semibold">Email:</strong>{' '}
          <a href={`mailto:${SITE.email}`} className="text-brand-700 underline-offset-2 hover:underline dark:text-brand-300">
            {SITE.email}
          </a>
        </span>
      </li>
      <li className="flex gap-3">
        <Phone className="mt-1 size-4 shrink-0 text-brand-600 dark:text-brand-300" aria-hidden="true" />
        <span>
          <strong className="font-semibold">Phone:</strong> {SITE.phones.map((p) => p.label).join(' / ')}
        </span>
      </li>
    </ul>
  );
}

export default function Privacy() {
  usePageMeta({
    title: 'Privacy Policy',
    description:
      'Read the Privacy Policy of Sakthi Dental Clinic, Hosur: what information we collect, how we use cookies, data security, information sharing and how to contact us.',
  });

  return (
    <>
      <PageHero eyebrow="Legal" title={PRIVACY.title} lead="Last updated: December 2026" />

      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <div className="rounded-[2rem] bg-white p-7 shadow-card ring-1 ring-line sm:p-12 dark:bg-night-900 dark:ring-night-700">
            <Reveal>
              <RichText as="p" text={PRIVACY.intro} className="text-lg leading-relaxed text-ink" />
            </Reveal>

            {PRIVACY.sections.map((section, index) => (
              <Reveal key={section.title}>
                <h2 className="mt-10 text-2xl font-bold tracking-tight text-ink">
                  {index + 1}. {section.title}
                </h2>
                {section.blocks.map((block, blockIndex) =>
                  block.type === 'ul' ? (
                    <ul key={blockIndex} className="mt-4 list-disc space-y-2 pl-6 marker:text-brand-500">
                      {block.items.map((item) => (
                        <li key={item} className="leading-relaxed text-ink">
                          <RichText text={item} className="text-ink-muted" />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <RichText key={blockIndex} as="p" text={block.text} className="mt-4 leading-relaxed text-ink-muted" />
                  )
                )}
                {section.contact && <ContactBlock />}
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

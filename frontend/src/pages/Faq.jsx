import { CalendarCheck, Phone } from 'lucide-react';
import Accordion from '../components/ui/Accordion';
import Button from '../components/ui/Button';
import Container from '../components/ui/Container';
import PageHero from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import RichText from '../components/ui/RichText';
import { FAQS } from '../data/faqs';
import { primaryPhone } from '../data/site';
import usePageMeta from '../lib/usePageMeta';

const ITEMS = FAQS.map((faq, index) => ({ id: `faq-${index + 1}`, question: faq.question, answer: <RichText text={faq.answer} /> }));

export default function Faq() {
  usePageMeta({
    title: 'Frequently Asked Questions',
    description:
      'Answers to common dental questions from Sakthi Dental Clinic, Hosur: tooth pain, scaling, fillings, root canal, braces, wisdom teeth, implants, sensitivity and more.',
  });

  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Frequently Asked Questions"
        lead="Clear answers to the questions we hear most often in the clinic."
      />

      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <Reveal>
            <Accordion items={ITEMS} defaultOpen={0} />
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-10 flex flex-col items-center gap-6 rounded-3xl bg-surface-alt p-8 text-center ring-1 ring-line sm:flex-row sm:text-left dark:bg-night-900 dark:ring-night-700">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-200">
                <Phone className="size-6" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-ink">Still have a question?</h2>
                <p className="mt-1 text-ink-muted">
                  Call us directly or request a call back, our team is happy to help.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href={primaryPhone.href} variant="secondary">
                  <Phone className="size-4" aria-hidden="true" /> {primaryPhone.label}
                </Button>
                <Button to="/contact">
                  <CalendarCheck className="size-4" aria-hidden="true" /> Contact us
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

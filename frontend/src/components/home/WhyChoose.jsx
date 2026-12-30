import { ArrowRight } from 'lucide-react';
import Button from '../ui/Button';
import Container from '../ui/Container';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import { WHY_CHOOSE } from '../../data/site';

export default function WhyChoose() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="Our philosophy"
              title="Why Choose Sakthi Dental Clinic?"
              lead="We blend advanced dental technology with a warm, patient-friendly environment, so every visit feels comfortable and stress-free."
            />
            <Reveal className="mt-6">
              <Button to="/about" variant="ghost">
                More about us <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </Reveal>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {WHY_CHOOSE.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <article className="group h-full rounded-3xl bg-white p-7 shadow-card ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-soft dark:bg-night-900 dark:ring-night-700">
                  <span className="grid size-13 place-items-center rounded-2xl bg-linear-to-br from-brand-100 to-accent-100 text-brand-700 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3 dark:from-brand-500/25 dark:to-accent-500/25 dark:text-brand-200">
                    <Icon name={item.icon} className="size-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-muted">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

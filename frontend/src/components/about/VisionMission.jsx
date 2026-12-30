import Container from '../ui/Container';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import { VISION_MISSION } from '../../data/about';

const CARDS = [VISION_MISSION.mission, VISION_MISSION.vision];

export default function VisionMission() {
  return (
    <section className="bg-surface-alt py-20 sm:py-28 dark:bg-night-950">
      <Container>
        <SectionHeading eyebrow="Our vision & mission" title="Why we do what we do" />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {CARDS.map((card, index) => (
            <Reveal key={card.title} delay={index * 100}>
              <article className="relative h-full overflow-hidden rounded-3xl bg-white p-8 shadow-card ring-1 ring-line sm:p-10 dark:bg-night-900 dark:ring-night-700">
                <div
                  aria-hidden="true"
                  className={`absolute -right-16 -top-16 size-48 rounded-full blur-3xl ${
                    index === 0 ? 'bg-brand-200/60 dark:bg-brand-500/15' : 'bg-accent-200/60 dark:bg-accent-500/15'
                  }`}
                />
                <span className="relative grid size-14 place-items-center rounded-2xl bg-linear-to-br from-brand-100 to-accent-100 text-brand-700 dark:from-brand-500/25 dark:to-accent-500/25 dark:text-brand-200">
                  <Icon name={card.icon} className="size-7" />
                </span>
                <h3 className="relative mt-6 text-2xl font-bold text-ink">{card.title}</h3>
                {card.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className="relative mt-4 leading-relaxed text-ink-muted">
                    {paragraph}
                  </p>
                ))}
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

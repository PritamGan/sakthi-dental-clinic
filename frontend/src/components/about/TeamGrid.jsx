import { BadgeCheck } from 'lucide-react';
import Container from '../ui/Container';
import InitialsAvatar from '../ui/InitialsAvatar';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import { TEAM } from '../../data/about';

export default function TeamGrid() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Our team of doctors"
          title="Specialists behind every smile"
          lead="Nine experienced doctors working together, from general dentistry to implants, laser surgery and orthodontics."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((member, index) => (
            <Reveal key={member.name} delay={(index % 3) * 80}>
              <li className="flex h-full items-center gap-4 rounded-2xl bg-white p-5 shadow-card ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-soft dark:bg-night-900 dark:ring-night-700">
                <InitialsAvatar name={member.name} className="size-14" textClassName="text-lg" />
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-1.5 font-display text-lg font-bold text-ink">
                    {member.name}
                    {member.founder && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-accent-100 px-2 py-0.5 text-[11px] font-semibold text-accent-700 dark:bg-accent-500/20 dark:text-accent-300">
                        <BadgeCheck className="size-3" aria-hidden="true" /> Founder
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-ink-muted">{member.role}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

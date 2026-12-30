// Coloured circle with a person's initials, used for testimonials and the team.
const COLOURS = [
  'from-brand-500 to-brand-300',
  'from-accent-500 to-accent-300',
  'from-sky-500 to-sky-300',
  'from-violet-500 to-fuchsia-300',
];

export default function InitialsAvatar({ name, className = 'size-12', textClassName = 'text-sm' }) {
  const initials = name
    .replace(/^(Dr\.?|Mr\.?|Mrs\.?|Ms\.?)\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  const index = initials.charCodeAt(0) % COLOURS.length;

  return (
    <span
      aria-hidden="true"
      className={`inline-grid shrink-0 place-items-center rounded-full bg-linear-to-br ${COLOURS[index]} font-display font-bold text-white shadow-xs ${className} ${textClassName}`}
    >
      {initials}
    </span>
  );
}

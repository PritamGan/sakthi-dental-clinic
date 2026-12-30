import { CATEGORIES } from '../../data/treatments';

// Chip row for filtering treatments by category.
export default function CategoryFilter({ active, onChange, counts }) {
  return (
    <div role="tablist" aria-label="Filter treatments by category" className="flex flex-wrap justify-center gap-2">
      {CATEGORIES.map((category) => {
        const isActive = category.id === active;
        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(category.id)}
            className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 active:scale-95 ${
              isActive
                ? 'bg-brand-600 text-white shadow-xs dark:bg-brand-500'
                : 'bg-white text-ink-muted ring-1 ring-line hover:bg-surface-soft hover:text-ink dark:bg-night-900 dark:ring-night-700 dark:hover:bg-night-700'
            }`}
          >
            {category.label}
            <span className={`ml-1.5 text-xs ${isActive ? 'text-white/80' : 'text-ink-muted'}`}>
              {counts[category.id] ?? ''}
            </span>
          </button>
        );
      })}
    </div>
  );
}

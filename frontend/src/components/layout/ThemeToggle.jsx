import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../lib/useTheme.jsx';

// Global light / dark mode switch. The choice is remembered in localStorage.
export default function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className={`relative grid size-11 cursor-pointer place-items-center rounded-full text-ink-muted transition-colors hover:bg-surface-soft hover:text-ink dark:hover:bg-white/10 dark:hover:text-white ${className}`}
    >
      <Sun
        className={`absolute size-5 transition-all duration-300 ${isDark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`}
        aria-hidden="true"
      />
      <Moon
        className={`absolute size-5 transition-all duration-300 ${isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'}`}
        aria-hidden="true"
      />
    </button>
  );
}

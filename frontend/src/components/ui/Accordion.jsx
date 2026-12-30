import { ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';

/**
 * Accessible accordion. One item can be open at a time.
 * items: [{ id, question, answer (string or JSX) }]
 */
export default function Accordion({ items, defaultOpen = 0 }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);
  const baseId = useId();

  return (
    <div className="divide-y divide-line rounded-3xl bg-white shadow-card ring-1 ring-line dark:divide-night-700 dark:bg-night-900 dark:ring-night-700">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-button-${item.id || index}`;
        const panelId = `${baseId}-panel-${item.id || index}`;

        return (
          <div key={item.id || index}>
            <h3 className="m-0">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="flex w-full cursor-pointer items-center justify-between gap-6 px-5 py-5 text-left text-base font-semibold text-ink transition hover:text-brand-700 sm:px-7 sm:text-lg dark:hover:text-brand-200"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`size-5 shrink-0 text-brand-600 transition-transform duration-300 dark:text-brand-300 ${isOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-6 text-[15px] leading-relaxed text-ink-muted sm:px-7 sm:text-base">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

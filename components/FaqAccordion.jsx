'use client';

import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/ui-utils';

// Reusable FAQ accordion.
// - All answers are rendered in the static HTML (collapsed via CSS grid),
//   so content remains available to search engines and screen readers
//   only when expanded (aria-hidden toggled).
// - Single-open mode: opening one item closes the others.
// - Semantic button + aria-expanded/aria-controls wiring.

export default function FaqAccordion({ items = [], className = '' }) {
  const [openIndex, setOpenIndex] = useState(-1);
  const baseId = useId();

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <div className={cn('divide-y divide-slate-800/70 border-y border-slate-800/70', className)}>
      {items.map((item, index) => {
        const question = item.question ?? item.q;
        const answer = item.answer ?? item.a;
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-button-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={question}>
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-base sm:text-lg font-medium text-white transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-sm"
              >
                <span>{question}</span>
                <Plus
                  aria-hidden="true"
                  className={cn(
                    'h-5 w-5 flex-shrink-0 text-blue-400 transition-transform duration-300 motion-reduce:transition-none',
                    isOpen && 'rotate-45'
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              )}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pr-8 text-slate-300 leading-relaxed text-base sm:text-[1.0625rem]">
                  {answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

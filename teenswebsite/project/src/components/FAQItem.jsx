import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQItem({ faq, isOpen, onToggle, defaultOpen = false }) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const open = typeof isOpen === 'boolean' ? isOpen : internalOpen;
  const toggle = onToggle ?? (() => setInternalOpen((o) => !o));

  return (
    <div className="glass-card overflow-hidden rounded-2xl">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/40 dark:hover:bg-white/5"
      >
        <span className="font-display text-base font-semibold text-slate-900 dark:text-white">
          {faq.q}
        </span>
        <span
          className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 transition-transform duration-300 dark:bg-brand-950/50 dark:text-brand-300 ${
            open ? 'rotate-180' : ''
          }`}
        >
          <ChevronDown size={16} />
        </span>
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {faq.a}
          </p>
        </div>
      </div>
    </div>
  );
}

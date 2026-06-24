import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import FAQItem from '../components/FAQItem.jsx';
import { faqs } from '../data/content.jsx';
import useScrollReveal from '../components/useScrollReveal.jsx';

export default function FAQ() {
  useScrollReveal();
  const [openIdx, setOpenIdx] = useState(0);
  const [query, setQuery] = useState('');

  const filtered = faqs.filter(
    (f) =>
      query.trim() === '' ||
      f.q.toLowerCase().includes(query.toLowerCase()) ||
      f.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <PageHeader
        eyebrow="Frequently Asked Questions"
        title="Everything you might be wondering"
        subtitle="Plain answers about privacy, mentorship, age, cost, and who TeenEase is for."
        breadcrumbs={[{ label: 'FAQ' }]}
      />

      {/* SEARCH */}
      <section className="section py-6">
        <div className="glass-card rounded-2xl p-5">
          <div className="relative w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              className="w-full rounded-xl border border-slate-200 bg-white/80 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/40 dark:border-slate-700 dark:bg-slate-900/70 dark:text-white"
            />
          </div>
        </div>
      </section>

      {/* FAQ LIST */}
      <section className="section py-8 sm:py-12">
        {filtered.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center">
            <HelpCircle size={32} className="mx-auto text-slate-400" />
            <p className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">No questions match</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Try a different search term.</p>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl grid gap-3">
            {filtered.map((faq, i) => (
              <FAQItem
                key={faq.q}
                faq={faq}
                isOpen={openIdx === i}
                onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
              />
            ))}
          </div>
        )}
      </section>

      {/* STILL HAVE QUESTIONS */}
      <section className="section py-8 sm:py-12">
        <div className="reveal glass-card relative overflow-hidden rounded-3xl p-8 text-center sm:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-400/30 blur-3xl" />
          <span className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-soft">
            <MessageCircle size={20} />
          </span>
          <h2 className="relative mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Still have a question?
          </h2>
          <p className="relative mt-3 text-slate-600 dark:text-slate-300">
            We usually reply within a few hours. No question is too small.
          </p>
          <Link to="/contact" className="btn-primary relative mt-6 w-full sm:w-auto">
            Contact Us <ChevronDown size={16} className="-rotate-90" />
          </Link>
        </div>
      </section>
    </>
  );
}

import { useState } from 'react';
import { Search, Clock, ArrowRight, FileText, Download, Video, BookOpen } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import CTASection from '../components/CTASection.jsx';
import { articles } from '../data/content.jsx';
import useScrollReveal from '../components/useScrollReveal.jsx';

const categories = ['All', 'Careers', 'Mental Health', 'Peer Pressure', 'Study Skills', 'Self-Discovery'];
const popularTags = ['Exam Stress', 'Career Quiz', 'Breathing', 'Time Management', 'Boundaries', 'Sleep', 'Focus'];

const resourceHeroImage = 'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=1200';

const articleImages = [
  'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=600',
];

const featured = [
  { Icon: FileText, label: 'Guides', count: '120+ PDFs', emoji: '📄', color: 'from-purple-500 to-brand-500', bg: 'bg-purple-50 border-purple-200' },
  { Icon: Download, label: 'Downloads', count: '80+ tools', emoji: '⬇️', color: 'from-sky-400 to-green-500', bg: 'bg-sky-50 border-sky-200' },
  { Icon: Video, label: 'Videos', count: '50+ talks', emoji: '🎬', color: 'from-pink-500 to-purple-500', bg: 'bg-pink-50 border-pink-200' },
  { Icon: BookOpen, label: 'Articles', count: '900+ reads', emoji: '📚', color: 'from-yellow-400 to-orange-400', bg: 'bg-yellow-50 border-yellow-200' },
];

const catEmojis = { All: '🌟', Careers: '🎯', 'Mental Health': '💆', 'Peer Pressure': '🤝', 'Study Skills': '📚', 'Self-Discovery': '🔍' };

export default function Resources() {
  useScrollReveal();
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = articles.filter((a) => {
    const matchCat = active === 'All' || a.category === active;
    const matchQuery = query.trim() === '' || a.title.toLowerCase().includes(query.toLowerCase()) || a.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <>
      <PageHeader
        eyebrow="Resources & Articles"
        title="Your teen learning library! 📚"
        subtitle="Guides, articles, videos, and downloads on careers, mental wellness, study skills, and everything in between. All free, always!"
        breadcrumbs={[{ label: 'Resources' }]}
      />

      {/* HERO IMAGE */}
      <section className="section py-8">
        <div className="reveal relative overflow-hidden rounded-[2.5rem] shadow-card-lg border-4 border-white">
          <img src={resourceHeroImage} alt="Student learning online" className="h-64 w-full object-cover sm:h-72" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-800/80 via-purple-700/55 to-transparent" />
          <div className="absolute inset-0 flex items-center p-8 sm:p-14">
            <div className="max-w-lg">
              <span className="badge bg-yellow-400 text-yellow-900 mb-3">⭐ 1,200+ free resources</span>
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                Guides, tools, articles, and videos — no paywall, no signup! 🎉
              </h2>
            </div>
          </div>
          <span className="absolute top-5 right-8 text-5xl animate-float">📖</span>
          <span className="absolute bottom-6 right-16 text-4xl animate-float-slow">💡</span>
        </div>
      </section>

      {/* FORMAT TILES */}
      <section className="section py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((f, i) => (
            <div key={f.label} className={`reveal fun-card border-2 flex items-center gap-4 p-5 ${f.bg}`} style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="text-4xl">{f.emoji}</span>
              <span className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${f.color} text-white shadow-fun flex-shrink-0`}>
                <f.Icon size={18} />
              </span>
              <div>
                <p className="font-display text-base font-bold text-slate-900">{f.label}</p>
                <p className="text-xs text-slate-500 font-medium">{f.count}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SEARCH + FILTER */}
      <section className="section py-6">
        <div className="rounded-[2rem] border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-sky-50 p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="🔍 Search articles..."
                className="w-full rounded-2xl border-2 border-purple-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/40 font-medium"
              />
            </div>
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`chip whitespace-nowrap transition-all duration-200 font-bold text-sm ${
                    active === c
                      ? 'bg-gradient-to-r from-purple-600 to-brand-500 text-white scale-105 shadow-fun'
                      : 'bg-white border-2 border-purple-200 text-slate-600 hover:border-purple-400 hover:text-purple-700'
                  }`}
                >
                  {catEmojis[c]} {c}
                </button>
              ))}
            </div>
          </div>
          {(active !== 'All' || query) && (
            <p className="mt-2 text-xs font-semibold text-purple-600">
              ✨ {filtered.length} result{filtered.length === 1 ? '' : 's'} {active !== 'All' && `in ${active}`}{query && ` for "${query}"`}
            </p>
          )}
        </div>
      </section>

      {/* ARTICLES GRID */}
      <section className="section py-8 sm:py-12">
        {filtered.length === 0 ? (
          <div className="rounded-[2rem] border-2 border-purple-200 bg-purple-50 p-12 text-center">
            <div className="text-5xl mb-3">📭</div>
            <p className="font-display text-lg font-bold text-slate-900">No articles found!</p>
            <p className="mt-1 text-sm text-slate-500">Try a different category or search term.</p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a, i) => {
              const accents = [
                'border-purple-200 hover:border-purple-400',
                'border-sky-200 hover:border-sky-400',
                'border-pink-200 hover:border-pink-400',
                'border-yellow-200 hover:border-yellow-400',
                'border-green-200 hover:border-green-400',
                'border-orange-200 hover:border-orange-400',
              ];
              return (
                <article
                  key={a.title}
                  className={`reveal group fun-card border-2 flex flex-col overflow-hidden ${accents[i % 6]}`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={articleImages[articles.indexOf(a)] ?? articleImages[0]}
                      alt={a.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${a.color} opacity-65`} />
                    <span className="absolute right-3 top-3 chip bg-white/25 text-white backdrop-blur font-bold text-[10px]">
                      {catEmojis[a.category] ?? '📄'} {a.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-base font-bold leading-snug text-slate-900">{a.title}</h3>
                    <p className="mt-2 flex-1 text-sm text-slate-600">{a.excerpt}</p>
                    <div className="mt-4 flex items-center justify-between border-t-2 border-slate-100 pt-3 text-xs text-slate-500 font-medium">
                      <span className="flex items-center gap-1">⏱️ {a.readTime}</span>
                      <span>📅 {a.date}</span>
                    </div>
                    <button className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-purple-600 hover:text-purple-800">
                      Read article 📖
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* TAGS */}
      <section className="section py-8">
        <div className="rounded-[2rem] border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50 p-6">
          <h3 className="font-display text-base font-bold text-slate-900 mb-3">🔖 Popular topics</h3>
          <div className="flex flex-wrap gap-2">
            {popularTags.map((t) => (
              <button
                key={t}
                onClick={() => setQuery(t)}
                className="chip bg-white border-2 border-yellow-300 text-slate-700 font-bold transition-all hover:scale-105 hover:bg-yellow-100 hover:border-yellow-500 hover:text-yellow-800 text-sm"
              >
                #{t}
              </button>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        emoji="📬"
        title="Want awesome resources every week? 🎉"
        subtitle="Join our weekly newsletter for the best new guides, tools, and teen stories — no spam, we promise!"
        primary={{ label: 'Subscribe 📬', to: '/contact' }}
        secondary={{ label: 'Back Home 🏠', to: '/' }}
      />
    </>
  );
}

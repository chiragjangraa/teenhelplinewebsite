import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const headerEmojis = {
  '/career-guidance': '🎯',
  '/stress-anxiety': '💆',
  '/peer-pressure': '🤝',
  '/resources': '📚',
  '/contact': '💬',
  '/about': '💛',
  '/faq': '❓',
};

const headerGradients = {
  '/career-guidance': 'from-purple-500 via-brand-500 to-sky-500',
  '/stress-anxiety': 'from-sky-400 via-green-400 to-mint-500',
  '/peer-pressure': 'from-pink-500 via-purple-500 to-brand-500',
  '/resources': 'from-yellow-400 via-orange-400 to-pink-500',
  '/contact': 'from-green-400 via-sky-500 to-brand-500',
  '/about': 'from-brand-500 via-purple-500 to-pink-500',
  '/faq': 'from-orange-400 via-yellow-400 to-green-400',
};

export default function PageHeader({ eyebrow, title, subtitle, breadcrumbs = [] }) {
  const location = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [location.pathname]);

  const emoji = headerEmojis[location.pathname] ?? '✨';
  const gradient = headerGradients[location.pathname] ?? 'from-purple-500 via-brand-500 to-sky-500';

  return (
    <section className="relative overflow-hidden pt-28 pb-14">
      {/* Colorful gradient background */}
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${gradient} opacity-10`} />
      <div className="pointer-events-none absolute -top-20 left-1/4 h-64 w-64 rounded-full bg-purple-400/20 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute top-10 right-1/4 h-48 w-48 rounded-full bg-sky-400/20 blur-3xl animate-blob [animation-delay:3s]" />

      {/* Floating emoji decorations */}
      <span className="pointer-events-none absolute top-24 left-[8%] text-4xl animate-float-slow opacity-70">{emoji}</span>
      <span className="pointer-events-none absolute top-20 right-[10%] text-3xl animate-float opacity-60">⭐</span>
      <span className="pointer-events-none absolute bottom-10 left-[15%] text-2xl animate-float [animation-delay:2s] opacity-50">✨</span>

      <div className="section relative">
        {breadcrumbs.length > 0 && (
          <nav className="mb-5 flex items-center gap-1 text-xs text-slate-500">
            <Link to="/" className="hover:text-purple-600 font-medium">🏠 Home</Link>
            {breadcrumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-1">
                <ChevronRight size={12} />
                {c.path ? (
                  <Link to={c.path} className="hover:text-purple-600 font-medium">{c.label}</Link>
                ) : (
                  <span className="text-slate-700 font-semibold">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && (
          <span className="eyebrow reveal">
            <span>{emoji}</span> {eyebrow}
          </span>
        )}
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-900 text-balance sm:text-5xl reveal">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 text-balance sm:text-lg reveal">
            {subtitle}
          </p>
        )}
        <div className={`mt-8 h-1 w-24 rounded-full bg-gradient-to-r ${gradient}`} />
      </div>
    </section>
  );
}

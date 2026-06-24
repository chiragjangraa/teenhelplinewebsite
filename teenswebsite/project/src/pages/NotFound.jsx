import { Link } from 'react-router-dom';
import { Home, Compass, HeartPulse, ArrowLeft } from 'lucide-react';

const suggestions = [
  { icon: Compass, label: 'Career Guidance', to: '/career-guidance', gradient: 'from-brand-500 to-brand-700' },
  { icon: HeartPulse, label: 'Mental Wellness', to: '/stress-anxiety', gradient: 'from-mint-500 to-emerald-600' },
  { icon: Home, label: 'Back Home', to: '/', gradient: 'from-accent-500 to-pink-500' },
];

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <div className="pointer-events-none absolute inset-0 bg-mesh opacity-60" />
      <div className="pointer-events-none absolute -top-10 left-1/4 h-72 w-72 rounded-full bg-brand-400/30 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-accent-400/25 blur-3xl animate-blob [animation-delay:3s]" />

      <div className="section relative w-full py-20 text-center">
        <p className="font-display text-8xl font-bold heading-gradient sm:text-9xl">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          This page wandered off
        </h1>
        <p className="mx-auto mt-3 max-w-md text-slate-600 dark:text-slate-300">
          The page you are looking for does not exist or has moved. But do not worry — there is
          plenty here to help you feel a little less lost.
        </p>

        <div className="mx-auto mt-10 grid max-w-xl gap-4 sm:grid-cols-3">
          {suggestions.map((s) => (
            <Link
              key={s.label}
              to={s.to}
              className="glass-card card-hover group rounded-2xl p-6"
            >
              <span className={`mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${s.gradient} text-white shadow-soft transition-transform group-hover:scale-110`}>
                <s.icon size={20} />
              </span>
              <p className="mt-3 font-display text-sm font-semibold text-slate-900 dark:text-white">{s.label}</p>
            </Link>
          ))}
        </div>

        <Link to="/" className="btn-ghost mt-8 inline-flex">
          <ArrowLeft size={16} /> Take me home
        </Link>
      </div>
    </section>
  );
}

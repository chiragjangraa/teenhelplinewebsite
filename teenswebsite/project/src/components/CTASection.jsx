import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTASection({
  title = 'Ready to take the next step?',
  subtitle = 'Talk to a mentor, explore resources, or just breathe. Wherever you are, TeenEase is with you.',
  primary = { label: 'Get Started', to: '/career-guidance' },
  secondary = { label: 'Talk to a Mentor', to: '/contact' },
  emoji = '🚀',
}) {
  return (
    <section className="section py-16 sm:py-20">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-purple-600 via-brand-500 to-sky-500 p-8 text-center shadow-fun sm:p-14">
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -top-16 -left-16 h-48 w-48 rounded-full bg-white/10 animate-blob" />
        <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-white/10 animate-blob [animation-delay:4s]" />
        <div className="pointer-events-none absolute top-4 right-8 text-5xl animate-float opacity-70">{emoji}</div>
        <div className="pointer-events-none absolute bottom-6 left-8 text-3xl animate-float-slow opacity-70">⭐</div>
        <div className="relative mx-auto max-w-2xl">
          <div className="mb-4 text-5xl">{emoji}</div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base text-white/85 text-balance sm:text-lg">{subtitle}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to={primary.to} className="btn bg-white text-purple-700 hover:bg-yellow-50 hover:text-purple-800 shadow-card w-full sm:w-auto text-sm">
              <Sparkles size={16} /> {primary.label} <ArrowRight size={16} />
            </Link>
            <Link to={secondary.to} className="btn bg-white/20 border-2 border-white/50 text-white hover:bg-white/30 w-full sm:w-auto text-sm">
              {secondary.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Twitter, Instagram, Linkedin, Youtube, Github, Send, Sparkles } from 'lucide-react';
import { navLinks } from '../data/content.jsx';

const socials = [
  { Icon: Twitter, label: 'Twitter', href: '#', color: 'hover:bg-sky-100 hover:text-sky-600' },
  { Icon: Instagram, label: 'Instagram', href: '#', color: 'hover:bg-pink-100 hover:text-pink-600' },
  { Icon: Linkedin, label: 'LinkedIn', href: '#', color: 'hover:bg-brand-100 hover:text-brand-600' },
  { Icon: Youtube, label: 'YouTube', href: '#', color: 'hover:bg-red-100 hover:text-red-600' },
  { Icon: Github, label: 'GitHub', href: '#', color: 'hover:bg-slate-100 hover:text-slate-800' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3500);
  };

  return (
    <footer className="relative mt-16 bg-gradient-to-br from-purple-50 via-sky-50 to-green-50 border-t-2 border-purple-100">
      {/* Colorful top wave */}
      <div className="h-2 w-full bg-gradient-to-r from-purple-500 via-sky-400 via-green-400 to-yellow-400 opacity-60" />

      <div className="section py-14">
        {/* Newsletter */}
        <div className="relative mb-14 overflow-hidden rounded-[2rem] bg-gradient-to-br from-purple-600 via-brand-500 to-sky-500 p-8 text-center shadow-fun sm:p-10">
          <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10 animate-blob" />
          <div className="pointer-events-none absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-white/10 animate-blob [animation-delay:3s]" />
          <div className="relative grid items-center gap-6 md:grid-cols-2 text-left">
            <div>
              <div className="mb-2 text-3xl">📬</div>
              <h3 className="font-display text-2xl font-bold text-white">
                Weekly dose of awesomeness!
              </h3>
              <p className="mt-2 text-sm text-white/85">
                Career tips, wellness hacks, study guides — for teens, by teens. No spam, ever!
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="w-full rounded-2xl border-2 border-white/30 bg-white/20 px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white/60 focus:bg-white/30 focus:outline-none backdrop-blur"
              />
              <button type="submit" className="btn bg-white text-purple-700 font-bold hover:bg-yellow-50 whitespace-nowrap shadow-card">
                {subscribed ? '🎉 Subscribed!' : 'Subscribe'}
                {!subscribed && <Send size={14} />}
              </button>
            </form>
          </div>
        </div>

        {/* Links */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2.5 group">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-brand-500 text-white shadow-fun transition-transform group-hover:scale-110">
                <span className="font-display text-lg font-bold">T</span>
              </span>
              <span className="font-display text-lg font-bold text-slate-900">TeenEase</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              A fun, safe platform helping teens navigate careers, mental wellness, and school life.
            </p>
            <div className="mt-4 flex items-center gap-1.5 flex-wrap">
              {['🎯 Careers', '💆 Wellness', '📚 Study', '🤝 Friends'].map((t) => (
                <span key={t} className="chip bg-purple-100 text-purple-700 text-[10px]">{t}</span>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {socials.map(({ Icon, label, href, color }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className={`flex h-9 w-9 items-center justify-center rounded-2xl border-2 border-slate-200 bg-white text-slate-500 transition-all hover:scale-110 ${color}`}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <span className="text-lg">🗺️</span> Explore
            </h4>
            <ul className="mt-4 grid gap-2.5">
              {navLinks.slice(0, 5).map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-slate-600 transition-colors hover:text-purple-600 font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <span className="text-lg">📖</span> Topics
            </h4>
            <ul className="mt-4 grid gap-2.5">
              {[
                { name: 'Career Guidance', path: '/career-guidance' },
                { name: 'Stress & Anxiety', path: '/stress-anxiety' },
                { name: 'Peer Pressure', path: '/peer-pressure' },
                { name: 'Resources & Articles', path: '/resources' },
                { name: 'FAQ', path: '/faq' },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-slate-600 transition-colors hover:text-purple-600 font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <span className="text-lg">🆘</span> Need help?
            </h4>
            <p className="mt-4 text-sm text-slate-600">
              If you are in a crisis, contact a local helpline or trusted adult right away. We are here to help!
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <Link to="/contact" className="btn-primary w-full text-xs">
                <Sparkles size={13} /> Talk to Us
              </Link>
              <Link to="/faq" className="btn-ghost w-full text-xs">
                See FAQ
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t-2 border-purple-100 pt-6 text-sm text-slate-500 sm:flex-row">
          <p className="font-medium">© {new Date().getFullYear()} TeenEase. All rights reserved.</p>
          <p className="flex items-center gap-1.5 font-medium">
            Made with <Heart size={14} className="text-pink-500 fill-pink-500" /> for teens everywhere 🌍
          </p>
        </div>
      </div>
    </footer>
  );
}

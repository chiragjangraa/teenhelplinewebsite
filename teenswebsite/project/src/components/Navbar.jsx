import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import { navLinks } from '../data/content.jsx';

const navEmojis = { '/': '🏠', '/about': '💛', '/career-guidance': '🎯', '/stress-anxiety': '💆', '/peer-pressure': '🤝', '/resources': '📚', '/faq': '❓', '/contact': '💬' };

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-xl shadow-soft border-b-2 border-purple-100' : 'bg-transparent'}`}>
      <nav className="section flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group" aria-label="TeenEase home">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-brand-500 text-white shadow-fun transition-transform group-hover:scale-110 group-hover:rotate-3">
            <span className="font-display text-lg font-bold">T</span>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-tight text-slate-900">TeenEase</span>
            <span className="text-[10px] font-medium text-purple-500">Your teen guide ✨</span>
          </div>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-0.5 xl:flex">
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `relative flex items-center gap-1.5 rounded-2xl px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-100 to-sky-100 text-purple-700'
                      : 'text-slate-600 hover:text-purple-700 hover:bg-purple-50'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="text-base leading-none">{navEmojis[link.path]}</span>
                    {link.name}
                    {isActive && <span className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-purple-500 to-sky-500" />}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn-primary hidden sm:inline-flex text-xs px-4 py-2">
            <Sparkles size={14} /> Get Help
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-purple-200 bg-white text-purple-700 xl:hidden hover:bg-purple-50 transition-colors"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`xl:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${open ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="section pb-4 pt-2">
          <div className="rounded-3xl border-2 border-purple-100 bg-white shadow-card p-3">
            <ul className="grid gap-1">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    end={link.path === '/'}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-purple-100 to-sky-100 text-purple-700'
                          : 'text-slate-700 hover:bg-purple-50 hover:text-purple-700'
                      }`
                    }
                  >
                    <span className="text-lg">{navEmojis[link.path]}</span>
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn-primary mt-3 w-full">
              <Sparkles size={14} /> Get Help Now
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

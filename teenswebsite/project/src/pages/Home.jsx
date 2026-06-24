import { Link } from 'react-router-dom';
import { ArrowRight, Star, Sparkles, TrendingUp, GraduationCap, HeartPulse, Users, BookOpen, Quote, Zap, Trophy, Target } from 'lucide-react';
import { features, careerCards, testimonials, stats, mentors } from '../data/content.jsx';
import CTASection from '../components/CTASection.jsx';
import useScrollReveal from '../components/useScrollReveal.jsx';

const heroImage = 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=1200';
const studyImage = 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=900';
const careerImage = 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=900';
const mentorImage = 'https://images.pexels.com/photos/8471835/pexels-photo-8471835.jpeg?auto=compress&cs=tinysrgb&w=900';
const laptopImage = 'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=900';

const floatingEmojis = [
  { emoji: '😊', top: '18%', left: '4%', delay: '0s', size: 'text-3xl' },
  { emoji: '🎯', top: '12%', right: '6%', delay: '1s', size: 'text-4xl' },
  { emoji: '📚', top: '55%', left: '2%', delay: '2.5s', size: 'text-2xl' },
  { emoji: '🌟', top: '30%', right: '3%', delay: '1.8s', size: 'text-3xl' },
  { emoji: '💡', top: '68%', right: '5%', delay: '3s', size: 'text-3xl' },
  { emoji: '🤝', top: '78%', left: '5%', delay: '0.5s', size: 'text-2xl' },
  { emoji: '❤️', top: '42%', left: '1%', delay: '2s', size: 'text-2xl' },
];

const cardColors = [
  { bg: 'from-purple-500 to-brand-500', light: 'bg-purple-50 border-purple-200 hover:border-purple-400', text: 'text-purple-700', badge: 'bg-purple-100 text-purple-700' },
  { bg: 'from-sky-400 to-mint-500', light: 'bg-sky-50 border-sky-200 hover:border-sky-400', text: 'text-sky-700', badge: 'bg-sky-100 text-sky-700' },
  { bg: 'from-pink-500 to-purple-500', light: 'bg-pink-50 border-pink-200 hover:border-pink-400', text: 'text-pink-700', badge: 'bg-pink-100 text-pink-700' },
  { bg: 'from-orange-400 to-yellow-400', light: 'bg-orange-50 border-orange-200 hover:border-orange-400', text: 'text-orange-700', badge: 'bg-orange-100 text-orange-700' },
];

const achievements = [
  { icon: '🎓', label: '25K+ students', color: 'from-purple-500 to-brand-500' },
  { icon: '⭐', label: '4.9 rating', color: 'from-yellow-400 to-orange-400' },
  { icon: '🏆', label: '400+ mentors', color: 'from-green-500 to-sky-500' },
  { icon: '📖', label: '1200+ guides', color: 'from-pink-500 to-purple-500' },
];

export default function Home() {
  useScrollReveal();

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative overflow-visible min-h-screen flex items-center pt-20 sm:pt-16 pb-10">
        {/* Background gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-purple-50 via-sky-50 to-green-50" />
        <div className="pointer-events-none absolute -top-10 left-1/4 h-80 w-80 rounded-full bg-purple-300/25 blur-3xl animate-blob" />
        <div className="pointer-events-none absolute top-10 right-1/4 h-72 w-72 rounded-full bg-sky-300/25 blur-3xl animate-blob [animation-delay:4s]" />
        <div className="pointer-events-none absolute bottom-0 left-10 h-64 w-64 rounded-full bg-green-300/20 blur-3xl animate-blob [animation-delay:8s]" />

        {/* Floating emojis */}
        {floatingEmojis.map((e, i) => (
          <span
            key={i}
            className={`pointer-events-none absolute select-none animate-float-slow ${e.size} opacity-80 z-10`}
            style={{ top: e.top, left: e.left, right: e.right, animationDelay: e.delay }}
          >
            {e.emoji}
          </span>
        ))}

        <div className="section relative w-full">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left: Text */}
            <div>
              <div className="reveal flex items-center gap-2 flex-wrap">
                <span className="badge bg-gradient-to-r from-purple-500 to-brand-500 text-white">
                  <Sparkles size={12} /> For teens 13–19 🎉
                </span>
                <span className="badge bg-gradient-to-r from-green-400 to-sky-500 text-white">
                  100% Free ✅
                </span>
              </div>
              <h1 className="reveal mt-5 font-display text-5xl font-extrabold leading-tight tracking-tight text-slate-900 text-balance sm:text-6xl">
                Your life.{' '}
                <span className="heading-gradient">Your future.</span>
                <br />
                <span className="text-4xl sm:text-5xl">We got you! 🙌</span>
              </h1>
              <p className="reveal mt-5 max-w-xl text-lg text-slate-600 text-balance leading-relaxed">
                Career guidance, mental wellness, peer pressure support — all in one bright,
                judgment-free place built just for teenagers.
              </p>

              {/* Achievement pills */}
              <div className="reveal mt-6 flex flex-wrap gap-3">
                {achievements.map((a) => (
                  <div key={a.label} className={`achievement bg-gradient-to-r ${a.color} text-xs`}>
                    <span className="text-base">{a.icon}</span>
                    {a.label}
                  </div>
                ))}
              </div>

              <div className="reveal mt-8 flex flex-col items-start gap-3 sm:flex-row">
                <Link to="/career-guidance" className="btn-primary w-full sm:w-auto text-base px-7 py-3.5">
                  🚀 Explore Careers <ArrowRight size={18} />
                </Link>
                <Link to="/stress-anxiety" className="btn-ghost w-full sm:w-auto text-base px-7 py-3.5">
                  💆 Feel Better Now
                </Link>
              </div>

              {/* Social proof */}
              <div className="reveal mt-7 flex items-center gap-3">
                <div className="flex -space-x-2">
                  {testimonials.map((t) => (
                    <span
                      key={t.name}
                      className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${t.gradient} text-[11px] font-bold text-white ring-3 ring-white shadow-soft`}
                    >
                      {t.initials}
                    </span>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="ml-1.5 text-sm font-bold text-slate-700">4.9/5</span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium">Loved by 25,000+ teens 💛</p>
                </div>
              </div>
            </div>

            {/* Right: Hero image card */}
            <div className="reveal relative">
              {/* Decorative colorful ring */}
              <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-purple-400 via-sky-400 to-green-400 opacity-25 blur-lg" />
              <div className="relative overflow-hidden rounded-[2rem] shadow-card-lg border-4 border-white">
                <img
                  src={heroImage}
                  alt="Happy students studying together"
                  className="h-[520px] w-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 via-transparent to-transparent" />
                {/* Floating overlay card */}
                <div className="absolute bottom-5 left-4 right-4 glass rounded-2xl p-4 border-2 border-white/60">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-brand-500 text-white shadow-fun">
                        <GraduationCap size={20} />
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold text-slate-900">
                          25,000+ teens guided 🎓
                        </p>
                        <p className="text-xs text-slate-500">Careers · Wellness · Study</p>
                      </div>
                    </div>
                    <span className="text-3xl animate-float">🌟</span>
                  </div>
                </div>
              </div>
              {/* Floating emoji badges */}
              <div className="absolute -top-5 -right-3 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-400 px-3 py-2 text-sm font-bold text-white shadow-yellow animate-bounce-in">
                🎯 Free forever!
              </div>
              <div className="absolute top-1/3 -left-5 rounded-2xl bg-gradient-to-r from-green-400 to-sky-500 px-3 py-2 text-sm font-bold text-white shadow-green animate-float">
                💪 You got this!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SCROLLING MARQUEE ── */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-brand-500 to-sky-500 py-3">
        <div className="animate-marquee flex gap-0 whitespace-nowrap text-sm font-bold text-white/90">
          {[
            '🎯 Career Guidance',
            '💆 Stress Relief',
            '📚 Study Resources',
            '🤝 Peer Support',
            '🏆 Achievement Badges',
            '💡 Expert Mentors',
            '❤️ 100% Free',
            '🌟 For Teens By Teens',
            '🎓 25,000+ Students',
            '🚀 Start Learning Today',
          ].map((t, i) => (
            <span key={i} className="inline-flex items-center gap-6 px-6">
              {t} <span className="opacity-40">•</span>
            </span>
          ))}
          {[
            '🎯 Career Guidance',
            '💆 Stress Relief',
            '📚 Study Resources',
            '🤝 Peer Support',
            '🏆 Achievement Badges',
            '💡 Expert Mentors',
            '❤️ 100% Free',
            '🌟 For Teens By Teens',
            '🎓 25,000+ Students',
            '🚀 Start Learning Today',
          ].map((t, i) => (
            <span key={`dup-${i}`} className="inline-flex items-center gap-6 px-6">
              {t} <span className="opacity-40">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── STATS ── */}
      <section className="section py-16">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`reveal fun-card border-2 p-6 text-center ${
                ['border-purple-200 bg-gradient-to-br from-purple-50 to-brand-50',
                 'border-sky-200 bg-gradient-to-br from-sky-50 to-green-50',
                 'border-pink-200 bg-gradient-to-br from-pink-50 to-purple-50',
                 'border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50'][i]
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="text-4xl mb-2 animate-float" style={{ animationDelay: `${i * 0.5}s` }}>
                {['🎓', '👩‍🏫', '📖', '⭐'][i]}
              </div>
              <p className={`font-display text-3xl font-extrabold sm:text-4xl ${
                ['text-purple-600', 'text-sky-600', 'text-pink-600', 'text-yellow-600'][i]
              }`}>{s.value}</p>
              <p className="mt-1 text-xs font-semibold text-slate-500 sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES / TOPIC CARDS ── */}
      <section className="section py-12 sm:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow reveal">✨ What we offer</span>
          <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
            Everything you need,{' '}
            <span className="heading-gradient">all in one place 🎉</span>
          </h2>
          <p className="reveal mt-3 text-slate-600 text-balance text-lg">
            From picking your dream career to crushing exam stress — we cover it all!
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const col = cardColors[i % 4];
            return (
              <Link
                to={f.href}
                key={f.title}
                className={`reveal group color-card border-2 p-6 ${col.light}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <span className={`text-4xl mb-1 block animate-float group-hover:animate-wiggle`} style={{ animationDelay: `${i * 0.8}s` }}>
                  {['🎯', '💆', '🤝', '📚'][i]}
                </span>
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${f.color} text-white shadow-fun transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                  <f.icon size={20} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
                <span className={`mt-4 inline-flex items-center gap-1.5 text-sm font-bold ${col.text}`}>
                  Explore <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── STUDY TOGETHER BANNER ── */}
      <section className="section py-12 sm:py-16">
        <div className="relative overflow-hidden rounded-[2.5rem] shadow-card-lg border-4 border-white">
          <img
            src={studyImage}
            alt="Diverse happy students studying together"
            className="h-72 w-full object-cover sm:h-96"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-800/80 via-brand-700/60 to-transparent" />
          <div className="absolute inset-0 flex items-center p-8 sm:p-14">
            <div className="max-w-lg">
              <span className="badge bg-yellow-400 text-yellow-900 mb-3">🌟 Community</span>
              <h2 className="font-display text-3xl font-extrabold text-white text-balance sm:text-4xl">
                Learn together.{' '}
                <span className="text-yellow-300">Grow together! 🚀</span>
              </h2>
              <p className="mt-3 text-sm text-white/85 sm:text-base">
                Join thousands of teens exploring their futures, supporting each other, and crushing life!
              </p>
              <Link to="/resources" className="btn mt-6 bg-white text-purple-700 font-bold hover:bg-yellow-50 shadow-card w-full sm:w-auto">
                Explore Resources 📚 <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          {/* Floating emoji decorations */}
          <span className="absolute top-6 right-8 text-5xl animate-float">🎓</span>
          <span className="absolute bottom-6 right-12 text-4xl animate-float-slow">💡</span>
        </div>
      </section>

      {/* ── CAREER PREVIEW ── */}
      <section className="section py-12 sm:py-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-2 rounded-[2.5rem] bg-gradient-to-br from-purple-400 to-sky-400 opacity-20 blur-lg" />
            <div className="relative overflow-hidden rounded-[2rem] shadow-card-lg border-4 border-white">
              <img src={careerImage} alt="Teenagers discussing career goals" className="h-[420px] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 glass rounded-2xl p-4 border-2 border-white/60">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900">50+ Career Paths 🎯</p>
                    <p className="text-xs text-slate-500">Explored by teens like you</p>
                  </div>
                  <span className="text-3xl animate-float">🚀</span>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-3 badge bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs shadow-yellow animate-bounce-in">
              🔥 Most popular!
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <span className="eyebrow reveal">🎯 Careers</span>
            <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
              Discover your{' '}
              <span className="heading-gradient">dream career!</span>
            </h2>
            <p className="reveal mt-3 text-slate-600 text-lg">
              Engineer, doctor, designer, developer — browse real info, no jargon, all fun! 🎉
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {careerCards.slice(0, 4).map((c, i) => (
                <div
                  key={c.title}
                  className={`reveal color-card border-2 p-4 ${cardColors[i % 4].light}`}
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  <div className="flex items-center gap-3">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br ${c.gradient} text-white shadow-soft`}>
                      <c.icon size={16} />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold text-slate-900">{c.title}</h3>
                      <p className={`text-xs font-medium ${cardColors[i % 4].text}`}>{c.salary}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/career-guidance" className="reveal btn-primary mt-6 inline-flex w-full sm:w-auto">
              View all 50+ careers 🎯 <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── MENTAL WELLNESS ── */}
      <section className="section py-12 sm:py-16">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-sky-50 via-green-50 to-mint-50 border-2 border-sky-200 p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sky-300/20 blur-3xl animate-blob" />
          <div className="pointer-events-none absolute -left-8 -bottom-8 h-40 w-40 rounded-full bg-green-300/20 blur-3xl animate-blob [animation-delay:3s]" />
          <div className="grid items-center gap-10 lg:grid-cols-2 relative">
            <div>
              <span className="eyebrow reveal bg-sky-100 text-sky-700 ring-sky-200"><HeartPulse size={14} /> 💆 Mental Wellness</span>
              <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
                Feeling stressed?{' '}
                <span className="heading-gradient-green">We've got you! 🤗</span>
              </h2>
              <p className="reveal mt-3 text-slate-600 text-balance text-lg">
                Breathing exercises, mood check-ins, journaling prompts — your personal calm toolkit!
              </p>
              <ul className="reveal mt-5 grid gap-3 text-sm text-slate-700">
                {[
                  { emoji: '🫁', t: 'Quick anxiety resets in under 2 minutes' },
                  { emoji: '📓', t: 'Private mood tracking — only you can see it' },
                  { emoji: '🧘', t: 'Guided self-reflection prompts' },
                ].map((item) => (
                  <li key={item.t} className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-green-500 text-lg shadow-soft">
                      {item.emoji}
                    </span>
                    <span className="font-medium">{item.t}</span>
                  </li>
                ))}
              </ul>
              <Link to="/stress-anxiety" className="reveal btn-sky mt-6 inline-flex w-full sm:w-auto">
                Open the toolkit 💆 <ArrowRight size={16} />
              </Link>
            </div>
            <div className="reveal relative">
              <div className="overflow-hidden rounded-[2rem] shadow-card-lg border-4 border-white">
                <img src={laptopImage} alt="Student using laptop" className="h-[360px] w-full object-cover" />
              </div>
              <div className="absolute -bottom-4 -right-4 glass-card border-2 border-sky-200 rounded-2xl p-4 shadow-sky-fun">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🫁</span>
                  <div>
                    <p className="font-display text-xs font-bold text-slate-900">Feeling better!</p>
                    <p className="text-[10px] text-slate-500">4-7-8 breathing complete ✅</p>
                  </div>
                </div>
              </div>
              <span className="absolute -top-4 left-4 text-3xl animate-wiggle">🌈</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── MENTORS ── */}
      <section className="section py-12 sm:py-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal relative overflow-hidden rounded-[2rem] shadow-card-lg border-4 border-white">
            <img src={mentorImage} alt="Students receiving guidance and mentorship" className="h-[400px] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 glass rounded-2xl p-4 border-2 border-white/60">
              <p className="font-display text-base font-bold text-slate-900">Real mentors, real results! 🏆</p>
              <p className="mt-1 text-xs text-slate-600">Book a 1:1 session with pros in your field</p>
            </div>
            <span className="absolute top-5 right-5 text-4xl animate-float">👩‍🏫</span>
          </div>
          <div>
            <span className="eyebrow reveal"><Users size={14} /> 👩‍🏫 Mentorship</span>
            <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
              Meet mentors who{' '}
              <span className="heading-gradient-warm">actually get it! 🤝</span>
            </h2>
            <p className="reveal mt-3 text-slate-600 text-lg">
              Connect 1:1 with professionals who were once in your shoes. Real advice, not textbook stuff!
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {mentors.map((m, i) => (
                <div
                  key={m.name}
                  className={`reveal color-card border-2 flex items-center gap-3 p-4 ${cardColors[i % 4].light}`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <span className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${m.gradient} font-display text-base font-bold text-white shadow-fun`}>
                    {m.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-slate-900 truncate">{m.name}</p>
                    <p className="text-xs text-slate-500 truncate">{m.expertise}</p>
                    <div className="mt-1 flex items-center gap-1 text-[11px]">
                      <Star size={11} className="fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-slate-700">{m.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SUCCESS STORIES ── */}
      <section className="section py-12 sm:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow reveal"><TrendingUp size={14} /> 🌟 Success Stories</span>
          <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
            Real teens,{' '}
            <span className="heading-gradient-warm">real turnarounds! 💪</span>
          </h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`reveal fun-card border-2 p-6 ${cardColors[i % 4].light}`}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="text-3xl mb-3">{['😊', '🎯', '🤝', '📚'][i]}</div>
              <Quote size={22} className={cardColors[i % 4].text} />
              <p className="mt-3 text-sm leading-relaxed text-slate-700 font-medium">"{t.quote}"</p>
              <div className="mt-5 flex items-center gap-3">
                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${t.gradient} text-sm font-bold text-white shadow-fun`}>
                  {t.initials}
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500 font-medium">{t.role}</p>
                </div>
                <div className="ml-auto flex items-center gap-0.5">
                  {[...Array(5)].map((_, j) => <Star key={j} size={11} className="fill-yellow-400 text-yellow-400" />)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ACHIEVEMENT BADGES ── */}
      <section className="section py-12 sm:py-16">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 border-2 border-yellow-200 p-8 sm:p-12">
          <div className="text-center mb-10">
            <span className="eyebrow bg-yellow-100 text-yellow-700 ring-yellow-200 reveal">🏆 Achievements</span>
            <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
              Earn cool badges as{' '}
              <span className="heading-gradient-warm">you progress! 🥇</span>
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { emoji: '🎯', name: 'Career Explorer', desc: 'Explored 5+ career paths', color: 'from-purple-500 to-brand-500', bg: 'bg-purple-50 border-purple-200' },
              { emoji: '🫁', name: 'Calm Master', desc: 'Completed 3 breathing sessions', color: 'from-sky-400 to-green-500', bg: 'bg-sky-50 border-sky-200' },
              { emoji: '🛡️', name: 'Boundary Boss', desc: 'Read peer pressure guides', color: 'from-pink-500 to-purple-500', bg: 'bg-pink-50 border-pink-200' },
              { emoji: '📚', name: 'Super Learner', desc: 'Read 10+ articles', color: 'from-yellow-400 to-orange-400', bg: 'bg-yellow-50 border-yellow-200' },
            ].map((b, i) => (
              <div key={b.name} className={`reveal fun-card border-2 p-6 text-center ${b.bg}`} style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-white to-slate-50 shadow-card border-2 border-white">
                  <span className="text-4xl animate-float" style={{ animationDelay: `${i * 0.6}s` }}>{b.emoji}</span>
                </div>
                <div className={`achievement bg-gradient-to-r ${b.color} text-[10px] mx-auto w-fit mb-2`}>
                  <Trophy size={10} /> {b.name}
                </div>
                <p className="text-xs text-slate-600 font-medium">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        emoji="🚀"
        title="Ready to start your awesome journey?"
        subtitle="Thousands of teens are already levelling up their lives with TeenEase. Join them today — it's completely free!"
        primary={{ label: 'Start Exploring', to: '/career-guidance' }}
        secondary={{ label: 'Get Help Now', to: '/contact' }}
      />
    </>
  );
}

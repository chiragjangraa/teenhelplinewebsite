import { Target, Eye, Shield, HeartHandshake, Zap, Globe } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import CTASection from '../components/CTASection.jsx';
import { stats } from '../data/content.jsx';
import { teamMembers } from '../data/extras.jsx';
import useScrollReveal from '../components/useScrollReveal.jsx';

const values = [
  { icon: Shield, title: 'Safety First', desc: 'Verified mentors, confidential support, and a strict no-judgment policy.' },
  { icon: HeartHandshake, title: 'Empathy, Not Lectures', desc: 'We meet teens where they are — as people, not problems to fix.' },
  { icon: Zap, title: 'Practical Over Vague', desc: 'Real tools, real roadmaps, real scripts. No fluff, no generic advice.' },
  { icon: Globe, title: 'For Every Teen', desc: 'Accessible guidance regardless of background, language, or location.' },
];

const milestones = [
  { year: '2021', title: 'TeenEase was born', desc: 'Started as a WhatsApp group of 12 teens and a counselor who cared.' },
  { year: '2022', title: '1,000 teens helped', desc: 'Launched our first mentorship program with 30 verified mentors.' },
  { year: '2023', title: 'Resources library', desc: 'Published 500+ articles, guides, and downloadable toolkits.' },
  { year: '2025', title: '25,000+ teens', desc: 'Now supporting teens across the country, every single day.' },
];

export default function About() {
  useScrollReveal();
  return (
    <>
      <PageHeader
        eyebrow="About TeenEase"
        title="We exist so no teen has to figure it out alone"
        subtitle="TeenEase blends career guidance, mental wellness, and mentorship into a single calm space — built with teens, for teens."
        breadcrumbs={[{ label: 'About' }]}
      />

      {/* Mission / Vision */}
      <section className="section py-12 sm:py-16">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="reveal glass-card rounded-2xl p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
              <Target size={20} />
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">Our Mission</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              To make trustworthy guidance — for careers, mental wellness, and the pressure of
              growing up — accessible to every teen, everywhere. No gatekeeping, no judgment,
              no cost barriers.
            </p>
          </div>
          <div className="reveal glass-card rounded-2xl p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-mint-500 to-emerald-600 text-white">
              <Eye size={20} />
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">Our Vision</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              A world where every teenager feels seen, supported, and equipped to navigate
              their future with confidence — not fear, not isolation, not overwhelm.
            </p>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section py-12">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className="glass-card reveal rounded-2xl p-6 text-center" style={{ transitionDelay: `${i * 60}ms` }}>
              <p className="font-display text-3xl font-bold heading-gradient sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm dark:text-slate-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="section py-12 sm:py-16">
        <div className="max-w-2xl">
          <span className="eyebrow reveal">What we stand for</span>
          <h2 className="reveal mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl dark:text-white">
            Values that guide every decision
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <div key={v.title} className="reveal glass-card card-hover rounded-2xl p-6" style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white">
                <v.icon size={20} />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">{v.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section py-12 sm:py-16">
        <div className="max-w-2xl">
          <span className="eyebrow reveal">Our journey</span>
          <h2 className="reveal mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl dark:text-white">
            From a group chat to a movement
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {milestones.map((m, i) => (
            <div key={m.year} className="reveal relative glass-card rounded-2xl p-6" style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="font-display text-2xl font-bold heading-gradient">{m.year}</span>
              <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-white">{m.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM */}
      <section className="section py-12 sm:py-16">
        <div className="max-w-2xl">
          <span className="eyebrow reveal">The team</span>
          <h2 className="reveal mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl dark:text-white">
            People behind TeenEase
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((m, i) => (
            <div key={m.name} className="reveal glass-card card-hover rounded-2xl p-6 text-center" style={{ transitionDelay: `${i * 70}ms` }}>
              <span className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${m.gradient} font-display text-lg font-bold text-white shadow-soft`}>
                {m.initials}
              </span>
              <h3 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-white">{m.name}</h3>
              <p className="text-xs text-brand-600 dark:text-brand-300">{m.role}</p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">{m.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}

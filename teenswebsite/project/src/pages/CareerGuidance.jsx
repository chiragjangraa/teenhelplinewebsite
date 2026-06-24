import { ArrowRight, GraduationCap, Sparkles, Compass, Briefcase, CheckCircle2, Target, Zap } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import CTASection from '../components/CTASection.jsx';
import { careerCategories, careerCards, mentors } from '../data/content.jsx';
import useScrollReveal from '../components/useScrollReveal.jsx';

const careerHeroImage = 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=1200';
const engineerImage = 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=600';
const doctorImage = 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600';
const designerImage = 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600';
const developerImage = 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=600';
const teacherImage = 'https://images.pexels.com/photos/5212339/pexels-photo-5212339.jpeg?auto=compress&cs=tinysrgb&w=600';
const entrepreneurImage = 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=600';
const mentorImage = 'https://images.pexels.com/photos/8471835/pexels-photo-8471835.jpeg?auto=compress&cs=tinysrgb&w=900';

const steps = [
  { emoji: '💡', title: 'Discover', desc: 'Take our quick interest quiz to find paths that match your strengths.' },
  { emoji: '🔍', title: 'Explore', desc: 'Browse career cards, salaries, timelines — no jargon, all fun!' },
  { emoji: '🗺️', title: 'Plan', desc: 'Get a personalized roadmap with subjects and milestones.' },
  { emoji: '🤝', title: 'Connect', desc: 'Book 1:1 sessions with real professionals in your field.' },
];

const spotlightCareers = [
  { title: 'Engineer', emoji: '⚙️', image: engineerImage, tag: 'STEM', bg: 'from-purple-600/85 to-brand-800/70' },
  { title: 'Doctor', emoji: '🩺', image: doctorImage, tag: 'Healthcare', bg: 'from-sky-600/85 to-green-800/70' },
  { title: 'Designer', emoji: '🎨', image: designerImage, tag: 'Creative', bg: 'from-pink-600/85 to-purple-800/70' },
  { title: 'Developer', emoji: '💻', image: developerImage, tag: 'Technology', bg: 'from-brand-600/85 to-purple-800/70' },
  { title: 'Teacher', emoji: '📖', image: teacherImage, tag: 'Education', bg: 'from-green-600/85 to-sky-800/70' },
  { title: 'Entrepreneur', emoji: '🚀', image: entrepreneurImage, tag: 'Business', bg: 'from-orange-600/85 to-pink-800/70' },
];

const cardAccents = [
  'border-purple-200 bg-gradient-to-br from-purple-50 to-brand-50 hover:border-purple-400',
  'border-sky-200 bg-gradient-to-br from-sky-50 to-green-50 hover:border-sky-400',
  'border-pink-200 bg-gradient-to-br from-pink-50 to-purple-50 hover:border-pink-400',
  'border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50 hover:border-yellow-400',
  'border-green-200 bg-gradient-to-br from-green-50 to-sky-50 hover:border-green-400',
  'border-orange-200 bg-gradient-to-br from-orange-50 to-pink-50 hover:border-orange-400',
];

export default function CareerGuidance() {
  useScrollReveal();
  return (
    <>
      <PageHeader
        eyebrow="Career Guidance"
        title="What do you want to become? 🎯"
        subtitle="Explore 50+ careers, build your roadmap, and talk to pros — all for free. Your dream career is closer than you think!"
        breadcrumbs={[{ label: 'Career Guidance' }]}
      />

      {/* HERO BANNER */}
      <section className="section py-8">
        <div className="reveal relative overflow-hidden rounded-[2.5rem] shadow-card-lg border-4 border-white">
          <img src={careerHeroImage} alt="Teenagers discussing career goals" className="h-64 w-full object-cover sm:h-80" />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-800/80 via-brand-700/55 to-transparent" />
          <div className="absolute inset-0 flex items-center p-8 sm:p-14">
            <div className="max-w-lg">
              <span className="badge bg-yellow-400 text-yellow-900 mb-3">🔥 50+ careers explored</span>
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                Real salaries. Real timelines. Real advice. No fluff! 💯
              </h2>
            </div>
          </div>
          <span className="absolute top-6 right-8 text-5xl animate-float">🎯</span>
          <span className="absolute bottom-6 right-16 text-4xl animate-float-slow">⭐</span>
        </div>
      </section>

      {/* 4-STEP HOW IT WORKS */}
      <section className="section py-14 sm:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow reveal">🗺️ How it works</span>
          <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
            From confused to confident{' '}
            <span className="heading-gradient">in 4 steps! 🎉</span>
          </h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className={`reveal fun-card border-2 p-6 text-center ${cardAccents[i]}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span className="font-display text-xs font-extrabold text-purple-400">STEP {i + 1}</span>
              <div className="my-3 text-5xl animate-float" style={{ animationDelay: `${i * 0.7}s` }}>{s.emoji}</div>
              <h3 className="font-display text-lg font-bold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SPOTLIGHT CAREERS - image cards */}
      <section className="section py-12 sm:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow reveal">✨ Career Spotlight</span>
          <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
            See yourself in these roles! 🌟
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {spotlightCareers.map((c, i) => (
            <div
              key={c.title}
              className="reveal group relative overflow-hidden rounded-[1.5rem] shadow-card border-4 border-white cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-card-lg"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <img
                src={c.image}
                alt={`${c.title} career`}
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${c.bg}`} />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="chip bg-white/25 text-white backdrop-blur text-[11px] mb-2">{c.tag}</span>
                <h3 className="font-display text-xl font-extrabold text-white flex items-center gap-2">
                  <span className="text-2xl">{c.emoji}</span>{c.title}
                </h3>
              </div>
              <span className="absolute top-4 right-4 text-3xl animate-float opacity-80" style={{ animationDelay: `${i * 0.5}s` }}>{c.emoji}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CAREER CATEGORIES */}
      <section className="section py-12 sm:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow reveal"><Compass size={14} /> 🧭 Categories</span>
          <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
            Browse by what you love! ❤️
          </h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {careerCategories.map((c, i) => (
            <div
              key={c.name}
              className={`reveal group fun-card border-2 flex items-center gap-4 p-5 cursor-pointer ${cardAccents[i % 6]}`}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <span className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${c.gradient} text-white shadow-fun transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                <c.icon size={22} />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-sm font-bold text-slate-900">{c.name}</h3>
                <p className="text-xs text-slate-500 font-medium">{c.count} careers to explore</p>
              </div>
              <ArrowRight size={16} className="ml-auto text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-purple-500 flex-shrink-0" />
            </div>
          ))}
        </div>
      </section>

      {/* CAREER CARDS */}
      <section className="section py-12 sm:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow reveal"><Briefcase size={14} /> 💼 Career Cards</span>
          <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
            Careers, demystified! 🔓
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {careerCards.map((c, i) => (
            <div
              key={c.title}
              className={`reveal fun-card border-2 p-6 cursor-pointer ${cardAccents[i % 6]}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${c.gradient} text-white shadow-fun transition-transform hover:scale-110 hover:rotate-3`}>
                  <c.icon size={22} />
                </span>
                <span className={`chip ${cardAccents[i % 6].includes('purple') ? 'bg-purple-100 text-purple-700' : cardAccents[i % 6].includes('sky') ? 'bg-sky-100 text-sky-700' : cardAccents[i % 6].includes('pink') ? 'bg-pink-100 text-pink-700' : cardAccents[i % 6].includes('yellow') ? 'bg-yellow-100 text-yellow-700' : cardAccents[i % 6].includes('green') ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                  {c.category}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900">{c.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{c.desc}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {c.skills.map((s) => (
                  <span key={s} className="chip bg-purple-50 text-purple-700 text-[10px]">✨ {s}</span>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between rounded-2xl bg-white/80 px-4 py-3 text-xs border border-slate-100">
                <span className="font-bold text-slate-700 flex items-center gap-1"><Zap size={11} className="text-yellow-500" /> {c.salary}</span>
                <span className="text-slate-500 font-medium">{c.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ROADMAP */}
      <section className="section py-12 sm:py-16">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-purple-50 via-sky-50 to-green-50 border-2 border-purple-200 p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-purple-300/20 blur-3xl animate-blob" />
          <div className="grid items-center gap-8 lg:grid-cols-2 relative">
            <div>
              <span className="eyebrow reveal"><GraduationCap size={14} /> 🗺️ Your Roadmap</span>
              <h2 className="reveal mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 text-balance sm:text-4xl">
                Clear plan. Zero confusion. 💪
              </h2>
              <p className="reveal mt-3 text-slate-600 text-balance text-lg">
                Each career on TeenEase includes a step-by-step roadmap — subjects, courses, and skills to build right now!
              </p>
              <ul className="reveal mt-5 grid gap-3 text-sm text-slate-700">
                {[
                  { emoji: '📚', t: 'Personalized subjects to prioritize' },
                  { emoji: '🎓', t: 'Free and paid course recommendations' },
                  { emoji: '🏁', t: 'Milestones for Classes 9, 11, and 12' },
                ].map((item) => (
                  <li key={item.t} className="flex items-center gap-2.5 font-medium">
                    <span className="text-xl">{item.emoji}</span> {item.t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal grid gap-4">
              {[
                { stage: '📘 Class 9–10', task: 'Explore interests, shortlist 3 careers, take the quiz!', color: 'border-purple-200 bg-purple-50' },
                { stage: '📗 Class 11–12', task: 'Choose stream, focus subjects, start skill-building!', color: 'border-sky-200 bg-sky-50' },
                { stage: '🎓 After 12', task: 'Apply to courses, prep entrance exams, connect with mentors!', color: 'border-green-200 bg-green-50' },
              ].map((m) => (
                <div key={m.stage} className={`flex items-start gap-4 rounded-2xl p-5 border-2 ${m.color}`}>
                  <span className="font-display text-lg font-extrabold text-purple-600">{m.stage.split(' ')[0]}</span>
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900">{m.stage.substring(2)}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{m.task}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MENTORS */}
      <section className="section py-12 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="reveal relative overflow-hidden rounded-[2rem] shadow-card-lg border-4 border-white">
            <img src={mentorImage} alt="Students receiving career mentorship" className="h-80 w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 glass rounded-2xl p-4 border-2 border-white/60">
              <p className="font-display text-sm font-bold text-slate-900">400+ verified mentors ready! 🙌</p>
              <p className="text-xs text-slate-500 mt-0.5">1:1 sessions with real pros in your field</p>
            </div>
            <span className="absolute top-5 right-5 text-4xl animate-float">👩‍🏫</span>
          </div>
          <div>
            <span className="eyebrow reveal">✨ Connect</span>
            <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
              Talk to someone{' '}
              <span className="heading-gradient">in the field! 💬</span>
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {mentors.map((m, i) => (
                <div
                  key={m.name}
                  className={`reveal fun-card border-2 p-5 text-center ${cardAccents[i % 4]}`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <span className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${m.gradient} font-display text-xl font-bold text-white shadow-fun`}>
                    {m.initials}
                  </span>
                  <h3 className="mt-3 font-display text-sm font-bold text-slate-900">{m.name}</h3>
                  <p className="text-xs text-slate-500">{m.role}</p>
                  <span className="mt-2 chip bg-purple-100 text-purple-700 text-[10px]">🎯 {m.expertise}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        emoji="🎯"
        title="Still unsure what to pick?"
        subtitle="Our career quiz takes 5 minutes and surfaces paths matched to your strengths. No sign-up needed!"
        primary={{ label: 'Talk to a Mentor 🤝', to: '/contact' }}
        secondary={{ label: 'Read Resources 📚', to: '/resources' }}
      />
    </>
  );
}

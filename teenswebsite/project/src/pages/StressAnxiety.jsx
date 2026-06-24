import { useState } from 'react';
import { HeartHandshake, Play, Pause, RotateCcw, BookOpen, Brain } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import CTASection from '../components/CTASection.jsx';
import { wellnessTools } from '../data/content.jsx';
import { stressFacts, breathingSteps } from '../data/extras.jsx';
import useScrollReveal from '../components/useScrollReveal.jsx';

const wellnessHeroImage = 'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=1200';
const meditationImage = 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=700';
const journalImage = 'https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&cs=tinysrgb&w=700';
const walkingImage = 'https://images.pexels.com/photos/1612353/pexels-photo-1612353.jpeg?auto=compress&cs=tinysrgb&w=700';

const moodOptions = [
  { emoji: '😀', label: 'Happy', color: 'border-yellow-300 bg-yellow-50 hover:bg-yellow-100', selectedBg: 'bg-gradient-to-br from-yellow-400 to-orange-400', msg: "Amazing! You're radiating good vibes today! Keep spreading the sunshine 🌟", tip: 'Write down 3 things you are grateful for right now!' },
  { emoji: '😐', label: 'Okay', color: 'border-sky-300 bg-sky-50 hover:bg-sky-100', selectedBg: 'bg-gradient-to-br from-sky-400 to-brand-500', msg: "That's totally fine. Okay days are normal days — and normal is good! 💙", tip: 'Try a 2-minute breathing exercise to lift your energy a little.' },
  { emoji: '😟', label: 'Stressed', color: 'border-orange-300 bg-orange-50 hover:bg-orange-100', selectedBg: 'bg-gradient-to-br from-orange-400 to-pink-500', msg: "Stress is hard, but you are stronger. Let's tackle it together step by step 💪", tip: 'The 4-7-8 breathing below is scientifically proven to reduce stress in 60 seconds!' },
  { emoji: '😢', label: 'Sad', color: 'border-purple-300 bg-purple-50 hover:bg-purple-100', selectedBg: 'bg-gradient-to-br from-purple-500 to-brand-500', msg: "Feeling sad is okay. You are not alone and things will get better. We are here 🤗", tip: 'Reach out to a trusted friend, adult, or our mentors. Talking helps more than you know.' },
];

const tips = [
  { emoji: '📱', title: 'Take a screen break', desc: 'The 20-20-20 rule: every 20 min, look 20 feet away for 20 sec.', bg: 'bg-purple-50 border-purple-200' },
  { emoji: '💤', title: 'Sleep is non-negotiable', desc: 'Aim for 8–9 hours. Your brain processes stress while you rest.', bg: 'bg-sky-50 border-sky-200' },
  { emoji: '🚶', title: 'Move your body', desc: 'Even 10 minutes of walking lowers anxiety hormones measurably.', bg: 'bg-green-50 border-green-200' },
  { emoji: '💬', title: 'Talk it out', desc: 'Naming your feelings to someone reduces their intensity. Try it!', bg: 'bg-pink-50 border-pink-200' },
];

const wellnessPractices = [
  { src: meditationImage, label: 'Mindfulness & Meditation 🧘', desc: 'Ground yourself in the present', bg: 'from-sky-600/80 to-green-700/70' },
  { src: journalImage, label: 'Journaling 📓', desc: 'Process emotions through writing', bg: 'from-purple-600/80 to-brand-700/70' },
  { src: walkingImage, label: 'Move & Reset 🚶', desc: 'Even a short walk changes everything', bg: 'from-green-600/80 to-sky-700/70' },
];

export default function StressAnxiety() {
  useScrollReveal();
  const [selectedMood, setSelectedMood] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);

  const toggleBreathing = () => {
    if (animating) { setAnimating(false); return; }
    setAnimating(true);
    let i = phaseIdx;
    const interval = setInterval(() => {
      i = (i + 1) % breathingSteps.length;
      setPhaseIdx(i);
      if (i === 0) { setAnimating(false); clearInterval(interval); }
    }, 5000);
  };

  const phase = breathingSteps[phaseIdx];
  const mood = moodOptions[selectedMood];

  return (
    <>
      <PageHeader
        eyebrow="Stress & Anxiety Support"
        title="You are not broken. Just overwhelmed! 🤗"
        subtitle="Quick tools, positive vibes, and a calm space to breathe and recharge. You've got this!"
        breadcrumbs={[{ label: 'Stress & Anxiety' }]}
      />

      {/* HERO IMAGE */}
      <section className="section py-8">
        <div className="reveal relative overflow-hidden rounded-[2.5rem] shadow-card-lg border-4 border-white">
          <img src={wellnessHeroImage} alt="Student practicing mindfulness" className="h-64 w-full object-cover sm:h-80" />
          <div className="absolute inset-0 bg-gradient-to-r from-sky-800/80 via-green-700/55 to-transparent" />
          <div className="absolute inset-0 flex items-center p-8 sm:p-14">
            <div className="max-w-lg">
              <span className="badge bg-green-400 text-green-900 mb-3">💆 Your calm toolkit</span>
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                Your mind deserves the same care as your body 🧠❤️
              </h2>
            </div>
          </div>
          <span className="absolute top-5 right-8 text-5xl animate-float">🌈</span>
          <span className="absolute bottom-6 right-16 text-4xl animate-float-slow">💆</span>
        </div>
      </section>

      {/* CRISIS BANNER */}
      <section className="section py-4">
        <div className="reveal flex items-start gap-3 rounded-[1.5rem] border-2 border-orange-200 bg-gradient-to-r from-orange-50 to-yellow-50 p-5">
          <span className="text-3xl mt-0.5">⚠️</span>
          <div>
            <p className="font-display text-sm font-bold text-slate-900">In crisis right now?</p>
            <p className="mt-1 text-sm text-slate-600">
              If you are in immediate danger or thinking of hurting yourself, contact your local emergency number or a crisis helpline right away. This page is a supportive toolkit, not emergency care.
            </p>
          </div>
        </div>
      </section>

      {/* MOOD SELECTOR */}
      <section className="section py-14 sm:py-16">
        <div className="relative overflow-hidden rounded-[2.5rem] border-2 border-purple-200 bg-gradient-to-br from-purple-50 via-sky-50 to-green-50 p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-purple-300/20 blur-2xl animate-blob" />
          <div className="relative text-center">
            <span className="eyebrow reveal">💭 Mood Check-In</span>
            <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
              How are you feeling{' '}
              <span className="heading-gradient">right now? 🤔</span>
            </h2>
            <p className="reveal mt-3 text-slate-600 text-lg">Tap your current mood and we'll suggest what to do next!</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              {moodOptions.map((m, i) => (
                <button
                  key={m.label}
                  onClick={() => setSelectedMood(i)}
                  className={`reveal flex flex-col items-center gap-2 rounded-[1.5rem] border-2 p-5 transition-all duration-200 hover:scale-110 active:scale-95 min-w-[100px] ${
                    selectedMood === i
                      ? `${m.selectedBg} border-transparent text-white shadow-fun scale-110`
                      : m.color
                  }`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <span className="text-5xl">{m.emoji}</span>
                  <span className={`font-display text-sm font-bold ${selectedMood === i ? 'text-white' : 'text-slate-700'}`}>{m.label}</span>
                </button>
              ))}
            </div>
            {mood && (
              <div className="mt-8 reveal is-visible animate-fade-up mx-auto max-w-xl">
                <div className="rounded-[1.5rem] border-2 border-purple-200 bg-white p-6 shadow-card text-center">
                  <div className="text-5xl mb-3">{mood.emoji}</div>
                  <p className="font-display text-base font-bold text-slate-900">{mood.msg}</p>
                  <div className="mt-4 rounded-2xl bg-purple-50 border border-purple-200 p-4">
                    <p className="text-sm font-medium text-purple-800"><span className="font-bold">💡 Try this:</span> {mood.tip}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section py-8">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {stressFacts.map((s, i) => (
            <div
              key={s.label}
              className={`reveal fun-card border-2 p-6 text-center ${
                ['border-purple-200 bg-purple-50', 'border-sky-200 bg-sky-50', 'border-green-200 bg-green-50', 'border-yellow-200 bg-yellow-50'][i]
              }`}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <p className={`font-display text-2xl font-extrabold sm:text-3xl ${
                ['text-purple-600', 'text-sky-600', 'text-green-600', 'text-yellow-600'][i]
              }`}>{s.stat}</p>
              <p className="mt-1 text-xs text-slate-500 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WELLNESS PRACTICES - image cards */}
      <section className="section py-12 sm:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow reveal">🌿 Wellness Practices</span>
          <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
            Calm and positive ways to{' '}
            <span className="heading-gradient-green">feel better! 🌈</span>
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {wellnessPractices.map((w, i) => (
            <div
              key={w.label}
              className="reveal group relative overflow-hidden rounded-[1.5rem] shadow-card border-4 border-white cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-card-lg"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <img src={w.src} alt={w.label} className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className={`absolute inset-0 bg-gradient-to-t ${w.bg}`} />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="font-display text-base font-extrabold text-white">{w.label}</p>
                <p className="mt-1 text-xs text-white/80">{w.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BREATHING EXERCISE */}
      <section className="section py-12 sm:py-16">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-sky-50 via-green-50 to-mint-50 border-2 border-sky-200 p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sky-300/20 blur-3xl animate-blob" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="eyebrow reveal bg-sky-100 text-sky-700 ring-sky-200">🫁 4-7-8 Breathing</span>
              <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
                Reset in{' '}
                <span className="heading-gradient-green">60 seconds! ⏱️</span>
              </h2>
              <p className="reveal mt-3 text-slate-600 text-balance text-lg">
                The 4-7-8 technique calms your fight-or-flight response. Follow the animated circle!
              </p>
              <div className="reveal mt-6 flex items-center gap-3">
                <button onClick={toggleBreathing} className="btn-sky">
                  {animating ? <Pause size={16} /> : <Play size={16} />}
                  {animating ? '⏸ Pause' : '▶ Start Breathing'}
                </button>
                <button onClick={() => { setAnimating(false); setPhaseIdx(0); }} className="btn-ghost">
                  <RotateCcw size={16} /> Reset
                </button>
              </div>
            </div>
            <div className="reveal flex flex-col items-center">
              <div className="relative flex h-56 w-56 items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-sky-400/15 animate-pulse-ring" />
                <span className="absolute inset-0 rounded-full bg-sky-400/10 animate-pulse-ring [animation-delay:0.5s]" />
                <span
                  className={`absolute rounded-full bg-gradient-to-br from-sky-400 to-green-500 transition-all duration-[4000ms] ease-in-out shadow-sky-fun ${
                    phase.phase === 'Inhale' ? 'h-56 w-56 opacity-90' : phase.phase === 'Hold' ? 'h-56 w-56 opacity-100' : 'h-28 w-28 opacity-70'
                  }`}
                />
                <div className="relative z-10 text-center text-white">
                  <p className="font-display text-2xl font-extrabold">{phase.phase === 'Inhale' ? '🫁' : phase.phase === 'Hold' ? '✋' : phase.phase === 'Exhale' ? '💨' : '🔄'}</p>
                  <p className="font-display text-sm font-bold">{phase.phase}</p>
                  <p className="text-xs opacity-90">{phase.duration}</p>
                </div>
              </div>
              <p className="mt-6 max-w-xs text-center text-sm text-slate-600 font-medium">{phase.desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* WELLNESS TOOLS */}
      <section className="section py-12 sm:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow reveal">🛠️ Toolkit</span>
          <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
            Tools you can use{' '}
            <span className="heading-gradient">right now! ⚡</span>
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {wellnessTools.map((t, i) => {
            const Icon = t.icon;
            const colors = ['border-purple-200 bg-purple-50', 'border-sky-200 bg-sky-50', 'border-green-200 bg-green-50', 'border-yellow-200 bg-yellow-50'];
            const gradients = ['from-purple-500 to-brand-500', 'from-sky-400 to-green-500', 'from-green-500 to-mint-500', 'from-yellow-400 to-orange-400'];
            return (
              <div key={t.title} className={`reveal fun-card border-2 p-6 ${colors[i % 4]}`} style={{ transitionDelay: `${i * 80}ms` }}>
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${gradients[i % 4]} text-white shadow-fun`}>
                  <Icon size={20} />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-slate-900">{t.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{t.desc}</p>
                <span className={`mt-3 chip ${colors[i % 4]} text-[10px] font-bold`}>⏱️ {t.time}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* DAILY TIPS */}
      <section className="section py-12 sm:py-16">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 border-2 border-yellow-200 p-8 sm:p-10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow reveal bg-yellow-100 text-yellow-700 ring-yellow-200">⭐ Daily Habits</span>
            <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
              Tiny habits,{' '}
              <span className="heading-gradient-warm">big results! 🎉</span>
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {tips.map((t, i) => (
              <div key={t.title} className={`reveal fun-card border-2 flex items-start gap-4 p-5 ${t.bg}`} style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="text-4xl">{t.emoji}</span>
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900">{t.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        emoji="💆"
        title="Need someone to talk to? 🤗"
        subtitle="Our verified counselors are trained to listen — not lecture. Sessions are private, judgment-free, and totally safe!"
        primary={{ label: 'Talk to a Mentor 💬', to: '/contact' }}
        secondary={{ label: 'Explore Resources 📚', to: '/resources' }}
      />
    </>
  );
}

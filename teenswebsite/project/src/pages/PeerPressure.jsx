import { Mic, Shield, Quote } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import CTASection from '../components/CTASection.jsx';
import { peerStrategies, supportTips } from '../data/extras.jsx';
import { testimonials } from '../data/content.jsx';
import useScrollReveal from '../components/useScrollReveal.jsx';

const iconMap = { Users: '👥', Mic: '🎤', Shield: '🛡️', HeartHandshake: '🤝' };

const peerHeroImage = 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=1200';
const friendsImage = 'https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=700';
const classroomImage = 'https://images.pexels.com/photos/3184394/pexels-photo-3184394.jpeg?auto=compress&cs=tinysrgb&w=700';

const scenarios = [
  { situation: 'Friends want you to skip revision for a movie.', response: '"I want to hang out, but I can\'t today. Let\'s plan for the weekend!"', emoji: '📚', color: 'bg-purple-50 border-purple-200' },
  { situation: 'Someone offers you a vape at a party.', response: '"No thanks, I\'m good." Repeat calmly. You do not owe anyone an explanation.', emoji: '🚫', color: 'bg-sky-50 border-sky-200' },
  { situation: 'Group chat dares you to send something risky.', response: '"Not my thing." Leave the chat if pressure continues. Your peace > their approval!', emoji: '📱', color: 'bg-green-50 border-green-200' },
  { situation: 'Friends mock your study habits or grades.', response: '"We all have different priorities." Change the subject or walk away — your call!', emoji: '💪', color: 'bg-pink-50 border-pink-200' },
];

const strategyColors = [
  'border-purple-200 bg-purple-50',
  'border-sky-200 bg-sky-50',
  'border-green-200 bg-green-50',
  'border-pink-200 bg-pink-50',
];

export default function PeerPressure() {
  useScrollReveal();
  return (
    <>
      <PageHeader
        eyebrow="Peer Pressure Guidance"
        title="Hold your ground. Keep your squad! 🤝"
        subtitle="Real scripts, real strategies, real confidence. Learn to say no without losing your friends — or yourself!"
        breadcrumbs={[{ label: 'Peer Pressure' }]}
      />

      {/* HERO IMAGE */}
      <section className="section py-8">
        <div className="reveal relative overflow-hidden rounded-[2.5rem] shadow-card-lg border-4 border-white">
          <img src={peerHeroImage} alt="Friendly students at school" className="h-64 w-full object-cover sm:h-80" />
          <div className="absolute inset-0 bg-gradient-to-r from-pink-800/80 via-purple-700/55 to-transparent" />
          <div className="absolute inset-0 flex items-center p-8 sm:p-14">
            <div className="max-w-lg">
              <span className="badge bg-yellow-400 text-yellow-900 mb-3">🤝 You are not alone</span>
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                You do not have to go along to belong! 💙
              </h2>
            </div>
          </div>
          <span className="absolute top-6 right-8 text-5xl animate-float">🌟</span>
          <span className="absolute bottom-6 right-16 text-4xl animate-float-slow">💪</span>
        </div>
      </section>

      {/* WHAT IS PEER PRESSURE */}
      <section className="section py-12 sm:py-14">
        <div className="relative overflow-hidden rounded-[2.5rem] border-2 border-purple-200 bg-gradient-to-br from-purple-50 via-sky-50 to-pink-50 p-8 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <span className="eyebrow reveal">🤔 What is peer pressure?</span>
              <h2 className="reveal mt-4 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl text-balance">
                Not always loud. Sometimes it is just a{' '}
                <span className="heading-gradient-warm">knot in your stomach! 😟</span>
              </h2>
              <p className="reveal mt-3 text-slate-600 text-lg">
                Peer pressure is feeling like you <em>must</em> do something to fit in. It can be direct ("come on, just try it") or silent (everyone is doing it, so you feel you should too).
              </p>
              <p className="reveal mt-3 text-slate-600">
                Not all peer pressure is bad — friends can push you toward good habits too! The skill is knowing the difference and choosing on <strong>your own terms</strong>.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { label: '😬 Direct pressure', example: '"Come on, just one drink."', bg: 'bg-orange-50 border-orange-200' },
                { label: '👀 Indirect pressure', example: 'Everyone is vaping so you feel awkward saying no.', bg: 'bg-yellow-50 border-yellow-200' },
                { label: '💚 Positive pressure', example: 'Friends push you to study harder for exams!', bg: 'bg-green-50 border-green-200' },
                { label: '🚨 Negative pressure', example: 'Dared to send something you really do not want to.', bg: 'bg-pink-50 border-pink-200' },
              ].map((t, i) => (
                <div key={t.label} className={`reveal fun-card border-2 p-4 ${t.bg}`} style={{ transitionDelay: `${i * 70}ms` }}>
                  <p className="font-display text-sm font-bold text-slate-900">{t.label}</p>
                  <p className="mt-1 text-xs text-slate-600">{t.example}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SCHOOL LIFE IMAGES */}
      <section className="section py-12 sm:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow reveal">🏫 School Life</span>
          <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
            Real situations,{' '}
            <span className="heading-gradient">real strategies! 💡</span>
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <div className="reveal group relative overflow-hidden rounded-[1.5rem] shadow-card border-4 border-white transition-all duration-300 hover:-translate-y-2 hover:shadow-card-lg">
            <img src={friendsImage} alt="Students having a friendly interaction" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/70 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="font-display text-lg font-extrabold text-white">Navigating friend groups 👫</p>
              <p className="mt-1 text-xs text-white/80">You can keep your friends AND your boundaries!</p>
            </div>
            <span className="absolute top-4 right-4 text-4xl animate-float">🤝</span>
          </div>
          <div className="reveal group relative overflow-hidden rounded-[1.5rem] shadow-card border-4 border-white transition-all duration-300 hover:-translate-y-2 hover:shadow-card-lg">
            <img src={classroomImage} alt="Students collaborating in classroom" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-sky-900/70 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="font-display text-lg font-extrabold text-white">Standing up in groups 💪</p>
              <p className="mt-1 text-xs text-white/80">Confidence grows with every time you say no!</p>
            </div>
            <span className="absolute top-4 right-4 text-4xl animate-float-slow">🦸</span>
          </div>
        </div>
      </section>

      {/* STRATEGIES */}
      <section className="section py-12 sm:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow reveal">🗺️ A 4-Step Framework</span>
          <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
            Handle pressure{' '}
            <span className="heading-gradient">like a pro! 🏆</span>
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {peerStrategies.map((s, i) => (
            <div
              key={s.step}
              className={`reveal fun-card border-2 p-6 ${strategyColors[i % 4]}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between">
                <span className="font-display text-4xl font-extrabold text-purple-200">{s.step}</span>
                <span className="text-3xl">{['🕵️', '⏸️', '💎', '🔁'][i]}</span>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
              <div className="mt-4 flex items-start gap-2 rounded-2xl bg-white/80 border border-slate-100 p-4">
                <span className="text-lg">💬</span>
                <p className="text-xs text-slate-700 font-medium"><span className="font-bold text-purple-700">Example: </span>{s.example}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SUPPORT TIPS */}
      <section className="section py-12 sm:py-16">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-green-50 via-sky-50 to-purple-50 border-2 border-green-200 p-8 sm:p-10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow reveal bg-green-100 text-green-700 ring-green-200">💪 Build the Muscle</span>
            <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
              Long-term habits that make{' '}
              <span className="heading-gradient-green">saying no easier! 🙌</span>
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {supportTips.map((t, i) => {
              const colors = ['bg-purple-50 border-purple-200', 'bg-sky-50 border-sky-200', 'bg-green-50 border-green-200', 'bg-pink-50 border-pink-200'];
              const grads = ['from-purple-500 to-brand-500', 'from-sky-400 to-brand-500', 'from-green-500 to-sky-500', 'from-pink-500 to-purple-500'];
              return (
                <div key={t.title} className={`reveal fun-card border-2 p-5 text-center ${colors[i % 4]}`} style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="text-4xl block mb-3">{iconMap[t.icon] ?? '🛡️'}</span>
                  <span className={`flex h-10 w-10 mx-auto items-center justify-center rounded-2xl bg-gradient-to-br ${grads[i % 4]} text-white shadow-fun`}>
                    <Shield size={16} />
                  </span>
                  <h3 className="mt-3 font-display text-sm font-bold text-slate-900">{t.title}</h3>
                  <p className="mt-1 text-xs text-slate-600">{t.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCRIPTS */}
      <section className="section py-12 sm:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow reveal"><Mic size={14} /> 💬 Real Scripts</span>
          <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
            Exactly what to say!{' '}
            <span className="heading-gradient-warm">Practiced = powerful! 🎤</span>
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {scenarios.map((s, i) => (
            <div key={s.situation} className={`reveal fun-card border-2 p-6 ${s.color}`} style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="flex items-start gap-3">
                <span className="text-4xl">{s.emoji}</span>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">The Situation</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">{s.situation}</p>
                </div>
              </div>
              <div className="mt-4 rounded-2xl bg-white border border-green-200 p-4">
                <p className="text-xs font-bold text-green-700 uppercase tracking-wide flex items-center gap-1">✅ Try saying</p>
                <p className="mt-1.5 text-sm font-medium text-slate-800">"{s.response}"</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="section py-12 sm:py-16">
        <div className="reveal relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-purple-600 via-brand-500 to-pink-500 p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 animate-blob" />
          <span className="text-5xl block mb-4">💬</span>
          <p className="max-w-3xl font-display text-xl font-bold leading-relaxed text-white text-balance sm:text-2xl">
            "{testimonials[2].quote}"
          </p>
          <div className="mt-6 flex items-center gap-3">
            <span className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 text-sm font-bold text-white`}>
              {testimonials[2].initials}
            </span>
            <div>
              <p className="font-display text-sm font-bold text-white">{testimonials[2].name}</p>
              <p className="text-xs text-white/70">{testimonials[2].role}</p>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        emoji="🤝"
        title="Pressure getting heavy? 🏋️"
        subtitle="You do not have to figure it out alone. A mentor can help you rehearse, set boundaries, and stay true to yourself!"
        primary={{ label: 'Talk to Someone 💬', to: '/contact' }}
        secondary={{ label: 'Read Articles 📚', to: '/resources' }}
      />
    </>
  );
}

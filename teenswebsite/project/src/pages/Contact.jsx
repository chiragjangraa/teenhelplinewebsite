import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, Users, MessageCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import useScrollReveal from '../components/useScrollReveal.jsx';

const contactMethods = [
  { icon: Mail, label: 'Email', value: 'hello@teenease.org', emoji: '✉️', color: 'from-purple-500 to-brand-500', bg: 'bg-purple-50 border-purple-200' },
  { icon: Phone, label: 'Phone', value: '+1 (800) 555-0199', emoji: '📞', color: 'from-sky-400 to-green-500', bg: 'bg-sky-50 border-sky-200' },
  { icon: MapPin, label: 'Location', value: 'Online & worldwide', emoji: '🌍', color: 'from-pink-500 to-purple-500', bg: 'bg-pink-50 border-pink-200' },
  { icon: Clock, label: 'Response time', value: 'Within a few hours', emoji: '⚡', color: 'from-yellow-400 to-orange-400', bg: 'bg-yellow-50 border-yellow-200' },
];

const topics = ['Career Guidance', 'Mental Wellness', 'Peer Pressure', 'Mentorship', 'General Question', 'Other'];
const initialForm = { name: '', email: '', age: '', topic: topics[0], message: '', consent: false };

const teamImage = 'https://images.pexels.com/photos/8471835/pexels-photo-8471835.jpeg?auto=compress&cs=tinysrgb&w=900';
const supportImage = 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=700';

export default function Contact() {
  useScrollReveal();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please tell us your name!';
    if (!form.email.trim()) e.email = 'Email is required!';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (form.age && (Number(form.age) < 10 || Number(form.age) > 25)) e.age = 'Age must be between 10 and 25';
    if (!form.message.trim() || form.message.trim().length < 10) e.message = 'Tell us a little more (10+ characters)!';
    if (!form.consent) e.consent = 'Please check this before sending!';
    return e;
  };

  const handleChange = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setSubmitted(true);
    setForm(initialForm);
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Say hello! We are listening 👋"
        subtitle="Whether you have a question, need a mentor, or just want to talk — we are here. Your message is safe and private!"
        breadcrumbs={[{ label: 'Contact' }]}
      />

      {/* HERO IMAGE */}
      <section className="section py-8">
        <div className="reveal relative overflow-hidden rounded-[2.5rem] shadow-card-lg border-4 border-white">
          <img src={teamImage} alt="Friendly support team ready to help students" className="h-56 w-full object-cover sm:h-64" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-800/80 via-purple-700/55 to-transparent" />
          <div className="absolute inset-0 flex items-center p-8 sm:p-12">
            <div className="max-w-lg">
              <span className="badge bg-yellow-400 text-yellow-900 mb-3">👋 Real humans, real care</span>
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                A real team responds to every message with kindness 💙
              </h2>
            </div>
          </div>
          <span className="absolute top-5 right-8 text-5xl animate-float">💬</span>
        </div>
      </section>

      {/* CONTACT METHODS */}
      <section className="section py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactMethods.map((m, i) => (
            <div key={m.label} className={`reveal fun-card border-2 p-6 text-center ${m.bg}`} style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="text-4xl block mb-3">{m.emoji}</span>
              <span className={`mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${m.color} text-white shadow-fun`}>
                <m.icon size={18} />
              </span>
              <p className="mt-3 text-xs text-slate-500 font-semibold">{m.label}</p>
              <p className="font-display text-sm font-bold text-slate-900">{m.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FORM */}
      <section className="section py-8 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-5">
          {/* Sidebar */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <div className="reveal relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-purple-600 via-brand-500 to-sky-500 p-8 flex-1">
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10 animate-blob" />
              <span className="text-5xl block mb-4">🤝</span>
              <h2 className="relative font-display text-2xl font-extrabold text-white">
                A safe space to talk 💙
              </h2>
              <p className="relative mt-2 text-sm text-white/85">
                Every message goes to a small, kind team. We respond with empathy, never judgment. You are never alone!
              </p>
              <ul className="relative mt-6 grid gap-3 text-sm text-white/90">
                {[
                  { emoji: '🔒', t: 'Confidential and private' },
                  { emoji: '❤️', t: 'Trained responders' },
                  { emoji: '🎁', t: 'Free to reach out' },
                ].map((item) => (
                  <li key={item.t} className="flex items-center gap-2 font-medium">
                    <span className="text-lg">{item.emoji}</span> {item.t}
                  </li>
                ))}
              </ul>
              <span className="absolute bottom-4 right-6 text-4xl animate-float-slow">🌈</span>
            </div>
            {/* Support image */}
            <div className="reveal relative overflow-hidden rounded-[2rem] shadow-card border-4 border-white">
              <img src={supportImage} alt="Students getting support" className="h-44 w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2">
                <span className="text-2xl">🎓</span>
                <p className="text-sm font-bold text-white">25,000+ teens helped!</p>
              </div>
            </div>
          </div>

          {/* Form card */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} noValidate className="reveal rounded-[2.5rem] border-2 border-purple-200 bg-gradient-to-br from-purple-50 via-sky-50 to-white p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl">✉️</span>
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-slate-900">Send us a message!</h2>
                  <p className="text-sm text-slate-500">We'll get back to you within a few hours 🚀</p>
                </div>
              </div>

              {submitted && (
                <div className="mb-6 flex items-start gap-3 rounded-2xl border-2 border-green-300 bg-green-50 p-4 text-sm text-green-800">
                  <span className="text-2xl">🎉</span>
                  <div>
                    <p className="font-display font-bold">Message sent! Yay!</p>
                    <p className="mt-0.5 opacity-90">Thanks for reaching out! We will get back to you soon! 💙</p>
                  </div>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Your Name" error={errors.name} required emoji="😊">
                  <input type="text" value={form.name} onChange={(e) => handleChange('name', e.target.value)} placeholder="Your name" className={inputClass(errors.name)} />
                </Field>
                <Field label="Email" error={errors.email} required emoji="✉️">
                  <input type="email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} placeholder="you@email.com" className={inputClass(errors.email)} />
                </Field>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Age (optional)" error={errors.age} emoji="🎂" hint="So we can tailor our reply!">
                  <input type="number" min="10" max="25" value={form.age} onChange={(e) => handleChange('age', e.target.value)} placeholder="e.g. 16" className={inputClass(errors.age)} />
                </Field>
                <Field label="Topic" required emoji="🎯">
                  <select value={form.topic} onChange={(e) => handleChange('topic', e.target.value)} className={inputClass()}>
                    {topics.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </Field>
              </div>

              <div className="mt-4">
                <Field label="Your Message" error={errors.message} required emoji="💬">
                  <textarea rows={5} value={form.message} onChange={(e) => handleChange('message', e.target.value)} placeholder="Tell us what is on your mind... we are listening! 🤗" className={`${inputClass(errors.message)} resize-none`} />
                </Field>
              </div>

              <label className="mt-5 flex items-start gap-3 text-sm text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => handleChange('consent', e.target.checked)}
                  className="mt-0.5 h-5 w-5 rounded-lg border-2 border-purple-300 text-purple-600 focus:ring-purple-400"
                />
                <span>
                  <span className="mr-1">⚠️</span>
                  I understand this is not an emergency service. If I am in danger, I will contact local emergency services first.
                  <span className="text-pink-600 font-bold"> *</span>
                </span>
              </label>
              {errors.consent && <p className="mt-1 text-xs font-semibold text-pink-600">⚠️ {errors.consent}</p>}

              <button type="submit" className="btn-primary mt-6 w-full sm:w-auto text-base px-8 py-3.5">
                Send Message 🚀 <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, children, error, required, emoji, hint }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-bold text-slate-700">
        {emoji && <span className="mr-1.5">{emoji}</span>}
        {label}{required && <span className="text-pink-600 font-bold"> *</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-slate-400 font-medium">{hint}</p>}
      {error && <p className="mt-1 text-xs font-semibold text-pink-600">⚠️ {error}</p>}
    </div>
  );
}

function inputClass(error) {
  return `w-full rounded-2xl border-2 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 font-medium ${
    error
      ? 'border-pink-400 focus:border-pink-400 focus:ring-pink-400/30'
      : 'border-purple-200 focus:border-purple-400 focus:ring-purple-400/30 hover:border-purple-300'
  }`;
}

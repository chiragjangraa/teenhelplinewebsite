import {
  Rocket, Brain, Users, BookOpen, HeartHandshake, Compass,
  Palette, Code2, Stethoscope, Megaphone, FlaskConical, Briefcase,
} from 'lucide-react';

export const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Career Guidance', path: '/career-guidance' },
  { name: 'Stress & Anxiety', path: '/stress-anxiety' },
  { name: 'Peer Pressure', path: '/peer-pressure' },
  { name: 'Resources', path: '/resources' },
  { name: 'FAQ', path: '/faq' },
  { name: 'Contact', path: '/contact' },
];

export const features = [
  {
    icon: Compass,
    title: 'Career Guidance',
    desc: 'Discover paths that match your strengths, from tech to the arts, with expert roadmaps.',
    color: 'from-brand-500 to-brand-700',
    href: '/career-guidance',
  },
  {
    icon: HeartHandshake,
    title: 'Stress & Anxiety Support',
    desc: 'Practical tools, breathing exercises, and a safe space to feel heard.',
    color: 'from-mint-500 to-mint-700',
    href: '/stress-anxiety',
  },
  {
    icon: Users,
    title: 'Peer Pressure Guidance',
    desc: 'Learn to say no with confidence and stay true to your values.',
    color: 'from-accent-500 to-accent-700',
    href: '/peer-pressure',
  },
  {
    icon: BookOpen,
    title: 'Study Resources',
    desc: 'Curated articles, guides, and downloads to level up your learning.',
    color: 'from-brand-600 to-accent-500',
    href: '/resources',
  },
];

export const stats = [
  { label: 'Teens Supported', value: '25K+' },
  { label: 'Verified Mentors', value: '400+' },
  { label: 'Resources Published', value: '1,200+' },
  { label: 'Avg. Rating', value: '4.9/5' },
];

export const careerCategories = [
  { icon: Code2, name: 'Technology & Coding', count: 18, gradient: 'from-brand-500 to-brand-700' },
  { icon: Palette, name: 'Design & Creative Arts', count: 14, gradient: 'from-accent-500 to-pink-500' },
  { icon: Stethoscope, name: 'Medicine & Health', count: 12, gradient: 'from-mint-500 to-emerald-600' },
  { icon: Megaphone, name: 'Business & Marketing', count: 16, gradient: 'from-violet-500 to-brand-500' },
  { icon: FlaskConical, name: 'Science & Research', count: 10, gradient: 'from-cyan-500 to-blue-600' },
  { icon: Briefcase, name: 'Civil Services & Law', count: 9, gradient: 'from-amber-500 to-orange-600' },
];

export const careerCards = [
  {
    icon: Code2,
    title: 'Software Developer',
    category: 'Technology',
    salary: '$70K - $150K',
    duration: '4 yr Degree / Bootcamp',
    skills: ['Problem Solving', 'Programming', 'Teamwork'],
    desc: 'Build apps, websites, and tools that millions of people use every day.',
    gradient: 'from-brand-500 to-brand-700',
  },
  {
    icon: Palette,
    title: 'UX / UI Designer',
    category: 'Creative',
    salary: '$55K - $120K',
    duration: '3-4 yr Degree',
    skills: ['Empathy', 'Visual Design', 'Prototyping'],
    desc: 'Design beautiful, usable experiences that make technology accessible.',
    gradient: 'from-accent-500 to-pink-500',
  },
  {
    icon: Stethoscope,
    title: 'Doctor (MBBS)',
    category: 'Healthcare',
    salary: '$90K - $250K',
    duration: '5.5 yr MBBS',
    skills: ['Compassion', 'Biology', 'Resilience'],
    desc: 'Diagnose, treat, and care for patients to improve and save lives.',
    gradient: 'from-mint-500 to-emerald-600',
  },
  {
    icon: Megaphone,
    title: 'Digital Marketer',
    category: 'Business',
    salary: '$50K - $110K',
    duration: 'Degree / Certifications',
    skills: ['Creativity', 'Analytics', 'Communication'],
    desc: 'Grow brands online through content, ads, and data-driven strategy.',
    gradient: 'from-violet-500 to-brand-500',
  },
  {
    icon: FlaskConical,
    title: 'Research Scientist',
    category: 'Science',
    salary: '$60K - $140K',
    duration: 'Masters / PhD',
    skills: ['Critical Thinking', 'Curiosity', 'Patience'],
    desc: 'Run experiments and discover solutions to real-world problems.',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    icon: Briefcase,
    title: 'Civil Services / IAS',
    category: 'Public Service',
    salary: 'Govt. Pay Scale',
    duration: 'Graduation + Exam',
    skills: ['Leadership', 'Knowledge', 'Integrity'],
    desc: 'Lead public administration and drive meaningful societal change.',
    gradient: 'from-amber-500 to-orange-600',
  },
];

export const mentors = [
  { name: 'Dr. Ananya Rao', role: 'Clinical Psychologist', expertise: 'Anxiety & Stress', rating: 4.9, sessions: '1.2K', initials: 'AR', gradient: 'from-brand-500 to-mint-500' },
  { name: 'Rohan Mehta', role: 'Senior Software Engineer', expertise: 'Tech Careers', rating: 4.8, sessions: '940', initials: 'RM', gradient: 'from-brand-600 to-accent-500' },
  { name: 'Sara Khan', role: 'Career Coach', expertise: 'Stream Selection', rating: 5.0, sessions: '2.1K', initials: 'SK', gradient: 'from-violet-500 to-brand-500' },
  { name: 'Dr. Vikram Singh', role: 'Adolescent Counselor', expertise: 'Peer Pressure', rating: 4.9, sessions: '1.6K', initials: 'VS', gradient: 'from-accent-500 to-pink-500' },
];

export const testimonials = [
  {
    name: 'Ira, 16',
    role: 'Class 11 Student',
    initials: 'IR',
    gradient: 'from-brand-500 to-mint-500',
    quote: 'TeenEase helped me pick the right stream without the usual panic. The career roadmap gave me a clear plan and I finally feel in control of my future.',
  },
  {
    name: 'Aarav, 14',
    role: 'Class 9 Student',
    initials: 'AA',
    gradient: 'from-accent-500 to-pink-500',
    quote: 'The breathing exercises got me through exam week. I used to feel paralyzed before tests, now I have a toolkit that actually works.',
  },
  {
    name: 'Meera, 17',
    role: 'Class 12 Student',
    initials: 'ME',
    gradient: 'from-violet-500 to-brand-500',
    quote: 'My mentor helped me deal with peer pressure from friends who kept pressuring me to skip classes. I learned to set boundaries without losing them.',
  },
  {
    name: 'Dev, 15',
    role: 'Class 10 Student',
    initials: 'DV',
    gradient: 'from-mint-500 to-emerald-600',
    quote: 'The resources section is gold. I went from average to top of my class using the study techniques and time management guides.',
  },
];

export const faqs = [
  {
    q: 'Is TeenEase free to use?',
    a: 'Yes! Core resources, articles, and guides are completely free. 1:1 mentorship sessions may have a nominal fee, but we offer free sessions for students who need them.',
  },
  {
    q: 'Is my information private and safe?',
    a: 'Absolutely. Your conversations with mentors and any data you share are confidential. We never share personal information with third parties, ever.',
  },
  {
    q: 'Who are the mentors?',
    a: 'Our mentors are verified professionals including psychologists, career coaches, engineers, designers, and educators. Every mentor undergoes a thorough background check.',
  },
  {
    q: 'I am 13 — can I sign up alone?',
    a: 'You can explore our public resources freely. For mentorship sessions, we recommend a parent or guardian be involved. We make this easy and respectful of your privacy.',
  },
  {
    q: 'I am in crisis right now. What should I do?',
    a: 'If you are in immediate danger, please contact your local emergency number or a crisis helpline right away. TeenEase offers guidance but is not a replacement for emergency services.',
  },
  {
    q: 'Can TeenEase replace therapy?',
    a: 'No. TeenEase provides guidance and mentorship, but it is not a substitute for professional medical treatment. If you need clinical therapy, our counselors can help guide you to the right resources.',
  },
];

export const articles = [
  {
    title: 'How to Choose Your Career Path at 16',
    category: 'Careers',
    readTime: '6 min',
    excerpt: 'A simple framework to match your interests, strengths, and values to a fulfilling career — without the overwhelm.',
    date: 'May 2025',
    color: 'from-brand-500 to-brand-700',
  },
  {
    title: '5 Breathing Techniques That Actually Reduce Anxiety',
    category: 'Mental Health',
    readTime: '4 min',
    excerpt: 'Science-backed breathing exercises you can do anywhere, anytime, to calm a racing mind in under two minutes.',
    date: 'May 2025',
    color: 'from-mint-500 to-emerald-600',
  },
  {
    title: 'Saying No Without Losing Friends',
    category: 'Peer Pressure',
    readTime: '5 min',
    excerpt: 'Practical scripts and mindset shifts for holding your ground when friends push you into things you do not want.',
    date: 'Apr 2025',
    color: 'from-accent-500 to-pink-500',
  },
  {
    title: 'The Pomodoro Method: Study Smarter, Not Longer',
    category: 'Study Skills',
    readTime: '7 min',
    excerpt: 'Why the 25/5 technique beats marathon studying, and how to set it up with tools you already own.',
    date: 'Apr 2025',
    color: 'from-violet-500 to-brand-500',
  },
  {
    title: 'Dealing with Exam Stress: A Teen Survival Guide',
    category: 'Mental Health',
    readTime: '8 min',
    excerpt: 'A practical plan covering sleep, revision, breaks, and mindset for getting through exam season intact.',
    date: 'Mar 2025',
    color: 'from-cyan-500 to-blue-600',
  },
  {
    title: 'What to Do When You Feel Lost About Your Future',
    category: 'Self-Discovery',
    readTime: '6 min',
    excerpt: 'Feeling unsure is normal — here is how to turn uncertainty into a process of curious exploration.',
    date: 'Mar 2025',
    color: 'from-amber-500 to-orange-600',
  },
];

export const wellnessTools = [
  { icon: Brain, title: '4-7-8 Breathing', desc: 'Calm your nervous system in under a minute with this guided pattern.', time: '2 min' },
  { icon: BookOpen, title: 'Journaling Prompts', desc: 'Reflective prompts to process emotions and find clarity.', time: '10 min' },
  { icon: HeartHandshake, title: 'Mood Check-In', desc: 'Track how you feel and spot patterns over time.', time: '1 min' },
  { icon: Rocket, title: '5-Min Reset', desc: 'A quick body scan to release tension before a big moment.', time: '5 min' },
];

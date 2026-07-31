import {
  Brain, Route, FileText, Mic, FolderGit2, Code2, Briefcase, MessageSquare,
  LayoutDashboard, Sparkles, ShieldCheck, Rocket, Target, TrendingUp, Users2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
  accent: string;
};

export const features: Feature[] = [
  {
    icon: Brain,
    title: 'AI Career Assessment',
    description: 'Personality, interest and aptitude analysis that maps your strengths to the right career paths.',
    points: ['Personality analysis', 'Interest mapping', 'Aptitude evaluation', 'Career recommendations'],
    accent: 'from-brand-500 to-brand-700',
  },
  {
    icon: Target,
    title: 'AI Skill Gap Analysis',
    description: 'Upload your resume, GitHub or LinkedIn and let AI pinpoint missing skills and weak areas.',
    points: ['Resume parsing', 'GitHub analysis', 'LinkedIn import', 'Priority learning plan'],
    accent: 'from-accent-500 to-accent-700',
  },
  {
    icon: Route,
    title: 'Personalized Roadmap',
    description: 'A month-by-month learning plan tailored to your goal — from Python to interview prep.',
    points: ['Goal-based planning', 'Monthly milestones', 'Progress tracking', 'Adaptive re-planning'],
    accent: 'from-brand-400 to-accent-500',
  },
  {
    icon: FileText,
    title: 'AI Resume Builder',
    description: 'ATS-optimized resumes with live scoring, keyword suggestions and improvement tips.',
    points: ['ATS optimization', 'Resume scoring', 'Keyword suggestions', 'One-click improvements'],
    accent: 'from-accent-400 to-brand-600',
  },
  {
    icon: Mic,
    title: 'AI Mock Interview',
    description: 'Practice voice, coding and HR interviews with instant feedback and a confidence score.',
    points: ['Voice interviews', 'Coding rounds', 'HR interviews', 'Confidence score'],
    accent: 'from-brand-500 to-accent-600',
  },
  {
    icon: FolderGit2,
    title: 'Project Recommendations',
    description: 'AI suggests projects aligned to your current skills, career goal and experience level.',
    points: ['Skill-matched', 'Goal-aligned', 'Difficulty scaled', 'Portfolio-ready'],
    accent: 'from-accent-500 to-brand-600',
  },
  {
    icon: Code2,
    title: 'Coding Tracker',
    description: 'Sync LeetCode, HackerRank and GitHub to track streaks and problem-solving growth.',
    points: ['LeetCode sync', 'HackerRank sync', 'GitHub activity', 'Daily streaks'],
    accent: 'from-brand-600 to-brand-800',
  },
  {
    icon: Briefcase,
    title: 'Internship Recommendations',
    description: 'Personalized internship matches based on your skills, location and interests.',
    points: ['Skill matching', 'Location filters', 'Interest-based', 'Experience aware'],
    accent: 'from-accent-600 to-accent-800',
  },
  {
    icon: MessageSquare,
    title: 'AI Mentor Chatbot',
    description: 'A 24/7 assistant for career planning, interview prep, learning paths and resume help.',
    points: ['24/7 availability', 'Career guidance', 'Learning advice', 'Instant answers'],
    accent: 'from-brand-500 to-accent-500',
  },
];

export type Benefit = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const benefits: Benefit[] = [
  {
    icon: Sparkles,
    title: 'End-to-end guidance',
    description: 'From your first semester to your first job — one platform covers the entire journey.',
  },
  {
    icon: TrendingUp,
    title: 'Data-driven decisions',
    description: 'Every recommendation is backed by your real data, not generic advice.',
  },
  {
    icon: ShieldCheck,
    title: 'Private & secure',
    description: 'Your profile, resume and progress belong to you. Bank-grade security throughout.',
  },
  {
    icon: Rocket,
    title: 'Built for momentum',
    description: 'Streaks, scores and milestones keep you motivated and moving forward.',
  },
];

export type Stat = { value: number; suffix: string; prefix?: string; label: string };

export const stats: Stat[] = [
  { value: 1, suffix: 'M+', label: 'Engineering graduates yearly' },
  { value: 85, suffix: '%', label: 'Feel unprepared for placements' },
  { value: 12, suffix: '+', label: 'Core AI features' },
  { value: 24, suffix: '/7', label: 'AI mentor availability' },
];

export type Testimonial = {
  name: string;
  role: string;
  branch: string;
  quote: string;
  initial: string;
  tone: string;
};

export const testimonials: Testimonial[] = [
  {
    name: 'Aarav Sharma',
    role: 'Final Year, CSE',
    branch: 'NIT Trichy',
    quote: 'The skill gap analysis was eye-opening. Within 4 months I went from confused to landing a dream AI engineer internship. The roadmap kept me on track every single week.',
    initial: 'A',
    tone: 'bg-brand-500',
  },
  {
    name: 'Priya Reddy',
    role: 'Pre-final Year, AI/ML',
    branch: 'BITS Pilani',
    quote: 'Mock interviews were a game changer. The confidence score feedback helped me fix my nervousness before real placement rounds. I felt prepared, not anxious.',
    initial: 'P',
    tone: 'bg-accent-500',
  },
  {
    name: 'Rohan Verma',
    role: 'Graduate, IT',
    branch: 'VIT Vellore',
    quote: 'The resume builder got me from 3 callbacks to 17. The ATS scoring showed me exactly what was missing. Worth every rupee of the Pro plan.',
    initial: 'R',
    tone: 'bg-brand-600',
  },
  {
    name: 'Sneha Iyer',
    role: '2nd Year, ECE',
    branch: 'COEP Pune',
    quote: 'I had no idea what career path suited me. The career assessment matched me to data engineering and now I have a clear 3-year plan. No more guessing.',
    initial: 'S',
    tone: 'bg-accent-600',
  },
  {
    name: 'Karthik Nair',
    role: '3rd Year, Mechanical',
    branch: 'NIT Surathkal',
    quote: 'As a mechanical student transitioning to software, CareerPilot built me a bridge. The project recommendations filled my portfolio exactly where I was weak.',
    initial: 'K',
    tone: 'bg-brand-700',
  },
  {
    name: 'Ananya Gupta',
    role: 'Final Year, Data Science',
    branch: 'IIIT Hyderabad',
    quote: 'The coding tracker kept my streak alive for 120 days. Seeing my progress visually made preparing for placements addictive instead of stressful.',
    initial: 'A',
    tone: 'bg-accent-700',
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: 'Who is CareerPilot AI built for?',
    a: 'Engineering students across all years and branches — CS, AI, Data Science, ECE, IT, Mechanical, Civil and Electrical. It also serves recent graduates, internship seekers and college placement cells.',
  },
  {
    q: 'How does the AI skill gap analysis work?',
    a: 'You upload your resume, GitHub or LinkedIn profile. Our AI parses your experience, compares it against your target role requirements, and returns a prioritized list of missing skills and weak areas with a learning plan.',
  },
  {
    q: 'Is my data private and secure?',
    a: 'Absolutely. Your profile, resume, coding data and progress are encrypted and visible only to you. We never share personal data with recruiters without your explicit consent.',
  },
  {
    q: 'Can I use CareerPilot for free?',
    a: 'Yes. The Free plan includes career assessment, a basic roadmap and the coding tracker. Pro and Campus plans unlock AI mock interviews, resume builder, project recommendations and priority mentor access.',
  },
  {
    q: 'Does it work for non-CS branches?',
    a: 'Yes. CareerPilot supports students transitioning from Mechanical, Civil, Electrical and ECE into software, data and core roles. Roadmaps adapt to your starting point and target career.',
  },
  {
    q: 'How is this different from LinkedIn or Coursera?',
    a: 'LinkedIn is networking, Coursera is courses. CareerPilot is the only platform that connects assessment, skill gap analysis, learning, resume building, interview practice and placement tracking into one personalized journey.',
  },
];

export type Plan = {
  name: string;
  price: string;
  period: string;
  tagline: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

export const plans: Plan[] = [
  {
    name: 'Free',
    price: '₹0',
    period: 'forever',
    tagline: 'Start your career journey today.',
    features: [
      'AI Career Assessment',
      'Basic personalized roadmap',
      'Coding tracker (1 platform)',
      'Community access',
      'Limited AI mentor queries',
    ],
    cta: 'Get started free',
  },
  {
    name: 'Pro',
    price: '₹499',
    period: 'per month',
    tagline: 'Everything you need to land your dream job.',
    features: [
      'Everything in Free',
      'AI Skill Gap Analysis (resume + GitHub + LinkedIn)',
      'Full personalized roadmap',
      'AI Resume Builder with ATS scoring',
      'AI Mock Interviews (10 / month)',
      'Project recommendation engine',
      'Coding tracker (all platforms)',
      'Priority AI mentor 24/7',
    ],
    cta: 'Start 7-day trial',
    highlighted: true,
  },
  {
    name: 'Campus',
    price: '₹299',
    period: 'per student / month',
    tagline: 'For colleges, universities and placement cells.',
    features: [
      'Everything in Pro',
      'Institutional dashboard',
      'Cohort placement analytics',
      'Dedicated career coach',
      'Campus ambassador program',
      'Custom skill tracks',
      'Bulk onboarding',
    ],
    cta: 'Talk to sales',
  },
];

export const dashboardNav = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Profile', to: '/profile', icon: Users2 },
  { label: 'Settings', to: '/settings', icon: Target },
] as const;

import React, { useState, useEffect, useMemo } from 'react';
import {
  Menu,
  X,
  Sun,
  Moon,
  Code2,
  Cpu,
  Cloud,
  Award,
  GraduationCap,
  Terminal,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Building2,
  Printer,
  Send,
  CheckCircle2,
  ArrowUp,
  ChevronRight,
  Sparkles,
  BookOpen,
  Layers,
  Filter,
  AlertCircle,
  Plane,
  Wrench
} from 'lucide-react';

// ==========================================
// DATA: Projects, Resume & Stats
// ==========================================

const QUICK_STATS = [
  { label: 'B.Tech IT @ KIET', sublabel: 'Muradnagar, Ghaziabad', icon: GraduationCap },
  { label: 'C++ & DSA Focus', sublabel: 'Daily LeetCode Practice', icon: Code2 },
  { label: 'NASA ARSET Certified', sublabel: 'Remote Sensing Training', icon: Award },
  { label: 'AWS Cloud Prep', sublabel: 'CLF-C02 Track', icon: Cloud }
];

const PROJECTS_DATA = [
  {
    id: 1,
    title: 'Student Records Management System',
    category: 'Systems & CLI',
    language: 'C++',
    shortDesc: 'Struct-based CLI program handling student roll numbers, names, marks arrays, average calculation, and highest-average lookup.',
    fullDesc: 'A structured command-line utility engineered in C++ using custom `struct` definitions and array manipulation. The system efficiently stores student roll numbers, full names, and multi-subject marks, computes individual grade averages, and performs a linear scan to identify the top-performing student. Designed with clean input validation and modular functions.',
    techStack: ['C++', 'Structs', 'Arrays', 'CLI Design', 'Control Flow'],
    highlights: [
      'Modular struct-based data representation for student entities',
      'Automated average calculation across variable subject marks',
      'O(n) highest-average lookup with formatted console output'
    ],
    githubUrl: 'https://github.com/',
    icon: Terminal
  },
  {
    id: 2,
    title: 'Tiered Electricity Billing Calculator',
    category: 'Systems & CLI',
    language: 'C++',
    shortDesc: 'Condition-driven billing engine handling tiered unit slabs, surcharges, and minimum bill enforcement.',
    fullDesc: 'A practical rule-based billing engine developed in C++ that accurately calculates utility charges across progressive unit consumption slabs. Incorporates conditional surcharge logic for high-usage tiers and strictly enforces a base minimum bill policy.',
    techStack: ['C++', 'Conditionals', 'Arithmetic Logic', 'Edge-Case Handling'],
    highlights: [
      'Multi-slab progressive unit rate calculation',
      'Automatic surcharge percentage applied above threshold limits',
      'Minimum payable bill enforcement and clear itemized summary'
    ],
    githubUrl: 'https://github.com/',
    icon: Cpu
  },
  {
    id: 3,
    title: 'String Pattern & Rotation Analyzer',
    category: 'C++ & Algorithms',
    language: 'C++',
    shortDesc: 'Algorithmic tool validating alternating character patterns and performing modular left-rotations.',
    fullDesc: 'An algorithmic C++ string processing utility designed to strengthen character-array and index-mapping fundamentals. It validates whether input strings follow strict alternating character sequences and executes efficient modular left-rotations without unnecessary memory overhead.',
    techStack: ['C++', 'Strings', 'Modular Arithmetic', 'Algorithms'],
    highlights: [
      'Alternating character sequence validator with O(n) complexity',
      'Modular left-rotation logic handling arbitrary shift counts',
      'Clean edge-case handling for single-character and empty strings'
    ],
    githubUrl: 'https://github.com/',
    icon: Code2
  },
  {
    id: 4,
    title: 'Algorithmic Pattern & Recursion Suite',
    category: 'C++ & Algorithms',
    language: 'C++',
    shortDesc: 'Collection of foundational C++ programs including Recursive Fibonacci, Floyd\'s Triangle, Pascal\'s Triangle, Prime & Abundant Number checkers.',
    fullDesc: 'A comprehensive suite of core C++ problem-solving programs built to master loops, nested iteration, recursion trees, and mathematical logic. Includes Recursive Fibonacci series generation, Floyd\'s and Pascal\'s Triangles, plus optimized Prime and Abundant number checkers.',
    techStack: ['C++', 'Recursion', 'Nested Loops', 'Number Theory'],
    highlights: [
      'Recursive Fibonacci sequence with base-case tracing',
      'Formatted Floyd\'s Triangle and Pascal\'s Triangle generators',
      'Prime & Abundant number verification algorithms'
    ],
    githubUrl: 'https://github.com/',
    icon: Layers
  },
  {
    id: 5,
    title: 'Personal Professional Portfolio Website',
    category: 'Web & Cloud',
    language: 'React.js',
    shortDesc: 'This responsive, SEO-friendly portfolio built to showcase skills, interactive resume, and projects.',
    fullDesc: 'Designed and developed as part of Task 1, this single-page React.js portfolio combines semantic HTML5 architecture for SEO visibility, subtle glassmorphism UI, a persistent dark/light theme switcher, an interactive tabbed resume with print support, filterable project showcases, and a validated contact form.',
    techStack: ['React.js', 'Tailwind CSS', 'Semantic HTML5', 'Responsive Design', 'Lucide Icons'],
    highlights: [
      'SEO-friendly semantic structure (<header>, <nav>, <main>, <section>, <article>, <footer>)',
      'Interactive tabbed resume with window.print() export capability',
      'Category-filterable project cards with detailed modal previews'
    ],
    githubUrl: 'https://github.com/',
    icon: Sparkles
  }
];

const SKILL_GROUPS = [
  {
    category: 'Programming',
    icon: Code2,
    skills: [
      { name: 'C++ (Foundations & OOP basics)', level: 85 },
      { name: 'C Programming Fundamentals', level: 78 },
      { name: 'HTML5 / CSS3 / JavaScript', level: 80 },
      { name: 'React.js & Tailwind CSS', level: 72 }
    ]
  },
  {
    category: 'Core Computer Science',
    icon: Cpu,
    skills: [
      { name: 'Problem Solving & Logic Building', level: 84 },
      { name: 'LeetCode Easy Algorithms', level: 76 },
      { name: 'Digital Logic Design (DLD)', level: 80 },
      { name: 'Structs, Arrays & Recursion', level: 82 }
    ]
  },
  {
    category: 'Cloud & Developer Tools',
    icon: Cloud,
    skills: [
      { name: 'AWS Cloud Practitioner Prep (CLF-C02)', level: 68 },
      { name: 'Git & GitHub Version Control', level: 78 },
      { name: 'AI Workflows & Custom GPTs', level: 85 }
    ]
  }
];

const CERTIFICATIONS = [
  {
    title: 'NASA Applied Remote Sensing Training (ARSET) Certificate',
    issuer: 'NASA ARSET Program',
    badge: 'Certified',
    desc: 'Completed applied training focused on remote sensing data fundamentals, Earth observation analysis, and structured technical learning.'
  },
  {
    title: 'AWS Skill Builder — Cloud Practitioner (CLF-C02)',
    issuer: 'Amazon Web Services (AWS)',
    badge: 'Digital Training',
    desc: 'Foundational cloud computing training covering core AWS services, cloud architecture principles, security, pricing, and billing fundamentals.'
  },
  {
    title: 'Outskill Live Workshops: Claude 101 & Generative AI Mastermind',
    issuer: 'Outskill',
    badge: 'Live Workshop',
    desc: 'Hands-on exploration of modern AI workflows, prompt engineering patterns, custom GPTs, and productivity automation.'
  }
];

const CAMPUS_ACTIVITIES = [
  {
    title: 'Team Autodrag Applicant — Centre for Drone Technology',
    org: 'KIET Deemed to be University',
    icon: Plane,
    points: [
      'Exploring CAD Modelling fundamentals for UAV/drone structures',
      'Interest in IoT, embedded Robotics, and Avionics integration',
      'Engaging with collaborative engineering problem-solving and prototyping'
    ]
  },
  {
    title: 'Daily LeetCode C++ Practice',
    org: 'Self-Directed Learning',
    icon: Wrench,
    points: [
      'Consistently solving algorithmic problems in C++ to build strong intuition',
      'Focusing on array manipulation, string parsing, recursion, and mathematical logic',
      'Preparing systematically for upcoming Data Structures in C coursework'
    ]
  }
];

// ==========================================
// MAIN COMPONENT: App
// ==========================================

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeResumeTab, setActiveResumeTab] = useState('education');
  const [activeProjectFilter, setActiveProjectFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  // Scroll listener for back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  // Filtered projects memo
  const filteredProjects = useMemo(() => {
    if (activeProjectFilter === 'All') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === activeProjectFilter);
  }, [activeProjectFilter]);

  // Navigation items
  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Resume', href: '#resume' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' }
  ];

  // Trigger toast notification
  const triggerToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  };

  // Validate and submit contact form
  const handleFormSubmit = (e) => {
    e.preventDefault();
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'Please enter your full name.';
    }
    if (!formData.email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      errors.subject = 'Please add a subject line.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = 'Please write a message (at least 10 characters).';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setIsSubmitting(true);

    // Simulate email notification delivery
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
      triggerToast(
        'Message sent! Email notification simulated for Lakshya Kant Chaturvedi.',
        'success'
      );
    }, 900);
  };

  const handlePrintResume = () => {
    try {
      window.print();
    } catch (err) {
      triggerToast('Print dialog could not be opened in this environment.', 'error');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Theme helper classes
  const bgPage = darkMode
    ? 'bg-slate-950 text-slate-100'
    : 'bg-slate-50 text-slate-900';
  const cardSurface = darkMode
    ? 'bg-slate-900/70 border-slate-800/80 backdrop-blur-md'
    : 'bg-white/80 border-slate-200 backdrop-blur-md shadow-sm';
  const mutedText = darkMode ? 'text-slate-400' : 'text-slate-600';
  const navBg = darkMode
    ? 'bg-slate-950/80 border-slate-800/70'
    : 'bg-white/80 border-slate-200/80';

  return (
    <div className={`min-h-screen scroll-smooth transition-colors duration-300 ${bgPage}`}>
      {/* Print-specific inline styling */}
      <style>{`
        @media print {
          header, nav, .no-print, footer {
            display: none !important;
          }
          body {
            background: #ffffff !important;
            color: #000000 !important;
          }
          #resume {
            display: block !important;
            padding: 0 !important;
          }
        }
      `}</style>

      {/* Subtle Ambient Background Gradient */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden no-print" aria-hidden="true">
        <div
          className={`absolute -top-40 -right-40 h-96 w-96 rounded-full blur-3xl opacity-20 ${
            darkMode ? 'bg-cyan-500' : 'bg-cyan-400'
          }`}
        />
        <div
          className={`absolute top-1/3 -left-40 h-96 w-96 rounded-full blur-3xl opacity-15 ${
            darkMode ? 'bg-indigo-500' : 'bg-indigo-300'
          }`}
        />
      </div>

      {/* ==========================================
          TOAST NOTIFICATION
          ========================================== */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-slate-900 px-5 py-3.5 text-sm font-medium text-emerald-300 shadow-2xl backdrop-blur-lg transition-all"
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 text-rose-400" />
          )}
          <span>{toast.message}</span>
          <button
            onClick={() => setToast(null)}
            aria-label="Close notification"
            className="ml-2 text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* ==========================================
          STICKY HEADER & NAVIGATION BAR
          ========================================== */}
      <header className={`sticky top-0 z-40 border-b backdrop-blur-lg transition-colors no-print ${navBg}`}>
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        >
          {/* Brand Logo */}
          <a
            href="#home"
            className="flex items-center gap-2.5 text-lg font-bold tracking-tight"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 text-sm font-extrabold text-white shadow-md shadow-cyan-500/20">
              LK
            </span>
            <span className="hidden sm:inline">
              Lakshya<span className="text-cyan-400">.dev</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  darkMode
                    ? 'text-slate-300 hover:bg-slate-800/80 hover:text-cyan-400'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-cyan-600'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Controls: Theme Toggle & Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              className={`rounded-lg border p-2.5 transition-colors ${
                darkMode
                  ? 'border-slate-800 bg-slate-900 text-amber-400 hover:bg-slate-800'
                  : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className={`rounded-lg border p-2.5 md:hidden ${
                darkMode
                  ? 'border-slate-800 bg-slate-900 text-slate-200'
                  : 'border-slate-200 bg-slate-100 text-slate-800'
              }`}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            className={`border-t px-4 py-4 md:hidden ${
              darkMode ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-white'
            }`}
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-lg px-4 py-2.5 text-sm font-medium ${
                    darkMode
                      ? 'text-slate-200 hover:bg-slate-900 hover:text-cyan-400'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-cyan-600'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* ==========================================
          MAIN CONTENT
          ========================================== */}
      <main className="relative z-10">
        {/* ---------- HERO SECTION ---------- */}
        <section
          id="home"
          aria-labelledby="hero-heading"
          className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
        >
          <div className="max-w-3xl">
            <div
              className={`mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide uppercase ${
                darkMode
                  ? 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300'
                  : 'border-cyan-600/20 bg-cyan-50 text-cyan-700'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Open to Collaborations &amp; Internships
            </div>

            <h1
              id="hero-heading"
              className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
            >
              Lakshya Kant{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                Chaturvedi
              </span>
            </h1>

            <p className="mt-4 text-lg font-medium text-cyan-400 sm:text-xl">
              B.Tech IT Student | C++ Problem Solver | Cloud &amp; AI Enthusiast
            </p>

            <p className={`mt-6 text-base leading-relaxed sm:text-lg ${mutedText}`}>
              Building strong engineering fundamentals across algorithms, core computer systems,
              cloud computing, and modern web development. Focused on writing clean, logical code
              and continuously expanding my technical toolkit.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                Explore Projects
                <ChevronRight className="h-4 w-4" />
              </a>
              <a
                href="#resume"
                className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition ${
                  darkMode
                    ? 'border-slate-700 bg-slate-900/80 text-slate-100 hover:border-cyan-500/60 hover:text-cyan-300'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-cyan-500 hover:text-cyan-700'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                Interactive Resume
              </a>
              <a
                href="#contact"
                className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition ${
                  darkMode
                    ? 'border-slate-800 text-slate-300 hover:bg-slate-900 hover:text-white'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Mail className="h-4 w-4" />
                Get in Touch
              </a>
            </div>
          </div>
        </section>

        {/* ---------- ABOUT SECTION ---------- */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="mb-10">
            <h2 id="about-heading" className="text-3xl font-bold tracking-tight">
              About Me
            </h2>
            <div className="mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500" />
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Bio Card */}
            <article className={`rounded-2xl border p-6 sm:p-8 lg:col-span-7 ${cardSurface}`}>
              <p className={`text-base leading-relaxed ${mutedText}`}>
                I am pursuing a <strong className={darkMode ? 'text-white' : 'text-slate-900'}>B.Tech in Information Technology</strong> at{' '}
                <strong className={darkMode ? 'text-white' : 'text-slate-900'}>KIET Deemed to be University</strong>,
                Muradnagar (Ghaziabad, Uttar Pradesh). My current academic journey centers around
                <strong className={darkMode ? 'text-white' : 'text-slate-900'}> Digital Logic Design (DLD)</strong> and
                foundational <strong className={darkMode ? 'text-white' : 'text-slate-900'}>C++ programming</strong>,
                with upcoming coursework in <strong className={darkMode ? 'text-white' : 'text-slate-900'}>Computer Organization &amp; Architecture (COA)</strong> and
                <strong className={darkMode ? 'text-white' : 'text-slate-900'}> Data Structures in C</strong>.
              </p>
              <p className={`mt-4 text-base leading-relaxed ${mutedText}`}>
                Beyond classroom theory, I actively practice problem solving on LeetCode, explore
                AWS Cloud Practitioner fundamentals, and experiment with generative AI workflows.
                I am also deeply curious about drone technology and robotics through my application
                to the Centre for Drone Technology (Team Autodrag), bridging software logic with
                real-world hardware systems.
              </p>
            </article>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
              {QUICK_STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className={`flex flex-col justify-between rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:border-cyan-500/40 ${cardSurface}`}
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold">{stat.label}</h3>
                      <p className={`mt-0.5 text-xs ${mutedText}`}>{stat.sublabel}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- INTERACTIVE RESUME SECTION ---------- */}
        <section
          id="resume"
          aria-labelledby="resume-heading"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="resume-heading" className="text-3xl font-bold tracking-tight">
                Interactive Resume
              </h2>
              <div className="mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500" />
            </div>

            <button
              onClick={handlePrintResume}
              className={`no-print inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                darkMode
                  ? 'border-slate-700 bg-slate-900 text-slate-200 hover:border-cyan-500/50 hover:text-cyan-300'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-cyan-500 hover:text-cyan-700'
              }`}
            >
              <Printer className="h-4 w-4" />
              Print / Save Resume
            </button>
          </div>

          {/* Tabs Navigation */}
          <div
            role="tablist"
            aria-label="Resume sections"
            className="no-print mb-6 flex flex-wrap gap-2"
          >
            {[
              { id: 'education', label: 'Education', icon: GraduationCap },
              { id: 'skills', label: 'Technical Skills', icon: Code2 },
              { id: 'certifications', label: 'Certifications & Workshops', icon: Award },
              { id: 'campus', label: 'Campus & Activities', icon: Plane }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeResumeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveResumeTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-cyan-500/20'
                      : darkMode
                        ? 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:text-cyan-400'
                        : 'border border-slate-200 bg-white text-slate-600 hover:text-cyan-600'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Panel Content */}
          <div className={`rounded-2xl border p-6 sm:p-8 ${cardSurface}`}>
            {/* Tab 1: Education */}
            {activeResumeTab === 'education' && (
              <div role="tabpanel" className="space-y-6">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-xl font-bold">
                      Bachelor of Technology (B.Tech) in Information Technology
                    </h3>
                    <p className="mt-1 font-medium text-cyan-400">
                      KIET Deemed to be University — Muradnagar, Ghaziabad, UP
                    </p>
                  </div>
                  <span
                    className={`inline-flex w-fit rounded-full px-3.5 py-1 text-xs font-semibold ${
                      darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    Undergraduate Program
                  </span>
                </div>

                <div>
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
                    Relevant Coursework
                  </h4>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                      'Digital Logic Design (DLD)',
                      'C++ Programming',
                      'Engineering Physics',
                      'Design & Realization',
                      'Data Structures in C (Upcoming)',
                      'Computer Organization & Architecture (Upcoming)'
                    ].map((course) => (
                      <div
                        key={course}
                        className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                          darkMode
                            ? 'border-slate-800 bg-slate-950/50 text-slate-200'
                            : 'border-slate-200 bg-slate-50 text-slate-800'
                        }`}
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{course}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Technical Skills */}
            {activeResumeTab === 'skills' && (
              <div role="tabpanel" className="grid gap-6 md:grid-cols-3">
                {SKILL_GROUPS.map((group) => {
                  const Icon = group.icon;
                  return (
                    <div
                      key={group.category}
                      className={`rounded-xl border p-5 ${
                        darkMode ? 'border-slate-800 bg-slate-950/40' : 'border-slate-200 bg-slate-50/70'
                      }`}
                    >
                      <div className="mb-4 flex items-center gap-2.5">
                        <Icon className="h-5 w-5 text-cyan-400" />
                        <h3 className="font-bold">{group.category}</h3>
                      </div>
                      <div className="space-y-4">
                        {group.skills.map((skill) => (
                          <div key={skill.name}>
                            <div className="mb-1.5 flex justify-between text-xs font-medium">
                              <span>{skill.name}</span>
                              <span className="text-cyan-400">{skill.level}%</span>
                            </div>
                            <div
                              className={`h-2 w-full overflow-hidden rounded-full ${
                                darkMode ? 'bg-slate-800' : 'bg-slate-200'
                              }`}
                            >
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all duration-500"
                                style={{ width: `${skill.level}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Tab 3: Certifications & Workshops */}
            {activeResumeTab === 'certifications' && (
              <div role="tabpanel" className="grid gap-4 md:grid-cols-3">
                {CERTIFICATIONS.map((cert) => (
                  <article
                    key={cert.title}
                    className={`flex flex-col justify-between rounded-xl border p-5 ${
                      darkMode ? 'border-slate-800 bg-slate-950/40' : 'border-slate-200 bg-slate-50/70'
                    }`}
                  >
                    <div>
                      <span className="mb-3 inline-block rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-400">
                        {cert.badge}
                      </span>
                      <h3 className="text-base font-bold leading-snug">{cert.title}</h3>
                      <p className={`mt-1 text-xs font-medium ${mutedText}`}>{cert.issuer}</p>
                      <p className={`mt-3 text-sm leading-relaxed ${mutedText}`}>{cert.desc}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Tab 4: Campus & Activities */}
            {activeResumeTab === 'campus' && (
              <div role="tabpanel" className="grid gap-6 md:grid-cols-2">
                {CAMPUS_ACTIVITIES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <article
                      key={item.title}
                      className={`rounded-xl border p-6 ${
                        darkMode ? 'border-slate-800 bg-slate-950/40' : 'border-slate-200 bg-slate-50/70'
                      }`}
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-bold">{item.title}</h3>
                          <p className={`text-xs ${mutedText}`}>{item.org}</p>
                        </div>
                      </div>
                      <ul className={`mt-4 space-y-2 text-sm ${mutedText}`}>
                        {item.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* ---------- PROJECTS & PORTFOLIO SECTION ---------- */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 id="projects-heading" className="text-3xl font-bold tracking-tight">
                Projects &amp; Portfolio
              </h2>
              <div className="mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500" />
            </div>

            {/* Category Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <Filter className={`mr-1 h-4 w-4 ${mutedText}`} aria-hidden="true" />
              {['All', 'C++ & Algorithms', 'Systems & CLI', 'Web & Cloud'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveProjectFilter(cat)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                    activeProjectFilter === cat
                      ? 'bg-cyan-500 text-slate-950'
                      : darkMode
                        ? 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-cyan-500/40'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-cyan-500'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const Icon = project.icon;
              return (
                <article
                  key={project.id}
                  className={`group flex flex-col justify-between rounded-2xl border p-6 transition hover:-translate-y-1 hover:border-cyan-500/50 ${cardSurface}`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {project.language}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className={`mt-2 text-sm leading-relaxed ${mutedText}`}>
                      {project.shortDesc}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className={`rounded-md px-2.5 py-1 text-[11px] font-medium ${
                            darkMode
                              ? 'bg-slate-950/70 text-slate-300 border border-slate-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-800/40 pt-4">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
                    >
                      View Details
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className={`inline-flex items-center gap-1.5 text-xs font-medium transition ${
                        darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      <Github className="h-4 w-4" />
                      Source
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ---------- CONTACT SECTION ---------- */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="mb-10">
            <h2 id="contact-heading" className="text-3xl font-bold tracking-tight">
              Get in Touch
            </h2>
            <div className="mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500" />
            <p className={`mt-4 max-w-2xl text-sm sm:text-base ${mutedText}`}>
              Have a question, project idea, or collaboration opportunity? Send a message below and
              I will get back to you soon.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Direct Info Cards */}
            <div className="space-y-4 lg:col-span-5">
              <div className={`flex items-start gap-4 rounded-2xl border p-5 ${cardSurface}`}>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold">Location</h3>
                  <p className={`mt-1 text-sm ${mutedText}`}>
                    Muradnagar, Ghaziabad / Uttar Pradesh, India
                  </p>
                </div>
              </div>

              <div className={`flex items-start gap-4 rounded-2xl border p-5 ${cardSurface}`}>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold">Institution</h3>
                  <p className={`mt-1 text-sm ${mutedText}`}>
                    KIET Deemed to be University (B.Tech IT)
                  </p>
                </div>
              </div>

              <div className={`flex items-start gap-4 rounded-2xl border p-5 ${cardSurface}`}>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                  <ExternalLink className="h-5 w-5" />
                </div>
                <div className="w-full">
                  <h3 className="text-sm font-bold">Connect Online</h3>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <a
                      href="https://github.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                        darkMode
                          ? 'border-slate-700 bg-slate-950 text-slate-200 hover:border-cyan-500/60 hover:text-cyan-400'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-cyan-500'
                      }`}
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </a>
                    <a
                      href="https://linkedin.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                        darkMode
                          ? 'border-slate-700 bg-slate-950 text-slate-200 hover:border-cyan-500/60 hover:text-cyan-400'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-cyan-500'
                      }`}
                    >
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form
              onSubmit={handleFormSubmit}
              noValidate
              className={`space-y-5 rounded-2xl border p-6 sm:p-8 lg:col-span-7 ${cardSurface}`}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className={`w-full rounded-xl border px-4 py-2.5 text-sm outline-none transition focus:border-cyan-500 ${
                      darkMode
                        ? 'border-slate-800 bg-slate-950/70 text-white placeholder-slate-500'
                        : 'border-slate-300 bg-white text-slate-900 placeholder-slate-400'
                    }`}
                  />
                  {formErrors.name && (
                    <p className="mt-1 text-xs text-rose-400">{formErrors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className={`w-full rounded-xl border px-4 py-2.5 text-sm outline-none transition focus:border-cyan-500 ${
                      darkMode
                        ? 'border-slate-800 bg-slate-950/70 text-white placeholder-slate-500'
                        : 'border-slate-300 bg-white text-slate-900 placeholder-slate-400'
                    }`}
                  />
                  {formErrors.email && (
                    <p className="mt-1 text-xs text-rose-400">{formErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Project collaboration, internship, or inquiry"
                  className={`w-full rounded-xl border px-4 py-2.5 text-sm outline-none transition focus:border-cyan-500 ${
                    darkMode
                      ? 'border-slate-800 bg-slate-950/70 text-white placeholder-slate-500'
                      : 'border-slate-300 bg-white text-slate-900 placeholder-slate-400'
                  }`}
                />
                {formErrors.subject && (
                  <p className="mt-1 text-xs text-rose-400">{formErrors.subject}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your message here..."
                  className={`w-full resize-none rounded-xl border px-4 py-2.5 text-sm outline-none transition focus:border-cyan-500 ${
                    darkMode
                      ? 'border-slate-800 bg-slate-950/70 text-white placeholder-slate-500'
                      : 'border-slate-300 bg-white text-slate-900 placeholder-slate-400'
                  }`}
                />
                {formErrors.message && (
                  <p className="mt-1 text-xs text-rose-400">{formErrors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:opacity-95 disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                {isSubmitting ? 'Sending Notification...' : 'Send Message'}
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* ==========================================
          PROJECT DETAIL MODAL
          ========================================== */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className={`relative w-full max-w-2xl rounded-2xl border p-6 shadow-2xl sm:p-8 ${
              darkMode
                ? 'border-slate-700 bg-slate-900 text-slate-100'
                : 'border-slate-200 bg-white text-slate-900'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="inline-block rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-400">
              {selectedProject.category} • {selectedProject.language}
            </span>

            <h3 id="modal-title" className="mt-3 text-2xl font-bold">
              {selectedProject.title}
            </h3>

            <p className={`mt-4 text-sm leading-relaxed ${mutedText}`}>
              {selectedProject.fullDesc}
            </p>

            <div className="mt-6">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Key Highlights
              </h4>
              <ul className={`space-y-2 text-sm ${mutedText}`}>
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className={`rounded-lg px-3 py-1 text-xs font-medium ${
                      darkMode ? 'bg-slate-800 text-cyan-300' : 'bg-slate-100 text-cyan-700'
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-slate-800/40 pt-5">
              <button
                onClick={() => setSelectedProject(null)}
                className={`rounded-xl border px-4 py-2 text-sm font-medium ${
                  darkMode ? 'border-slate-700 text-slate-300 hover:bg-slate-800' : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                Close
              </button>
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:opacity-95"
              >
                <Github className="h-4 w-4" />
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          FOOTER
          ========================================== */}
      <footer
        className={`relative z-10 border-t py-8 no-print ${
          darkMode ? 'border-slate-800/80 bg-slate-950' : 'border-slate-200 bg-white'
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p className={`text-sm ${mutedText}`}>
            &copy; 2026 Lakshya Kant Chaturvedi. Built with React.js &amp; Tailwind CSS.
          </p>

          <div className="flex flex-wrap items-center gap-5 text-sm">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`transition-colors hover:text-cyan-400 ${mutedText}`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="no-print fixed bottom-6 left-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-cyan-500/40 bg-slate-900/90 text-cyan-400 shadow-lg backdrop-blur transition hover:-translate-y-1 hover:bg-cyan-500 hover:text-slate-950"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
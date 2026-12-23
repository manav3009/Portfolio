"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  CheckCircle2,
  X,
  ArrowUp,
  Award,
  ShieldCheck,
  Wrench,
  Code2,
  Layers,
  Network,
  Copy,
  Check,
  GraduationCap,
  Briefcase,
  Users,
  Trophy,
  Building2,
  Star,
  Pause,
  Play,
  LayoutGrid,
  Activity,
  PhoneCall,
  Radar,
  Globe,
} from 'lucide-react';
import { Github, Linkedin } from '@/components/SocialIcons';
import Navigation from '@/components/Navigation';

const CONTACT = {
  email: 'manavmundada381@gmail.com',
  phoneDisplay: '+91 8830335175',
  phoneHref: 'tel:+918830335175',
  phoneRaw: '8830335175',
  location: 'Nashik, Maharashtra, India',
  github: 'https://github.com/manav3009',
  linkedin: 'https://www.linkedin.com/in/manav-mundada-4381b028a/',
  portfolio: 'https://manav-mundada-portfolio.vercel.app',
  resumePath: '/Manav_Mundada_Resume.pdf',
};

interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  period?: string;
  metric: string;
  summary: string;
  highlights: string[];
  tech: string[];
  github: string;
  live: string;
  iconKey: 'activity' | 'phone' | 'radar' | 'globe';
}

const PROJECTS: Project[] = [
  {
    id: 'attacktrace',
    title: 'AttackTrace',
    subtitle: 'Real-Time Cyber Attack Reconstruction & SOC Platform',
    category: 'SOC & SIEM',
    period: 'Oct 2026 – Nov 2026',
    metric: '90.3 events/sec · 11.08 ms latency',
    summary:
      'Real-time log investigation platform collecting Windows Event/Sysmon and Linux authentication logs, correlating alerts into incidents, and building interactive attack timelines.',
    highlights: [
      'Implemented 30 detection rules (13 built-in and 17 Sigma YAML) mapped to MITRE ATT&CK techniques.',
      'Achieved 90.3 events/sec ingestion with 11.08 ms average processing latency and 9/9 passing pytest tests.',
      'Integrated Cytoscape.js attack timeline visualization with PDF and JSON investigation report exports.',
    ],
    tech: ['Python', 'Flask', 'Flask-SocketIO', 'SQLAlchemy', 'Chart.js', 'Cytoscape.js'],
    github: 'https://github.com/manav3009/AttackTrace',
    live: 'https://attacktrace-soc.vercel.app',
    iconKey: 'activity',
  },
  {
    id: 'callshield',
    title: 'CallShield AI',
    subtitle: 'Real-Time Scam Voice Detector',
    category: 'ML & Voice Security',
    metric: '95.92% accuracy · 0.9983 ROC-AUC',
    summary:
      'Scam call detection platform combining transcript analysis, TF-IDF features, calibrated Logistic Regression, and rule-based risk scoring to flag fraudulent calls quickly.',
    highlights: [
      'Evaluated on 111 labelled transcripts (62 training, 49 evaluation) with 95.45% precision, recall, and F1-score.',
      'Achieved 95.92% accuracy, 0.9983 ROC-AUC, and 8.54 ms average inference latency.',
      'Combines ML classification with heuristic risk indicators for OTP, remote-access, and financial scam patterns.',
    ],
    tech: ['Python', 'Flask', 'Scikit-learn', 'TF-IDF', 'Logistic Regression'],
    github: 'https://github.com/manav3009/scam-audio-detection',
    live: 'https://callshield-ai-eight.vercel.app',
    iconKey: 'phone',
  },
  {
    id: 'portscanner',
    title: 'PortScanner Pro',
    subtitle: 'Network Reconnaissance & Service Fingerprinting',
    category: 'Network Security',
    metric: '472 ports/sec · 2.17s scan',
    summary:
      'Multithreaded TCP port scanner featuring protocol-aware banner grabbing, version fingerprinting, TLS certificate inspection, risk scoring, and JSON/HTML reports.',
    highlights: [
      'Scanned 1,024 TCP ports in 2.17 seconds (472 ports/sec) using 150 concurrent threads.',
      'Inspects TLS certificates and highlights exposed high-risk services with automated risk scoring.',
      'Verified with 3/3 passing pytest tests and clean JSON/HTML report export.',
    ],
    tech: ['Python', 'Socket Programming', 'ThreadPoolExecutor', 'TCP/IP'],
    github: 'https://github.com/manav3009/PortScanner',
    live: 'https://portscanner-pro-ten.vercel.app',
    iconKey: 'radar',
  },
  {
    id: 'phishguard',
    title: 'PhishGuard XDR',
    subtitle: 'Interactive Phishing & Threat Intelligence Dashboard',
    category: 'Web & Threat Intel',
    metric: 'React 19 · Three.js · MITRE',
    summary:
      'Interactive threat analysis dashboard featuring a 3D threat globe, phishing URL risk inspection interface, and visual MITRE ATT&CK technique mapping.',
    highlights: [
      'Built responsive single-page SOC dashboard interface using React 19, Vite, and Tailwind CSS.',
      'Includes an interactive Three.js 3D threat globe and URL scoring workflow.',
      'Provides structured MITRE ATT&CK matrix browsing and threat report views.',
    ],
    tech: ['React 19', 'Vite', 'Tailwind CSS', 'Three.js', 'Framer Motion'],
    github: 'https://github.com/manav3009/phishguard-xdr',
    live: 'https://phishguard-xdr.vercel.app',
    iconKey: 'globe',
  },
];

const SKILL_GROUPS = [
  {
    title: 'Cybersecurity',
    iconKey: 'shield' as const,
    items: ['SOC Operations', 'SIEM', 'OWASP Top 10', 'Vulnerability Assessment', 'MITRE ATT&CK'],
  },
  {
    title: 'Security Tools',
    iconKey: 'wrench' as const,
    items: ['Splunk Enterprise', 'Splunk Universal Forwarder', 'Nmap', 'Wireshark', 'Burp Suite', 'Nessus', 'Kali Linux'],
  },
  {
    title: 'Programming & Database',
    iconKey: 'code' as const,
    items: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'MySQL'],
  },
  {
    title: 'Frameworks & Tools',
    iconKey: 'layers' as const,
    items: ['Flask', 'Flask-SocketIO', 'SQLAlchemy', 'Chart.js', 'Cytoscape.js', 'Git', 'GitHub'],
  },
  {
    title: 'Networking',
    iconKey: 'network' as const,
    items: ['OSI Model', 'TCP/IP', 'TCP/UDP', 'DNS', 'HTTP/HTTPS'],
  },
];

const CERTIFICATIONS = [
  {
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    focus: 'Cybersecurity Fundamentals',
    badge: 'Cisco',
  },
  {
    title: 'Network Basics',
    issuer: 'Cisco Networking Academy',
    focus: 'Networking Fundamentals',
    badge: 'Cisco',
  },
  {
    title: 'AWS Academy Cloud Foundations',
    issuer: 'AWS Academy',
    focus: 'Cloud Architecture Basics',
    badge: 'AWS',
  },
  {
    title: 'Penetration Testing and Attacks',
    issuer: 'Udemy · Mar 2026',
    focus: 'Scanning & Packet Analysis',
    badge: 'OffSec',
  },
  {
    title: 'SQL Injection Attacks',
    issuer: 'EC-Council',
    focus: 'SQLi Vulnerabilities & Prevention',
    badge: 'AppSec',
  },
  {
    title: 'Digital Forensics & Ethical Hacking',
    issuer: 'IP Technology',
    focus: 'Endpoint Security & Analysis',
    badge: 'Forensics',
  },
];

const LEADERSHIP = [
  {
    role: 'Secretary',
    org: 'Training and Placement Students Committee, KKWIEER',
    period: 'Jan 2026 – Present',
    detail: 'Supporting student coordination for placement drives, pre-placement talks, and recruiter outreach.',
  },
  {
    role: 'T&P Cell Ambassador',
    org: 'IT Department, KKWIEER',
    period: 'Jan 2026 – Present',
    detail: 'Representing the Information Technology department in training, placement, and corporate coordination.',
  },
  {
    role: 'Former Community Manager',
    org: 'CyberX.Nashik Community',
    period: 'Mar 2025 – Jan 2026',
    detail: 'Coordinated cybersecurity discussions and awareness events. Awarded Member of the Month (Aug 2025) by Yi KKWIEER.',
  },
];

const HIGHLIGHTS = [
  {
    title: 'CTF Competitor',
    subtitle: 'VishwaCTF 2025 & ByPass CTF 2025',
    detail: 'Solved capture-the-flag challenges covering cryptography, reverse engineering, and packet analysis.',
    iconKey: 'trophy' as const,
  },
  {
    title: 'Industrial Visit',
    subtitle: 'BAAP Company · Oct 2025',
    detail: 'Observed enterprise software delivery pipelines, SDLC practices, and corporate IT operations.',
    iconKey: 'building' as const,
  },
  {
    title: 'Volunteering & Sports',
    subtitle: 'CII MSME Summit & District Badminton',
    detail: 'Volunteered at CII MSME Summit 2025 and World Education Fair. Represented college in District-Level Badminton.',
    iconKey: 'star' as const,
  },
];

function ProjectIcon({ type }: { type: Project['iconKey'] }) {
  switch (type) {
    case 'activity':
      return <Activity className="w-5 h-5 text-sky-400" />;
    case 'phone':
      return <PhoneCall className="w-5 h-5 text-emerald-400" />;
    case 'radar':
      return <Radar className="w-5 h-5 text-indigo-400" />;
    case 'globe':
      return <Globe className="w-5 h-5 text-cyan-400" />;
  }
}

function SkillIcon({ type }: { type: (typeof SKILL_GROUPS)[number]['iconKey'] }) {
  switch (type) {
    case 'shield':
      return <ShieldCheck className="w-4 h-4 text-sky-400" />;
    case 'wrench':
      return <Wrench className="w-4 h-4 text-indigo-400" />;
    case 'code':
      return <Code2 className="w-4 h-4 text-emerald-400" />;
    case 'layers':
      return <Layers className="w-4 h-4 text-cyan-400" />;
    case 'network':
      return <Network className="w-4 h-4 text-amber-400" />;
  }
}

function HighlightIcon({ type }: { type: (typeof HIGHLIGHTS)[number]['iconKey'] }) {
  switch (type) {
    case 'trophy':
      return <Trophy className="w-5 h-5 text-amber-400" />;
    case 'building':
      return <Building2 className="w-5 h-5 text-sky-400" />;
    case 'star':
      return <Star className="w-5 h-5 text-indigo-400" />;
  }
}

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<'idle' | 'success' | 'error'>('idle');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [certsPaused, setCertsPaused] = useState(false);
  const [showAllCertsGrid, setShowAllCertsGrid] = useState(false);

  const copyToClipboard = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      formState.subject.trim() || 'Inquiry from Portfolio Website'
    );
    const bodyLines = [
      formState.name.trim() ? `Hi Manav,\n\nMy name is ${formState.name.trim()}.` : 'Hi Manav,',
      formState.email.trim() ? `Reply-to: ${formState.email.trim()}` : '',
      formState.message.trim(),
    ].filter(Boolean);
    const body = encodeURIComponent(bodyLines.join('\n\n'));
    return `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage('idle');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '2eb78518-92cf-4880-b251-a99e2c2df34f',
          name: formState.name,
          email: formState.email,
          subject: formState.subject || `New Portfolio Message from ${formState.name}`,
          message: formState.message,
          from_name: 'Manav Mundada Portfolio',
        }),
      });
      const data = await response.json();
      if (data.success) {
        setStatusMessage('success');
        setFormState({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatusMessage('error');
      }
    } catch {
      setStatusMessage('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen text-slate-100">
      <Navigation />

      <main>
        {/* Hero Section */}
        <section id="home" className="hero-grid border-b border-slate-800/70">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-7 space-y-6 order-2 lg:order-1"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-sky-500/10 px-3.5 py-1.5 text-xs font-medium text-sky-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Cybersecurity · SOC Operations · Application Security
                </div>

                <div className="space-y-3">
                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-white leading-[1.12]">
                    Manav M. Mundada
                  </h1>
                  <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                    Final-year B.Tech Information Technology student at KKWIEER, Nashik.
                    I build practical security monitoring tools, network scanners, and
                    ML-based fraud detection systems focused on SOC Operations and
                    Application Security.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={CONTACT.resumePath}
                    download="Manav_Mundada_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors shadow-lg shadow-sky-500/20"
                  >
                    <Download className="w-4 h-4" />
                    Download Resume
                  </a>
                  <a
                    href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Opportunity / Connection')}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-medium text-white hover:border-slate-500 hover:bg-slate-800 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-sky-400" />
                    Email Me
                  </a>
                  <a
                    href={CONTACT.phoneHref}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/50 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-500 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-emerald-400" />
                    {CONTACT.phoneDisplay}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-slate-400">
                  <a
                    href={CONTACT.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    github.com/manav3009
                  </a>
                  <a
                    href={CONTACT.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-sky-400" />
                    LinkedIn
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-slate-500" />
                    {CONTACT.location}
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="lg:col-span-5 flex flex-col items-center lg:items-end order-1 lg:order-2"
              >
                <div className="relative">
                  <div className="w-60 h-60 sm:w-72 sm:h-72 rounded-full p-1.5 bg-gradient-to-br from-sky-400/60 via-indigo-500/40 to-slate-700/50 shadow-2xl shadow-sky-950/50">
                    <img
                      src="/manav_avatar.jpg"
                      alt="Manav M. Mundada"
                      className="w-full h-full rounded-full object-cover object-center bg-slate-900 ring-4 ring-[#090d16]"
                    />
                  </div>
                  <div className="mt-4 lg:mt-0 lg:absolute lg:-bottom-3 lg:left-1/2 lg:-translate-x-1/2 whitespace-nowrap mx-auto w-fit rounded-full border border-slate-700/80 bg-[#0f172a]/95 px-4 py-1.5 text-xs font-medium text-slate-200 shadow-lg backdrop-blur-md">
                    B.Tech IT · KKWIEER · <span className="text-emerald-400 font-semibold">CGPA 8.16</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Key Metrics Strip */}
            <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'B.Tech IT CGPA', value: '8.16 / 10', sub: 'Up to 7th Sem · KKWIEER' },
                { label: 'Live Security Projects', value: '4 Deployed', sub: 'SOC, ML, Recon & XDR' },
                { label: 'Detection Rules', value: '30 Rules', sub: '13 Built-in + 17 Sigma' },
                { label: 'Certifications', value: '6 Verified', sub: 'Cisco, AWS, EC-Council' },
              ].map((stat) => (
                <div key={stat.label} className="surface-card px-5 py-4">
                  <p className="text-xs font-medium text-slate-400">{stat.label}</p>
                  <p className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-6">
          {/* About */}
          <section id="about" className="py-16 md:py-20 border-b border-slate-800/70">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                  About
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Focused on practical, defensive cybersecurity.
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Final-year B.Tech Information Technology student with hands-on work in
                  security monitoring, Python development, network reconnaissance, and
                  machine learning-based fraud detection. Familiar with SIEM workflows,
                  OWASP Top 10, MITRE ATT&amp;CK, and TCP/IP networking.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    title: 'SOC & SIEM',
                    desc: 'Log collection, Splunk dashboards, Sigma rules, and attack timeline correlation.',
                    icon: <ShieldCheck className="w-5 h-5 text-sky-400" />,
                  },
                  {
                    title: 'Application Security',
                    desc: 'OWASP Top 10 awareness, SQLi defense, Burp Suite testing, and secure coding.',
                    icon: <Code2 className="w-5 h-5 text-indigo-400" />,
                  },
                  {
                    title: 'Network & Fraud Detection',
                    desc: 'TCP/IP scanning, TLS inspection, banner grabbing, and ML-driven scam detection.',
                    icon: <Network className="w-5 h-5 text-emerald-400" />,
                  },
                ].map((item) => (
                  <div key={item.title} className="surface-card p-5 space-y-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800/90 border border-slate-700/60">
                      {item.icon}
                    </div>
                    <h3 className="font-display text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Technical Skills */}
          <section id="skills" className="py-16 md:py-20 border-b border-slate-800/70">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
                Skills
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Technical Stack
              </h2>
              <p className="text-sm text-slate-400 mt-2">
                Security tools, programming languages, frameworks, and networking fundamentals.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SKILL_GROUPS.map((group) => (
                <div key={group.title} className="surface-card p-6 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800/90 border border-slate-700/70">
                      <SkillIcon type={group.iconKey} />
                    </span>
                    <h3 className="font-display text-sm font-semibold text-white">
                      {group.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-slate-700/70 bg-slate-900/75 px-2.5 py-1 text-xs font-medium text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section id="projects" className="py-16 md:py-20 border-b border-slate-800/70">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
                  Projects
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Featured Security Projects
                </h2>
                <p className="text-sm text-slate-400 mt-2">
                  Live deployed applications with source code on GitHub.
                </p>
              </div>
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 hover:text-sky-300 transition-colors"
              >
                All repositories on GitHub
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="surface-card p-6 sm:p-7 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-800/90 border border-slate-700/70">
                          <ProjectIcon type={project.iconKey} />
                        </span>
                        <div>
                          <h3 className="font-display text-lg font-bold text-white group-hover:text-sky-400 transition-colors">
                            {project.title}
                          </h3>
                          <p className="text-xs text-slate-400">{project.subtitle}</p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full border border-slate-700/70 bg-slate-900/80 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                        {project.category}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-md bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 font-medium text-emerald-300">
                        {project.metric}
                      </span>
                      {project.period && (
                        <span className="text-slate-500">{project.period}</span>
                      )}
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded bg-slate-800/80 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-sm font-medium">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-sky-400 hover:text-sky-300 transition-colors cursor-pointer"
                    >
                      View Details
                    </button>
                    <div className="flex items-center gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:border-slate-500 hover:text-white transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        GitHub
                      </a>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500/15 border border-sky-500/30 px-3 py-1.5 text-xs text-sky-300 hover:bg-sky-500/25 hover:text-white transition-colors"
                      >
                        Live App
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Scrolling Certificates Section */}
        <section id="certifications" className="py-16 md:py-20 border-b border-slate-800/70">
          <div className="mx-auto max-w-6xl px-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
                Credentials
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Certifications
              </h2>
              <p className="text-sm text-slate-400 mt-2">
                Hover over any card to pause scrolling, or switch to grid view to inspect all.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {!showAllCertsGrid && (
                <button
                  onClick={() => setCertsPaused((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 hover:text-white transition-colors cursor-pointer"
                >
                  {certsPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  {certsPaused ? 'Resume Scroll' : 'Pause'}
                </button>
              )}
              <button
                onClick={() => setShowAllCertsGrid((g) => !g)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 hover:text-white transition-colors cursor-pointer"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                {showAllCertsGrid ? 'Scrolling View' : 'View All Grid'}
              </button>
            </div>
          </div>

          {showAllCertsGrid ? (
            <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="surface-card p-5 flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-500/25 text-sky-400">
                    <Award className="w-5 h-5" />
                  </span>
                  <div className="space-y-1">
                    <span className="inline-block rounded bg-slate-800 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-sky-300">
                      {cert.badge}
                    </span>
                    <h3 className="font-display text-sm font-semibold text-white leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-slate-400">{cert.issuer}</p>
                    <p className="text-xs text-slate-500">{cert.focus}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="cert-marquee-wrapper cert-marquee-mask overflow-hidden py-2">
              <div className={`cert-marquee-track ${certsPaused ? 'paused' : ''}`}>
                {[...CERTIFICATIONS, ...CERTIFICATIONS].map((cert, index) => (
                  <div
                    key={`${cert.title}-${index}`}
                    className="surface-card w-[300px] sm:w-[330px] shrink-0 p-5 flex items-start gap-4"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/15 to-indigo-500/15 border border-sky-500/25 text-sky-400">
                      <Award className="w-5 h-5" />
                    </span>
                    <div className="space-y-1 min-w-0">
                      <span className="inline-block rounded bg-slate-800/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-sky-300">
                        {cert.badge}
                      </span>
                      <h3 className="font-display text-sm font-semibold text-white leading-snug">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-slate-300">{cert.issuer}</p>
                      <p className="text-xs text-slate-500">{cert.focus}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <div className="mx-auto max-w-6xl px-6">
          {/* Experience & Leadership */}
          <section id="experience" className="py-16 md:py-20 border-b border-slate-800/70 space-y-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
                Experience
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-6">
                Technical Practical Experience
              </h2>
              <div className="surface-card p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start gap-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-500/25 text-sky-400">
                  <Briefcase className="w-5 h-5" />
                </span>
                <div className="flex-1 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="font-display text-lg font-semibold text-white">
                      Splunk Enterprise &amp; Universal Forwarder
                    </h3>
                    <span className="w-fit rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-0.5 text-xs font-medium text-sky-300">
                      SOC Level 1 Practical
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Configured Windows Event Viewer log forwarding using Splunk Universal
                    Forwarder and built centralized Splunk dashboards for security event
                    monitoring and visualization.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-6">
                Leadership &amp; Positions of Responsibility
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {LEADERSHIP.map((item) => (
                  <div key={item.role} className="surface-card p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800/90 border border-slate-700/60 text-indigo-400">
                        <Users className="w-4 h-4" />
                      </span>
                      <span className="text-[11px] font-medium text-slate-400">
                        {item.period}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-display text-base font-semibold text-white">
                        {item.role}
                      </h4>
                      <p className="text-xs text-sky-400 mt-0.5">{item.org}</p>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-6">
                Activities &amp; Achievements
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {HIGHLIGHTS.map((item) => (
                  <div key={item.title} className="surface-card p-5 space-y-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800/90 border border-slate-700/60">
                      <HighlightIcon type={item.iconKey} />
                    </span>
                    <h4 className="font-display text-base font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="text-xs font-medium text-sky-400">{item.subtitle}</p>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Education */}
          <section id="education" className="py-16 md:py-20 border-b border-slate-800/70">
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
              Academics
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-8">
              Education
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="surface-card p-6 md:col-span-2 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-500/25 text-sky-400">
                      <GraduationCap className="w-5 h-5" />
                    </span>
                    <span className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-xs font-medium text-slate-300">
                      2023 – 2027
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white pt-1">
                    B.Tech in Information Technology
                  </h3>
                  <p className="text-sm text-slate-300">
                    K. K. Wagh Institute of Engineering Education and Research, Nashik
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-sm">
                  <span className="text-slate-400">CGPA (up to 7th Sem)</span>
                  <span className="font-semibold text-emerald-400">8.16 / 10</span>
                </div>
              </div>

              <div className="surface-card p-6 flex flex-col justify-between gap-5">
                <div className="space-y-1">
                  <p className="text-xs text-slate-400">2021 – 2023</p>
                  <h3 className="font-display text-base font-semibold text-white">
                    12th HSC
                  </h3>
                  <p className="text-xs text-slate-400">Pratap College, Amalner</p>
                  <p className="text-sm font-semibold text-sky-400 pt-1">82.67%</p>
                </div>
                <div className="pt-4 border-t border-slate-800 space-y-1">
                  <p className="text-xs text-slate-400">Completed 2021</p>
                  <h3 className="font-display text-base font-semibold text-white">
                    10th SSC
                  </h3>
                  <p className="text-sm font-semibold text-indigo-400 pt-1">88.40%</p>
                </div>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section id="contact" className="py-16 md:py-24">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
                Contact
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Let&apos;s Connect
              </h2>
              <p className="text-sm text-slate-400 mt-2">
                Available for cybersecurity internships, SOC analyst roles, and technical
                collaborations.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="surface-card p-5 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Inquiry from Portfolio')}`}
                    className="flex items-center gap-3.5 min-w-0 group"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-500/25 text-sky-400">
                      <Mail className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Email</p>
                      <p className="text-sm font-medium text-white truncate group-hover:text-sky-400 transition-colors">
                        {CONTACT.email}
                      </p>
                    </div>
                  </a>
                  <button
                    onClick={() => copyToClipboard(CONTACT.email, 'email')}
                    className="shrink-0 rounded-lg border border-slate-700 p-2 text-slate-400 hover:border-slate-500 hover:text-white transition-colors cursor-pointer"
                    title="Copy email"
                    aria-label="Copy email address"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="surface-card p-5 flex items-center justify-between gap-3">
                  <a
                    href={CONTACT.phoneHref}
                    className="flex items-center gap-3.5 min-w-0 group"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400">
                      <Phone className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Phone</p>
                      <p className="text-sm font-medium text-white group-hover:text-emerald-400 transition-colors">
                        {CONTACT.phoneDisplay}
                      </p>
                    </div>
                  </a>
                  <button
                    onClick={() => copyToClipboard(CONTACT.phoneRaw, 'phone')}
                    className="shrink-0 rounded-lg border border-slate-700 p-2 text-slate-400 hover:border-slate-500 hover:text-white transition-colors cursor-pointer"
                    title="Copy phone number"
                    aria-label="Copy phone number"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="surface-card p-5 flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-indigo-400">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="text-sm font-medium text-white">{CONTACT.location}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={CONTACT.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card px-4 py-3 flex items-center justify-center gap-2 text-sm font-medium text-slate-200 hover:text-white"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                  <a
                    href={CONTACT.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card px-4 py-3 flex items-center justify-center gap-2 text-sm font-medium text-slate-200 hover:text-white"
                  >
                    <Linkedin className="w-4 h-4 text-sky-400" />
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="surface-card p-6 sm:p-8">
                  {statusMessage === 'success' ? (
                    <div className="py-10 text-center space-y-3">
                      <CheckCircle2 className="w-11 h-11 text-emerald-400 mx-auto" />
                      <h3 className="font-display text-xl font-semibold text-white">
                        Message sent successfully
                      </h3>
                      <p className="text-sm text-slate-300 max-w-sm mx-auto">
                        Your message has been delivered to{' '}
                        <span className="text-white font-medium">{CONTACT.email}</span>.
                        I&apos;ll reply soon.
                      </p>
                      <button
                        onClick={() => setStatusMessage('idle')}
                        className="text-sm font-medium text-sky-400 hover:text-sky-300 cursor-pointer pt-2"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-xs font-medium text-slate-300 mb-1.5"
                          >
                            Your Name
                          </label>
                          <input
                            id="name"
                            type="text"
                            required
                            value={formState.name}
                            onChange={(e) =>
                              setFormState({ ...formState, name: e.target.value })
                            }
                            placeholder="Enter your name"
                            className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-500 transition-colors"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-xs font-medium text-slate-300 mb-1.5"
                          >
                            Your Email
                          </label>
                          <input
                            id="email"
                            type="email"
                            required
                            value={formState.email}
                            onChange={(e) =>
                              setFormState({ ...formState, email: e.target.value })
                            }
                            placeholder="you@company.com"
                            className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-500 transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="subject"
                          className="block text-xs font-medium text-slate-300 mb-1.5"
                        >
                          Subject
                        </label>
                        <input
                          id="subject"
                          type="text"
                          value={formState.subject}
                          onChange={(e) =>
                            setFormState({ ...formState, subject: e.target.value })
                          }
                          placeholder="Internship / Role / Collaboration"
                          className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-500 transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-xs font-medium text-slate-300 mb-1.5"
                        >
                          Message
                        </label>
                        <textarea
                          id="message"
                          rows={4}
                          required
                          value={formState.message}
                          onChange={(e) =>
                            setFormState({ ...formState, message: e.target.value })
                          }
                          placeholder="Write your message here..."
                          className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-500 transition-colors resize-none"
                        />
                      </div>

                      {statusMessage === 'error' && (
                        <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-300">
                          Could not send through the form right now. Please click{' '}
                          <a href={buildMailtoHref()} className="underline font-medium">
                            Open in Email App
                          </a>{' '}
                          to send directly to {CONTACT.email}.
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-60 transition-colors cursor-pointer"
                        >
                          <Send className="w-4 h-4" />
                          {isSubmitting ? 'Sending...' : 'Send Message'}
                        </button>
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-500 hover:text-white transition-colors"
                        >
                          <Mail className="w-4 h-4 text-sky-400" />
                          Open in Email App
                        </a>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#070a12]">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <div className="text-center md:text-left">
            <p className="font-display font-semibold text-white">Manav M. Mundada</p>
            <p className="text-xs text-slate-500 mt-0.5">
              © {new Date().getFullYear()} · Nashik, Maharashtra, India
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm">
            <a
              href={`mailto:${CONTACT.email}`}
              className="hover:text-white transition-colors"
            >
              {CONTACT.email}
            </a>
            <a
              href={CONTACT.phoneHref}
              className="hover:text-white transition-colors"
            >
              {CONTACT.phoneDisplay}
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="#home"
              className="inline-flex items-center gap-1 text-xs font-medium hover:text-white transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
              Top
            </a>
          </div>
        </div>
      </footer>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              className="w-full max-w-xl rounded-2xl border border-slate-700 bg-[#0f172a] p-6 sm:p-7 shadow-2xl space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-800 border border-slate-700">
                    <ProjectIcon type={selectedProject.iconKey} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {selectedProject.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-sky-400">
                      {selectedProject.subtitle}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-md bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 font-medium text-emerald-300">
                  {selectedProject.metric}
                </span>
                {selectedProject.period && (
                  <span className="text-slate-400">{selectedProject.period}</span>
                )}
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedProject.summary}
              </p>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Key Highlights
                </h4>
                <ul className="space-y-2 text-sm text-slate-200 list-disc list-inside">
                  {selectedProject.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200 hover:border-slate-500 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                  View Code
                </a>
                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors"
                >
                  Open Live App
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

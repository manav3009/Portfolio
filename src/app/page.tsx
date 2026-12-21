"use client";

import React, { useState } from 'react';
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
} from 'lucide-react';
import { Github, Linkedin } from '@/components/SocialIcons';
import Navigation from '@/components/Navigation';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  period?: string;
  summary: string;
  highlights: string[];
  tech: string[];
  github: string;
  live?: string;
}

const PROJECTS: Project[] = [
  {
    id: 'attacktrace',
    title: 'AttackTrace',
    subtitle: 'Real-Time Cyber Attack Reconstruction & SOC Platform',
    period: 'Oct 2026 – Nov 2026',
    summary:
      'A real-time log investigation platform that collects Windows Event/Sysmon and Linux authentication logs, correlates related alerts into incidents, and displays interactive attack timelines.',
    highlights: [
      'Built 30 detection rules (13 built-in and 17 Sigma YAML) mapped to MITRE ATT&CK techniques.',
      'Measured 90.3 events/sec ingestion with 11.08 ms average processing latency and 9/9 passing pytest tests.',
      'Added interactive timeline visualization with Cytoscape.js and PDF/JSON investigation report exports.',
    ],
    tech: ['Python', 'Flask', 'Flask-SocketIO', 'SQLAlchemy', 'Chart.js', 'Cytoscape.js'],
    github: 'https://github.com/manav3009/AttackTrace',
    live: 'https://attacktrace-soc.vercel.app',
  },
  {
    id: 'callshield',
    title: 'CallShield AI',
    subtitle: 'Real-Time Scam Voice Detector',
    summary:
      'A scam call detection system that combines transcript analysis, TF-IDF features, calibrated Logistic Regression, and rule-based risk scoring to flag suspicious calls.',
    highlights: [
      'Evaluated on 111 labelled transcripts (62 training, 49 evaluation).',
      'Achieved 95.92% accuracy, 95.45% precision, recall, and F1-score, and 0.9983 ROC-AUC.',
      'Delivers 8.54 ms average inference latency for fast transcript scoring.',
    ],
    tech: ['Python', 'Flask', 'Scikit-learn', 'TF-IDF', 'Logistic Regression'],
    github: 'https://github.com/manav3009/scam-audio-detection',
    live: 'https://callshield-ai-eight.vercel.app',
  },
  {
    id: 'portscanner',
    title: 'PortScanner Pro',
    subtitle: 'Network Reconnaissance & Service Fingerprinting',
    summary:
      'A multithreaded TCP port scanner with service banner grabbing, version fingerprinting, TLS certificate inspection, risk scoring, and JSON/HTML reports.',
    highlights: [
      'Scanned 1,024 TCP ports in 2.17 seconds (472 ports/sec) using 150 concurrent threads.',
      'Inspects TLS certificates and flags exposed high-risk services automatically.',
      'Verified with 3/3 passing pytest tests and clean JSON/HTML report exports.',
    ],
    tech: ['Python', 'Socket Programming', 'ThreadPoolExecutor', 'TCP/IP'],
    github: 'https://github.com/manav3009/PortScanner',
    live: 'https://portscanner-pro-ten.vercel.app',
  },
];

const SKILL_GROUPS = [
  {
    title: 'Cybersecurity',
    items: ['SOC Operations', 'SIEM', 'OWASP Top 10', 'Vulnerability Assessment', 'MITRE ATT&CK'],
  },
  {
    title: 'Security Tools',
    items: ['Splunk Enterprise', 'Splunk Universal Forwarder', 'Nmap', 'Wireshark', 'Burp Suite', 'Nessus', 'Kali Linux'],
  },
  {
    title: 'Programming & Database',
    items: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'MySQL'],
  },
  {
    title: 'Frameworks & Tools',
    items: ['Flask', 'Flask-SocketIO', 'SQLAlchemy', 'Chart.js', 'Cytoscape.js', 'Git', 'GitHub'],
  },
  {
    title: 'Networking',
    items: ['OSI Model', 'TCP/IP', 'TCP/UDP', 'DNS', 'HTTP/HTTPS'],
  },
];

const CERTIFICATIONS = [
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy' },
  { title: 'Network Basics', issuer: 'Cisco Networking Academy' },
  { title: 'AWS Academy Cloud Foundations', issuer: 'AWS Academy' },
  { title: 'Penetration Testing and Attacks', issuer: 'Certification Course' },
  { title: 'SQL Injection Attacks', issuer: 'Certification Course' },
];

const LEADERSHIP = [
  {
    role: 'Secretary',
    org: 'Training and Placement Students Committee, KKWIEER',
    detail: 'Supporting student coordination, placement drives, and communication with recruiters.',
  },
  {
    role: 'T&P Cell Ambassador',
    org: 'IT Department, KKWIEER',
    detail: 'Representing the IT department in placement and training activities.',
  },
  {
    role: 'Former Community Manager',
    org: 'CyberX.Nashik Community',
    detail: 'Helped organize cybersecurity discussions, awareness sessions, and community activities.',
  },
];

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<'idle' | 'success' | 'error'>('idle');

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
          message: formState.message,
        }),
      });
      const data = await response.json();
      if (data.success) {
        setStatusMessage('success');
        setFormState({ name: '', email: '', message: '' });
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
    <div className="min-h-screen bg-[#0b1120] text-slate-100">
      <Navigation />

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section
          id="home"
          className="py-16 md:py-24 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center"
        >
          <div className="md:col-span-7 space-y-5 text-left order-2 md:order-1">
            <p className="text-sm font-medium text-sky-400">
              Cybersecurity · SOC Operations · Application Security
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Manav M. Mundada
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Final-year B.Tech Information Technology student focused on Cybersecurity,
              SOC Operations, and Application Security. I build practical security
              monitoring tools, network scanners, and machine learning-based fraud
              detection systems.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="/Manav_Mundada_Resume.pdf"
                download="Manav_Mundada_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-medium text-slate-950 hover:bg-sky-400 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-5 py-2.5 text-sm font-medium text-slate-100 hover:border-slate-500 hover:bg-slate-800 transition-colors"
              >
                Get in Touch
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-3 text-sm text-slate-400">
              <a
                href="https://github.com/manav3009"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/manav-mundada-4381b028a"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href="mailto:manavmundada381@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                Nashik, Maharashtra
              </span>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center md:justify-end order-1 md:order-2">
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full p-1 bg-gradient-to-br from-sky-400/50 to-slate-700/60 shadow-xl">
              <img
                src="/manav_avatar.jpg"
                alt="Manav M. Mundada"
                className="w-full h-full rounded-full object-cover object-center bg-slate-900"
              />
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-12 border-t border-slate-800/80">
          <h2 className="text-2xl font-semibold text-white mb-4">About</h2>
          <p className="text-slate-300 leading-relaxed max-w-3xl">
            I am a final-year B.Tech Information Technology student at K. K. Wagh Institute
            of Engineering Education and Research, Nashik (2023 – 2027, CGPA 8.10/10).
            My work focuses on security monitoring, Python tool development, network
            reconnaissance, and machine learning-based scam detection, supported by a
            strong foundation in SIEM, OWASP Top 10, MITRE ATT&amp;CK, and TCP/IP networking.
          </p>
        </section>

        {/* Skills */}
        <section id="skills" className="py-14 border-t border-slate-800/80">
          <h2 className="text-2xl font-semibold text-white mb-2">Technical Skills</h2>
          <p className="text-sm text-slate-400 mb-8">
            Core tools, technologies, and concepts I work with.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="card p-5">
                <h3 className="text-sm font-semibold text-sky-400 mb-3">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-slate-800/80 px-2.5 py-1 text-xs text-slate-200 border border-slate-700/60"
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
        <section id="projects" className="py-14 border-t border-slate-800/80">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-semibold text-white mb-2">Projects</h2>
              <p className="text-sm text-slate-400">
                Key projects featured on my resume.
              </p>
            </div>
            <a
              href="https://github.com/manav3009"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-sky-400 hover:text-sky-300 transition-colors"
            >
              More on GitHub
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROJECTS.map((project) => (
              <article key={project.id} className="card p-6 flex flex-col justify-between">
                <div className="space-y-3">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="text-xs text-sky-400 mt-0.5">{project.subtitle}</p>
                    {project.period && (
                      <p className="text-xs text-slate-500 mt-1">{project.period}</p>
                    )}
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded bg-slate-800/90 px-2 py-0.5 text-[11px] text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-2 text-xs font-medium">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-sky-400 hover:text-sky-300 transition-colors cursor-pointer"
                  >
                    Read details
                  </button>
                  <div className="flex items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      Code
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                      >
                        Live
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Practical Experience & Leadership */}
        <section id="experience" className="py-14 border-t border-slate-800/80 space-y-10">
          <div>
            <h2 className="text-2xl font-semibold text-white mb-2">
              Technical Practical Experience
            </h2>
            <div className="card p-6 mt-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <h3 className="text-base font-semibold text-white">
                  Splunk Enterprise &amp; Universal Forwarder
                </h3>
                <span className="text-xs text-sky-400">SOC Level 1 Practical</span>
              </div>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                Configured Windows Event Viewer log forwarding and built Splunk dashboards
                for centralized security event visualization.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-white mb-2">
              Leadership &amp; Activities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
              {LEADERSHIP.map((item) => (
                <div key={item.role} className="card p-5 space-y-2">
                  <h3 className="text-base font-semibold text-white">{item.role}</h3>
                  <p className="text-xs text-sky-400">{item.org}</p>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <section id="education" className="py-14 border-t border-slate-800/80 space-y-10">
          <div>
            <h2 className="text-2xl font-semibold text-white mb-5">Education</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="card p-5 md:col-span-2 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs text-sky-400">2023 – 2027</p>
                  <h3 className="text-base font-semibold text-white mt-1">
                    B.Tech in Information Technology
                  </h3>
                  <p className="text-sm text-slate-300 mt-1">
                    K. K. Wagh Institute of Engineering Education and Research, Nashik
                  </p>
                </div>
                <p className="text-sm font-medium text-emerald-400">CGPA: 8.10 / 10</p>
              </div>

              <div className="card p-5 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-white">12th HSC</h3>
                  <p className="text-sm text-slate-300 mt-0.5">82.67%</p>
                </div>
                <div className="pt-3 border-t border-slate-800">
                  <h3 className="text-sm font-semibold text-white">10th SSC</h3>
                  <p className="text-sm text-slate-300 mt-0.5">88.40%</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-white mb-5">Certifications</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="card p-4">
                  <h3 className="text-sm font-medium text-white">{cert.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">{cert.issuer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-14 border-t border-slate-800/80">
          <h2 className="text-2xl font-semibold text-white mb-2">Contact</h2>
          <p className="text-sm text-slate-400 mb-8">
            Open to cybersecurity internships, SOC roles, and project collaborations.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-4">
              <div className="card p-5 space-y-4 text-sm">
                <a
                  href="mailto:manavmundada381@gmail.com"
                  className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                  <span className="break-all">manavmundada381@gmail.com</span>
                </a>
                <a
                  href="tel:+918830335175"
                  className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>+91 8830335175</span>
                </a>
                <div className="flex items-center gap-3 text-slate-300">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Nashik, Maharashtra, India</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="card p-6">
                {statusMessage === 'success' ? (
                  <div className="py-8 text-center space-y-3">
                    <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                    <h3 className="text-lg font-semibold text-white">Message sent</h3>
                    <p className="text-sm text-slate-300">
                      Thanks for reaching out. I&apos;ll get back to you soon.
                    </p>
                    <button
                      onClick={() => setStatusMessage('idle')}
                      className="text-xs text-sky-400 hover:text-sky-300 cursor-pointer pt-2"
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
                          Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState({ ...formState, name: e.target.value })
                          }
                          placeholder="Your name"
                          className="w-full rounded-lg border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-500"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-medium text-slate-300 mb-1.5"
                        >
                          Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState({ ...formState, email: e.target.value })
                          }
                          placeholder="you@example.com"
                          className="w-full rounded-lg border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-500"
                        />
                      </div>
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
                        placeholder="Write your message..."
                        className="w-full rounded-lg border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-500 resize-none"
                      />
                    </div>

                    {statusMessage === 'error' && (
                      <p className="text-xs text-rose-400">
                        Something went wrong while sending your message. Please email me
                        directly at manavmundada381@gmail.com.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-medium text-slate-950 hover:bg-sky-400 disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-8 mt-8">
        <div className="mx-auto max-w-5xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Manav M. Mundada</p>
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/manav3009"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/manav-mundada-4381b028a"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="#home"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
              Top
            </a>
          </div>
        </div>
      </footer>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-slate-700 bg-[#0f172a] p-6 sm:p-7 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-white">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-sky-400 mt-0.5">
                  {selectedProject.subtitle}
                </p>
                {selectedProject.period && (
                  <p className="text-xs text-slate-400 mt-1">
                    {selectedProject.period}
                  </p>
                )}
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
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
                  className="rounded-md bg-slate-800 px-2.5 py-1 text-xs text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-800">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200 hover:border-slate-500 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                View Code
              </a>
              {selectedProject.live && (
                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-sky-400 transition-colors"
                >
                  Live Demo
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

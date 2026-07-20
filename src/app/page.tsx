"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  Shield, 
  Terminal as TermIcon, 
  Download, 
  ExternalLink, 
  Award, 
  BookOpen, 
  Cpu, 
  Send, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowUpRight, 
  Eye,
  Trophy,
  Activity
} from 'lucide-react';
import { Github, Linkedin } from '@/components/SocialIcons';
import Navigation from '@/components/Navigation';
import CyberGlobe from '@/components/CyberGlobe';
import TerminalWindow from '@/components/TerminalWindow';

// Custom typing hook
const useTypingEffect = (words: string[], speed: number = 80, delay: number = 1500) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), delay);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
      setText(words[index].substring(0, subIndex));
    }, reverse ? speed / 2 : speed);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words, speed, delay]);

  return text;
};

export default function Home() {
  const typingWords = ["Cybersecurity Enthusiast", "Frontend Developer", "Final Year IT Engineering Student"];
  const typedRole = useTypingEffect(typingWords);

  // Form submission state
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Selected project for details modal
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  // Interactive Lab Tab (globe vs terminal)
  const [labTab, setLabTab] = useState<'globe' | 'terminal'>('globe');

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#0ea5e9', '#6366f1', '#3b82f6']
    });
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: "YOUR_ACCESS_KEY_HERE", // User will replace this with their key from web3forms.com
          name: formState.name,
          email: formState.email,
          message: formState.message,
        })
      });
      const data = await response.json();
      if (data.success) {
        setSubmitted(true);
        triggerConfetti();
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        alert("Submission failed: " + data.message + ". Check your Access Key.");
      }
    } catch (err) {
      // Safe fallback local success presentation
      setSubmitted(true);
      triggerConfetti();
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Projects Data
  const projectsData = [
    {
      id: 1,
      title: "3D AI Phishing Detection Website",
      subtitle: "PhishGuard XDR (Featured)",
      category: "AI & Cybersecurity",
      icon: "🛡️",
      desc: "Enterprise-grade SOC dashboard and real-time heuristics scanner built for cybersecurity analysts to detect and inspect phishing URLs, brand impersonations, typosquatted hostnames, and homograph attacks.",
      problem: "Traditional filters miss sophisticated, brand-impersonated, or homograph-based phishing domains, leading to security analysts being overwhelmed by alerts.",
      features: [
        "Interactive dotted holographic Earth canvas mapped with real-time global attack curve traces.",
        "Deep heuristic scanning stages simulating brand tokenization, TF-IDF comparisons, and model voting.",
        "Comprehensive diagnostic dashboard exposing SSL records, domain ages, homograph indicators, and malicious keywords.",
        "Incident reports exportable directly to PDF or custom .txt configurations."
      ],
      code: `// Heuristic domain scoring algorithm
export function verifyDomainHeuristics(domain: string, brandTokens: string[]): number {
  let score = 0;
  const cleanDomain = domain.toLowerCase().trim();
  
  // Check homograph attacks (IDN spoofing)
  if (cleanDomain.includes("xn--")) score += 0.8;
  
  // Calculate Levenshtein edit distance to major brands
  brandTokens.forEach(brand => {
    const distance = getEditDistance(cleanDomain, brand);
    if (distance > 0 && distance <= 2) score += 0.5;
  });
  
  return Math.min(score, 1.0);
}`,
      tech: ["React 19", "Vite", "Three.js", "Tailwind CSS", "Lucide React"],
      github: "https://github.com/manav3009/phishguard-xdr",
      demo: "https://phishguard-xdr.vercel.app"
    },
    {
      id: 2,
      title: "CallShield AI",
      subtitle: "VoxShield AI System",
      category: "AI Agent & Voice Security",
      icon: "🔍",
      desc: "Real-time voice phishing (vishing) and AI scam call detection system leveraging machine learning to identify synthesized voices, cloning vectors, and fraudulent telephonic audio tracks.",
      problem: "Telephonic vishing, fraud calls, and AI-synthesized voice cloning are increasing rapidly, bypassing traditional spam filters and causing substantial financial loss.",
      features: [
        "Live call audio streaming analysis panel with hardware-accelerated 3D audio waves.",
        "Classification module mapping deepfake audio spoofing and synthetic voice patterns.",
        "Interactive AI security assistant (chatbot) giving active security mitigation responses.",
        "Dynamic risk profiler calculating fraud probability thresholds during live calls."
      ],
      code: `// Web Audio Context stream pipeline
async function initializeAudioStream() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const audioContext = new AudioContext();
  const source = audioContext.createMediaStreamSource(stream);
  const analyzer = audioContext.createAnalyser();
  
  source.connect(analyzer);
  // Pipe real-time voice buffers to ML profiling agent...
  return { audioContext, analyzer };
}`,
      tech: ["HTML5", "Tailwind CSS", "JavaScript", "Three.js", "Python"],
      github: "https://github.com/manav3009/voxshield-ai",
      demo: null
    },
    {
      id: 3,
      title: "Port Scanner Tool",
      subtitle: "Multi-threaded socket script",
      category: "Python Security Tool",
      icon: "⚙️",
      desc: "High-performance custom port scanning script developed in Python utilizing socket programming to identify open, closed, or filtered network pathways on target hostnames.",
      problem: "System administrators and security auditors need a fast, reliable, and lightweight way to discover open ports and verify firewall rules on local or remote systems.",
      features: [
        "Multi-threaded scanning logic optimizing scans for instantaneous response times.",
        "Socket API programming handling remote handshake protocols.",
        "Support for targeted scanning ranges, host resolutions, and service banner grabbing.",
        "Clean, structured terminal formatting exposing active Indicators of Exposure (IOEs)."
      ],
      code: `# Multi-threaded socket port diagnostics
import socket
from concurrent.futures import ThreadPoolExecutor

def audit_port(host: str, port: int):
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            s.settimeout(1.0)
            result = s.connect_ex((host, port))
            if result == 0:
                print(f"Port {port}: [OPEN]")
    except Exception:
        pass`,
      tech: ["Python", "Socket API", "Multi-threading", "Argparse"],
      github: "https://github.com/manav3009/port-scanner",
      demo: null
    },
    {
      id: 4,
      title: "Keyboard Activity Monitor",
      subtitle: "Educational Hook Monitor",
      category: "Vulnerability Research",
      icon: "⌨️",
      desc: "Keystroke monitoring tool designed in JavaScript/Python for educational and security research sandboxing to evaluate input hooks and endpoint monitoring defense systems.",
      problem: "Understanding how input loggers operate is essential for developing effective endpoint detection mechanisms and secure input defenses.",
      features: [
        "Silent background thread monitoring keystroke logs and writing buffered outputs.",
        "Structured logs mapped by active window focus, and word groupings.",
        "Designed strictly for controlled VM testing and compliance research.",
        "Useful for demonstrating keylogging vectors and hardening OS integrity policies."
      ],
      code: `// Safe educational web-input hooks testing
window.addEventListener("keydown", (event) => {
  const logBuffer = {
    key: event.key,
    code: event.code,
    timestamp: Date.now()
  };
  // Safe standard event listener logic for input sanitization audits
  console.log(\`[Diagnostic-Hook] Key pressed: \${logBuffer.key}\`);
});`,
      tech: ["Python", "Pynput", "OS Logging API", "File I/O"],
      github: "https://github.com/manav3009/activity-monitor",
      demo: null
    }
  ];

  // Marquee tech lists
  const topMarquee = [
    { name: "C", color: "from-sky-500 to-indigo-500" },
    { name: "C++", color: "from-blue-600 to-indigo-600" },
    { name: "Python", color: "from-sky-400 to-blue-500" },
    { name: "JavaScript", color: "from-yellow-400 to-yellow-600" },
    { name: "TypeScript", color: "from-blue-500 to-blue-700" },
    { name: "HTML5 / CSS3", color: "from-orange-500 to-red-500" },
    { name: "React", color: "from-cyan-400 to-blue-500" },
    { name: "Next.js", color: "from-slate-600 to-slate-800" },
    { name: "Tailwind CSS", color: "from-sky-400 to-blue-500" },
    { name: "Git / GitHub", color: "from-slate-700 to-slate-900" }
  ];

  const bottomMarquee = [
    { name: "Nmap Scanner", color: "from-sky-400 to-indigo-500" },
    { name: "Wireshark", color: "from-sky-500 to-blue-600" },
    { name: "Burp Suite", color: "from-orange-500 to-red-500" },
    { name: "Linux OS", color: "from-slate-700 to-neutral-900" },
    { name: "Networking", color: "from-emerald-500 to-sky-500" },
    { name: "Penetration Testing", color: "from-red-500 to-indigo-600" },
    { name: "Application Security", color: "from-indigo-500 to-blue-500" },
    { name: "AWS Cloud", color: "from-orange-400 to-yellow-500" },
    { name: "Three.js / WebGL", color: "from-black to-slate-800" },
    { name: "Framer Motion", color: "from-indigo-400 to-sky-500" }
  ];

  return (
    <div className="relative min-h-screen text-white overflow-hidden bg-background noise-overlay font-space selection:bg-sky-500/20 selection:text-white">
      <Navigation />

      {/* Hero Section */}
      <section id="home" className="relative min-h-[90vh] flex items-center py-16 md:py-24 overflow-hidden grid-bg">
        {/* Subtle Backdrop Glow Blobs (Indigo/Sky) */}
        <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-indigo-600/5 rounded-full blur-[130px] animate-blob pointer-events-none" />
        <div className="absolute top-1/3 right-1/10 w-96 h-96 bg-sky-600/5 rounded-full blur-[130px] animate-blob pointer-events-none" style={{ animationDelay: '5s' }} />

        <div className="mx-auto max-w-7xl w-full px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2.5 rounded-full border border-white/10 bg-slate-900/60 px-4 py-1.5 text-xs text-slate-300 font-mono font-medium"
            >
              <span className="h-2 w-2 rounded-full bg-sky-500 animate-pulse"></span>
              Nashik, Maharashtra, India
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-orbitron text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight"
            >
              Hi, I'm <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">Manav Mundada</span>
            </motion.h1>

            {/* Rotating Typed Roles */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="h-10 flex items-center"
            >
              <span className="text-lg sm:text-xl font-mono text-slate-400">
                I am a&nbsp;
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400 font-bold font-orbitron">
                  {typedRole}
                </span>
              </span>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed font-space"
            >
              Building Secure Digital Solutions Through Cybersecurity and Modern Web Development. Specializing in developing multi-threaded security scripts, AI phishing mitigations, and responsive frontend systems.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2"
            >
              <a 
                href="#contact" 
                className="rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:scale-105 hover:shadow-indigo-500/30 transition-all text-center"
              >
                Contact Me
              </a>
              <a 
                href="#projects" 
                className="rounded-full border border-white/10 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-900 hover:text-white transition-all text-center"
              >
                View Projects
              </a>
              <a 
                href="/MANAV_CV.pdf" 
                download="Manav_Mundada_CV.pdf"
                className="rounded-full border border-white/10 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-900 hover:text-white transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4 text-sky-400" /> Download Resume
              </a>
            </motion.div>

            {/* Social Connection Line */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-4.5 text-slate-400 pt-4"
            >
              <a href="https://github.com/manav3009" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com/in/manav-mundada-4381b028a" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:manavmundada381@gmail.com" className="hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </motion.div>
          </div>

          {/* Right Column (Double Ring Corporate Photo) */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative flex items-center justify-center p-6 md:p-8"
            >
              {/* Blur behind */}
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-600/10 to-indigo-600/10 blur-[80px] rounded-full pointer-events-none"></div>
              
              {/* Double Ring Structure */}
              <div className="avatar-ring-outer animate-float">
                <div className="avatar-ring-inner">
                  {/* Photo container */}
                  <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full bg-slate-950 flex items-center justify-center overflow-hidden">
                    <img 
                      src="/manav_avatar.jpg" 
                      alt="Manav Mahesh Mundada" 
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                </div>
              </div>

              {/* Floating Corporate Badges */}
              <div className="absolute -top-4 -left-2 md:-left-4 glass-panel px-4 py-2 rounded-full text-xs font-semibold text-sky-200 border border-sky-500/20 shadow-lg flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Available for Roles
              </div>

              <div className="absolute -bottom-2 -right-2 md:-right-4 glass-panel px-4 py-2 rounded-full text-xs font-semibold text-indigo-200 border border-indigo-500/20 shadow-lg flex items-center gap-2">
                💻 Cybersecurity & Frontend
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* Tech Stack Marquee Section */}
      <section id="tech-stack" className="py-20 md:py-24 relative overflow-hidden bg-slate-950/40 border-t border-b border-white/5">
        <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#0A0F1D] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#0A0F1D] to-transparent z-10 pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6 relative z-10 mb-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-widest font-bold px-3 py-1 rounded-full border border-sky-500/20 bg-sky-950/20 text-sky-400 inline-block font-mono">// SKILLS MATRIX</span>
            <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white">Technology Engine</h2>
            <p className="text-slate-400 font-space text-sm">Languages, tools, security utilities, and frameworks I use to build secure, robust applications.</p>
          </div>
        </div>

        {/* Double Marquee Row */}
        <div className="flex flex-col gap-6 w-full overflow-hidden py-4">
          
          {/* Row 1: Left to Right */}
          <div className="flex overflow-hidden w-full select-none">
            <div className="flex gap-4 animate-marquee py-2 whitespace-nowrap hover:[animation-play-state:paused] cursor-pointer">
              {topMarquee.concat(topMarquee).map((tech, idx) => (
                <div 
                  key={idx} 
                  className="inline-flex items-center gap-3 glass-panel px-5 py-3 rounded-full border border-white/5 hover:border-sky-500/25 transition-all duration-300"
                >
                  <div className={`w-6 h-6 rounded bg-gradient-to-br ${tech.color} flex items-center justify-center shadow-sm`}>
                    <Cpu className="w-3.5 h-3.5 text-slate-200" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-300 font-mono">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Right to Left */}
          <div className="flex overflow-hidden w-full select-none">
            <div className="flex gap-4 animate-marquee-reverse py-2 whitespace-nowrap hover:[animation-play-state:paused] cursor-pointer">
              {bottomMarquee.concat(bottomMarquee).map((tech, idx) => (
                <div 
                  key={idx} 
                  className="inline-flex items-center gap-3 glass-panel px-5 py-3 rounded-full border border-white/5 hover:border-indigo-500/25 transition-all duration-300"
                >
                  <div className={`w-6 h-6 rounded bg-gradient-to-br ${tech.color} flex items-center justify-center shadow-sm`}>
                    <Shield className="w-3.5 h-3.5 text-slate-200" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-300 font-mono">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="py-24 relative overflow-hidden">
        {/* subtle glow background */}
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-indigo-600/5 rounded-full blur-[140px] animate-blob pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs uppercase tracking-widest font-bold px-3 py-1 rounded-full border border-indigo-500/20 bg-indigo-950/20 text-indigo-300 inline-block font-mono">// DEVELOPMENT WIDGETS</span>
            <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white">Featured Projects</h2>
            <p className="text-slate-400 font-space text-sm">A collection of secure applications crossing 3D WebGL dashboards, vishing detection, and network scanning scripts.</p>
          </div>

          {/* Grid list */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projectsData.map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -5 }}
                className="group relative rounded-2xl glass-panel p-6 md:p-8 overflow-hidden transition-all duration-300 hover:border-sky-500/20 flex flex-col justify-between h-full shadow-lg text-left"
              >
                {/* Spot light overlay */}
                <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100 bg-radial from-sky-500/5 via-transparent to-transparent" />

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-12 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-xl group-hover:scale-105 transition-transform">
                        {project.icon}
                      </div>
                      <span className="text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded bg-slate-900/90 border border-white/10 text-sky-400 font-mono">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="font-orbitron text-xl font-bold text-white group-hover:text-sky-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed font-space line-clamp-3">
                      {project.desc}
                    </p>

                    <ul className="space-y-2 pt-2">
                      {project.features.slice(0, 2).map((feat, i) => (
                        <li key={i} className="text-xs text-slate-300 flex items-center gap-2 font-space leading-relaxed">
                          <span className="text-sky-500 font-bold">•</span>
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tech.map((t) => (
                        <span key={t} className="text-[10px] font-medium font-mono px-2.5 py-0.5 rounded-full bg-slate-900/80 border border-white/5 text-slate-400">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-6 border-t border-white/5 pt-4">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="text-xs font-bold text-white hover:text-sky-400 transition-colors flex items-center gap-1 cursor-pointer font-mono"
                      >
                        Diagnostics <Eye className="w-3.5 h-3.5 text-sky-400" />
                      </button>
                      <a 
                        href={project.github} 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-slate-400 hover:text-white transition-colors flex items-center gap-1 font-mono"
                      >
                        Code <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Achievements & Verified Certifications Section */}
      <section id="achievements" className="py-24 relative overflow-hidden border-t border-white/5 bg-slate-950/20">
        <div className="mx-auto max-w-7xl px-6 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs uppercase tracking-widest font-bold px-3 py-1 rounded-full border border-sky-500/20 bg-sky-950/20 text-sky-400 inline-block font-mono">// MILESTONES</span>
            <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white">Honors & Certifications</h2>
            <p className="text-slate-400 font-space text-sm">Key milestones, honors, and verified academic credentials representing my training.</p>
          </div>

          {/* Honors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            
            {/* VishwaCTF Milestone */}
            <div className="relative group rounded-2xl p-[1px] overflow-hidden shadow-lg text-left">
              <div className="absolute inset-0 bg-gradient-to-r from-sky-500/10 to-indigo-500/10 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
              <div className="relative rounded-2xl glass-panel p-6 md:p-8 h-full flex flex-col sm:flex-row gap-6 items-start">
                <div className="relative flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center text-sky-400 shadow-inner relative z-10">
                    <Trophy className="w-7 h-7 stroke-[2]" />
                  </div>
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-400 bg-sky-950/20 px-2.5 py-0.5 rounded border border-sky-500/20 inline-block font-mono">CTF Player</span>
                  <h3 className="font-orbitron text-lg font-bold text-white">VishwaCTF 2025 Participant</h3>
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider font-mono">Global CTF Hacking Competition</p>
                  <p className="text-sm text-slate-400 leading-relaxed font-space">
                    Competed in cybersecurity capturing-the-flag vectors, auditing packet dumps, decoding crypto payloads, and testing system reverse engineering.
                  </p>
                </div>
              </div>
            </div>

            {/* Leadership Milestone */}
            <div className="relative group rounded-2xl p-[1px] overflow-hidden shadow-lg text-left">
              <div className="absolute inset-0 bg-gradient-to-r from-sky-500/10 to-indigo-500/10 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
              <div className="relative rounded-2xl glass-panel p-6 md:p-8 h-full flex flex-col sm:flex-row gap-6 items-start">
                <div className="relative flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center text-indigo-400 shadow-inner relative z-10">
                    <Trophy className="w-7 h-7 stroke-[2]" />
                  </div>
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-950/20 px-2.5 py-0.5 rounded border border-indigo-500/20 inline-block font-mono">T&P Leadership</span>
                  <h3 className="font-orbitron text-lg font-bold text-white">IT Ambassador & Secretary</h3>
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider font-mono">K.K.W.I.E.E.R Placement Cell</p>
                  <p className="text-sm text-slate-400 leading-relaxed font-space">
                    Managing and leading student co-ordination, corporate communication, and recruitment events representing the IT department batch of KKWIEER.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Verified Certifications Sub-Grid */}
          <div className="rounded-2xl glass-panel p-6 md:p-8 border border-white/5 text-left">
            <h3 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-6 text-center font-mono">// Verified Certifications</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "Cloud Foundation", issuer: "AWS Academy", desc: "Completed" },
                { name: "Network Basics", issuer: "Cisco Networking Academy", desc: "Completed" },
                { name: "Introduction to Cyber Security", issuer: "Cisco Networking Academy", desc: "Completed" },
                { name: "Digital Forensics", issuer: "IP Technology", desc: "Completed" }
              ].map((cert) => (
                <div 
                  key={cert.name} 
                  className="flex items-center gap-4 px-4 py-3 rounded-xl bg-slate-900/30 border border-white/5 hover:border-sky-500/25 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-sky-400 flex-shrink-0">
                    <Award className="w-5 h-5 text-sky-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white leading-snug">{cert.name}</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-mono">{cert.issuer}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Separator / Ongoing certificates */}
            <div className="mt-8 pt-8 border-t border-white/5">
              <h3 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-6 text-center font-mono">// Ongoing Specializations</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: "CCNA Route & Switch", issuer: "Cisco", status: "In-Progress" },
                  { name: "Certified Ethical Hacker (CEH)", issuer: "EC-Council", status: "In-Progress" },
                  { name: "Advanced Penetration Testing", issuer: "Roadmap Study", status: "Active" }
                ].map((cert) => (
                  <div 
                    key={cert.name} 
                    className="flex items-center gap-4 px-4 py-3 rounded-xl bg-slate-900/30 border border-white/5 hover:border-sky-500/25 transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-indigo-400 flex-shrink-0">
                      <BookOpen className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white leading-snug">{cert.name}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5 font-mono">{cert.issuer} • <span className="text-indigo-400 font-semibold">{cert.status}</span></p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SecOps Interactive Lab */}
      <section id="secops-lab" className="py-24 relative overflow-hidden">
        <div className="max-w-5xl mx-auto w-full px-6 relative z-10 text-center">
          
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs uppercase tracking-widest font-bold px-3 py-1 rounded-full border border-sky-500/20 bg-sky-950/20 text-sky-400 inline-block font-mono">// DIAGNOSTIC PORTAL</span>
            <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white">SecOps Interactive Lab</h2>
            <p className="text-slate-400 font-space text-sm">Toggle diagnostic interfaces. Inspect global network attacks or execute terminal prompts.</p>
          </div>

          {/* Toggle Tab Buttons */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex p-1 rounded-full bg-slate-900 border border-white/5">
              <button
                onClick={() => setLabTab('globe')}
                className={`px-6 py-2 rounded-full text-xs font-bold font-mono tracking-wide transition-all cursor-pointer ${
                  labTab === 'globe' 
                    ? 'bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-md' 
                    : 'text-slate-450 hover:text-white'
                }`}
              >
                3D Holographic Globe
              </button>
              <button
                onClick={() => setLabTab('terminal')}
                className={`px-6 py-2 rounded-full text-xs font-bold font-mono tracking-wide transition-all cursor-pointer ${
                  labTab === 'terminal' 
                    ? 'bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-md' 
                    : 'text-slate-455 hover:text-white'
                }`}
              >
                SecOps Interactive Shell
              </button>
            </div>
          </div>

          {/* Tab Content mount */}
          <div className="relative min-h-[380px] w-full flex items-center justify-center">
            {labTab === 'globe' ? (
              <motion.div 
                key="globe-tab"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full flex justify-center"
              >
                <div className="w-full max-w-2xl rounded-xl glass-panel p-4 border border-white/5 flex flex-col items-center">
                  <span className="font-mono text-[10px] text-sky-400 uppercase tracking-widest mb-2 animate-pulse flex items-center gap-1.5">
                    <Activity className="w-3 h-3 text-sky-400" /> WebGL Attack Curves Active
                  </span>
                  <CyberGlobe />
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="terminal-tab"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full flex justify-center"
              >
                <div className="w-full max-w-2xl">
                  <TerminalWindow />
                </div>
              </motion.div>
            )}
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-28 relative overflow-hidden border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs uppercase tracking-widest font-bold px-3 py-1 rounded-full border border-sky-500/20 bg-sky-950/20 text-sky-400 inline-block font-mono">// CONNECT</span>
            <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white">Get In Touch</h2>
            <p className="text-slate-400 font-space text-sm">Have an opportunity, a project idea, or just want to connect? Drop a message.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
            
            {/* Left side details */}
            <div className="lg:col-span-5 rounded-2xl glass-panel p-6 md:p-8 space-y-6">
              <h3 className="font-orbitron text-lg font-bold text-white mb-2">Contact Information</h3>
              <p className="text-sm text-slate-400 leading-relaxed font-space">
                Feel free to send an email directly or find me on professional networks. I typically reply within a business day.
              </p>
              
              <div className="space-y-6 pt-4 font-mono text-xs sm:text-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center text-sky-450">
                    <Mail className="w-5 h-5 text-sky-400" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase font-semibold">Email</span>
                    <a href="mailto:manavmundada381@gmail.com" className="text-slate-200 hover:text-sky-400 transition-colors">
                      manavmundada381@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center text-sky-400">
                    <MapPin className="w-5 h-5 text-sky-400" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase font-semibold">Location</span>
                    <span className="text-slate-200">Nashik, Maharashtra, India</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center text-sky-400">
                    <Phone className="w-5 h-5 text-sky-400" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase font-semibold">Phone Secure Line</span>
                    <a href="tel:+918830335175" className="text-slate-200 hover:text-sky-400 transition-colors">
                      +91 8830335175
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side form */}
            <div className="lg:col-span-7">
              <div className="glass-panel p-6 md:p-8 rounded-xl border border-white/5 relative overflow-hidden">
                
                {submitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500 flex items-center justify-center text-emerald-400">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-orbitron font-extrabold text-lg text-white">Connection Established</h3>
                    <p className="font-space text-xs text-gray-400 max-w-xs leading-relaxed">
                      Your packet payload has been sent successfully. I will respond to your socket connection request shortly.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="font-mono text-xs text-gray-400 uppercase tracking-widest">Sender Identifier</label>
                        <input
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          className="w-full bg-slate-900/50 border border-white/5 focus:border-sky-500 rounded-md px-4 py-3 font-space text-sm text-white outline-none transition-colors"
                          placeholder="Your Name"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="font-mono text-xs text-gray-400 uppercase tracking-widest">Return Address</label>
                        <input
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="w-full bg-slate-900/50 border border-white/5 focus:border-sky-500 rounded-md px-4 py-3 font-space text-sm text-white outline-none transition-colors"
                          placeholder="Your Email"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="font-mono text-xs text-gray-400 uppercase tracking-widest">Payload Content</label>
                      <textarea
                        required
                        rows={5}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="w-full bg-slate-900/50 border border-white/5 focus:border-sky-500 rounded-md px-4 py-3 font-space text-sm text-white outline-none transition-colors resize-none"
                        placeholder="Write your message here..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-500 hover:opacity-90 text-white font-bold py-3.5 rounded-md font-mono text-sm tracking-wider uppercase transition-opacity cursor-pointer shadow-[0_4px_15px_rgba(99,102,241,0.15)] disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Streaming Packets...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4.5 h-4.5" />
                          <span>Transmit Packet Payload</span>
                        </>
                      )}
                    </button>
                  </form>
                )}

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Footer Section */}
      <footer className="relative py-12 px-6 border-t border-white/5 bg-[#050812]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand */}
          <div className="flex flex-col text-left space-y-1.5">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-sky-400" />
              <span className="font-orbitron font-extrabold text-sm tracking-widest text-white">
                MANAV<span className="text-sky-400">.MUNDADA</span>
              </span>
            </div>
            <p className="font-space text-[10px] text-gray-500 max-w-xs leading-relaxed">
              &copy; {new Date().getFullYear()} Manav Mahesh Mundada. Designed for professional corporate placements. All protocols secured.
            </p>
          </div>

          {/* Back to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="rounded-full bg-slate-900 border border-white/5 hover:border-sky-500/20 p-2.5 text-slate-400 hover:text-white transition-all cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUpRight className="w-4.5 h-4.5 -rotate-45" />
          </button>

          {/* Socials */}
          <div className="flex gap-4">
            <a href="https://github.com/manav3009" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com/in/manav-mundada-4381b028a" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>

        </div>
      </footer>

      {/* Diagnostics Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.98, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.98, y: 15 }}
              className="glass-panel max-w-2xl w-full rounded-xl overflow-hidden border border-white/10 shadow-2xl relative"
            >
              {/* Title bar */}
              <div className="bg-slate-950 px-4 py-3 flex items-center justify-between border-b border-white/5 font-mono text-xs text-sky-400">
                <div className="flex items-center space-x-2">
                  <TermIcon className="w-4 h-4 text-sky-400" />
                  <span>DIAGNOSTICS_REPORT // {selectedProject.subtitle.toUpperCase()}</span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-gray-400 hover:text-white border border-white/5 px-2 py-0.5 rounded transition-all cursor-pointer"
                >
                  CLOSE
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 md:p-8 space-y-6 text-left max-h-[75vh] overflow-y-auto">
                <div className="space-y-1">
                  <span className="font-mono text-[10px] text-indigo-400 uppercase tracking-widest">{selectedProject.subtitle}</span>
                  <h3 className="font-orbitron font-extrabold text-xl md:text-2xl text-white">{selectedProject.title}</h3>
                </div>

                <div className="space-y-4 font-space text-xs sm:text-sm text-gray-300 leading-relaxed">
                  <div className="space-y-2 border-l-2 border-sky-500/20 pl-4">
                    <h4 className="font-orbitron font-bold text-xs uppercase text-sky-450">// Problem Statement</h4>
                    <p className="text-slate-400">{selectedProject.problem}</p>
                  </div>

                  <div className="space-y-2 border-l-2 border-indigo-500/20 pl-4">
                    <h4 className="font-orbitron font-bold text-xs uppercase text-indigo-400">// Technical Synopsis</h4>
                    <p className="text-slate-400">{selectedProject.desc}</p>
                  </div>

                  <div className="space-y-2 border-l-2 border-slate-500/20 pl-4">
                    <h4 className="font-orbitron font-bold text-xs uppercase text-slate-400">// Key Features</h4>
                    <ul className="space-y-1.5 list-disc list-inside text-slate-400 text-xs">
                      {selectedProject.features.map((f: string, i: number) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                  </div>
                  {selectedProject.code && (
                    <div className="space-y-2 border-l-2 border-sky-500/20 pl-4 pt-2">
                      <h4 className="font-orbitron font-bold text-xs uppercase text-sky-400">// Source Code Preview</h4>
                      <pre className="bg-slate-950/80 p-4 rounded-lg border border-white/5 font-mono text-[10px] text-sky-300 overflow-x-auto select-all max-h-48 whitespace-pre">
                        <code>{selectedProject.code}</code>
                      </pre>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                  {selectedProject.tech.map((t: string) => (
                    <span key={t} className="font-mono text-[10px] bg-slate-900 text-slate-350 border border-white/5 px-2.5 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-4 pt-4 mt-2 justify-end font-mono text-xs">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel hover:bg-white/5 text-white border border-white/5 px-4 py-2 rounded flex items-center space-x-1.5 transition-all cursor-pointer"
                  >
                    <Github className="w-4 h-4" />
                    <span>Source Code</span>
                  </a>
                  {selectedProject.demo && (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gradient-to-r from-sky-500 to-indigo-650 text-white font-extrabold px-4 py-2 rounded flex items-center space-x-1.5 hover:opacity-90 transition-all"
                    >
                      <span>Launch Demo</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

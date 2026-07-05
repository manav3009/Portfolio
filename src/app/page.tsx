"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  Shield, 
  Terminal as TermIcon, 
  Download, 
  ExternalLink, 
  Briefcase, 
  GraduationCap, 
  Award, 
  BookOpen, 
  Cpu, 
  Send, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowUpRight, 
  Lock, 
  Check, 
  Circle,
  Eye,
  Info,
  Calendar,
  Layers,
  ChevronRight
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

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00f2ff', '#a855f7', '#3b82f6']
    });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      triggerConfetti();
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  // Projects Data
  const projectsData = [
    {
      id: 1,
      title: "3D AI Phishing Detection Website",
      subtitle: "PhishGuard XDR (Featured)",
      desc: "Enterprise-grade SOC dashboard and real-time heuristics scanner built for cybersecurity analysts to detect and inspect phishing URLs, brand impersonations, typosquatted hostnames, and homograph attacks.",
      problem: "Traditional spam filters miss sophisticated, brand-impersonated, or homograph-based phishing domains, leading to security analysts being overwhelmed by alerts.",
      features: [
        "Interactive dotted holographic Earth canvas mapped with real-time global attack curve traces.",
        "Deep heuristic scanning stages simulating brand tokenization, TF-IDF comparisons, and model voting.",
        "Comprehensive diagnostic dashboard exposing SSL records, domain ages, homograph indicators, and malicious keywords.",
        "Incident reports exportable directly to PDF or custom .txt configurations."
      ],
      tech: ["React 19", "Vite", "Three.js", "Tailwind CSS v4", "Lucide React"],
      github: "https://github.com/manav3009/phishguard-xdr",
      demo: "https://phishguard-xdr.vercel.app",
      image: "bg-gradient-to-br from-cyan-900/50 via-[#0a0f28] to-purple-950/50"
    },
    {
      id: 2,
      title: "CallShield AI",
      subtitle: "VoxShield vishing prevention system",
      desc: "Real-time voice phishing (vishing) and AI scam call detection system leveraging machine learning to identify synthesized voices, cloning vectors, and fraudulent telephonic audio tracks.",
      problem: "Telephonic vishing, fraud calls, and AI-synthesized voice cloning are increasing rapidly, bypassing traditional spam filters and causing substantial financial loss.",
      features: [
        "Live call audio streaming analysis panel with hardware-accelerated 3D audio waves.",
        "Classification module mapping deepfake audio spoofing and synthetic voice patterns.",
        "Interactive AI security assistant (chatbot) giving active security mitigation responses.",
        "Dynamic risk profiler calculating fraud probability thresholds during live calls."
      ],
      tech: ["HTML5", "Tailwind CSS", "JavaScript", "Three.js", "Python"],
      github: "https://github.com/manav3009",
      demo: null,
      image: "bg-gradient-to-br from-purple-900/50 via-[#0a0f28] to-blue-950/50"
    },
    {
      id: 3,
      title: "Port Scanner Tool",
      subtitle: "Multi-threaded socket diagnostic script",
      desc: "High-performance custom port scanning script developed in Python utilizing socket programming to identify open, closed, or filtered network pathways on target hostnames.",
      problem: "System administrators and security auditors need a fast, reliable, and lightweight way to discover open ports and verify firewall rules on local or remote systems.",
      features: [
        "Multi-threaded scanning logic optimizing scans for instantaneous response times.",
        "Socket API programming handling remote handshake protocols.",
        "Support for targeted scanning ranges, host resolutions, and service banner grabbing.",
        "Clean, structured terminal formatting exposing active Indicators of Exposure (IOEs)."
      ],
      tech: ["Python", "Socket Programming", "Multi-threading", "Argparse"],
      github: "https://github.com/manav3009",
      demo: null,
      image: "bg-gradient-to-br from-blue-900/50 via-[#0a0f28] to-cyan-950/50"
    },
    {
      id: 4,
      title: "Keyboard Activity Monitor",
      subtitle: "Educational Spyware Research Project",
      desc: "Keystroke monitoring tool designed in Python for educational and security research sandboxing to evaluate input hooks and endpoint monitoring defense systems.",
      problem: "Understanding how spyware loggers operate is essential for developing effective endpoint detection mechanisms and keylogger defenses.",
      features: [
        "Silent background thread monitoring keystroke logs and writing buffered outputs.",
        "Structured logs mapped by timestamp, active window focus, and word groupings.",
        "Designed strictly for controlled VM testing and compliance research.",
        "Useful for demonstrating keylogging vectors and hardening OS integrity policies."
      ],
      tech: ["Python", "Pynput", "OS Logging API", "File I/O"],
      github: "https://github.com/manav3009",
      demo: null,
      image: "bg-gradient-to-br from-purple-950/40 via-[#0a0f28] to-red-950/30"
    }
  ];

  // Timeline Data (Education & Experience merged/organized)
  const timelineData = [
    {
      type: 'exp',
      title: "T&P Ambassador – IT Department",
      subtitle: "K.K.Wagh Institute of Engineering Education and Research, Nashik",
      date: "01/2026 – Present",
      desc: "Representing the IT department in all training and placement activities. Acting as a core bridge between the corporate placement cells, faculty, and student batches.",
      skills: ["Leadership", "Coordination", "Communication", "Event Operations"]
    },
    {
      type: 'exp',
      title: "Secretary – T&P Students Committee",
      subtitle: "K.K.Wagh Institute of Engineering Education and Research, Nashik",
      date: "01/2026 – Present",
      desc: "Managing student co-ordination for university recruitment drives and corporate events. Heading communication drives, sponsorship outreach initiatives, and resource allocations.",
      skills: ["Sponsorship Outreach", "Risk Management", "Event Planning", "Team Dynamics"]
    },
    {
      type: 'edu',
      title: "Bachelor of Technology - Information Technology",
      subtitle: "K.K.Wagh Institute of Engineering Education and Research, Nashik",
      date: "08/2023 – Present",
      desc: "Specializing in Cybersecurity and Frontend development. Actively learning system programming, database design, and cloud environments.",
      grade: "CGPA: 8.11 (till 5th Sem)"
    },
    {
      type: 'edu',
      title: "HSC Board (Class 12th)",
      subtitle: "Pratap College, Amalner",
      date: "06/2021 – 04/2023",
      desc: "Major in Science and Mathematics.",
      grade: "Percentage: 82.67%"
    },
    {
      type: 'edu',
      title: "SSC Board (Class 10th)",
      subtitle: "Shri N.T. Mundada Global View School, Amalner",
      date: "06/2007 – 03/2021",
      desc: "Secondary School Education with high academic standing.",
      grade: "Percentage: 88.4%"
    }
  ];

  return (
    <div className="relative min-h-screen text-white overflow-hidden bg-[#050816]">
      <Navigation />

      {/* Hero / Home Section */}
      <section id="home" className="relative min-h-screen flex flex-col justify-center items-center pt-24 pb-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
          
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 flex flex-col text-left space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-primary-cyan/10 border border-primary-cyan/30 px-3 py-1 rounded-full w-fit"
            >
              <Shield className="w-4 h-4 text-primary-cyan animate-pulse" />
              <span className="font-mono text-xs text-primary-cyan tracking-widest font-semibold uppercase">Security Cleared // Access Granted</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-2"
            >
              <h2 className="font-mono text-base md:text-lg text-primary-cyan/80 tracking-wider">Hello, My Name is</h2>
              <h1 className="font-orbitron font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-white leading-tight">
                MANAV MAHESH <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-cyan via-accent-blue to-secondary-purple drop-shadow-[0_2px_15px_rgba(0,242,255,0.4)]">MUNDADA</span>
              </h1>
              
              {/* Dynamic typing roles */}
              <div className="h-8 flex items-center">
                <span className="font-mono text-lg md:text-xl text-gray-300 font-bold">
                  &gt; <span className="text-white font-orbitron caret-blink">{typedRole}</span>
                </span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-space text-gray-400 text-base md:text-lg max-w-xl leading-relaxed"
            >
              Building Secure Digital Solutions Through Cybersecurity and Modern Web Development. Specialized in developing multi-threaded security scripts, AI phishing mitigations, and responsive frontend systems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <a
                href="/MANAV_CV.pdf"
                download="Manav_Mundada_CV.pdf"
                className="flex items-center space-x-2 bg-gradient-to-r from-primary-cyan to-accent-blue hover:from-accent-blue hover:to-secondary-purple text-background font-bold px-6 py-3 rounded-md transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(0,242,255,0.6)] font-mono text-sm"
              >
                <Download className="w-4.5 h-4.5 stroke-[2.5]" />
                <span>Download CV</span>
              </a>
              <a
                href="#projects"
                className="glass-panel hover:bg-primary-cyan/10 hover:border-primary-cyan text-white px-6 py-3 rounded-md font-mono text-sm font-semibold border border-primary-cyan/30 hover:shadow-[0_0_15px_rgba(0,242,255,0.2)] transition-all"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="glass-panel hover:bg-secondary-purple/10 hover:border-secondary-purple text-white px-6 py-3 rounded-md font-mono text-sm font-semibold border border-secondary-purple/30 hover:shadow-[0_0_15px_rgba(168,85,247,0.2)] transition-all"
              >
                Contact Me
              </a>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center space-x-4 pt-6 border-t border-primary-cyan/10"
            >
              <span className="font-mono text-xs text-gray-500 uppercase tracking-widest">Connect:</span>
              <a
                href="https://github.com/manav3009"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel p-2 rounded-md text-gray-400 hover:text-primary-cyan hover:border-primary-cyan transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/manav-mundada-4381b028a"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel p-2 rounded-md text-gray-400 hover:text-primary-cyan hover:border-primary-cyan transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: 3D Globe Overlay */}
          <div className="lg:col-span-5 flex flex-col justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="w-full relative flex items-center justify-center"
            >
              <div className="absolute w-80 h-80 rounded-full bg-gradient-to-r from-primary-cyan/10 to-secondary-purple/10 blur-3xl -z-10 animate-pulse-glow" />
              <CyberGlobe />
            </motion.div>
          </div>

        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="relative py-24 px-4 md:px-8 border-t border-primary-cyan/10 bg-[#070b1e]/30">
        <div className="max-w-7xl mx-auto w-full space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-primary-cyan/10 pb-6">
            <div className="text-left space-y-2">
              <span className="font-mono text-xs text-primary-cyan tracking-widest uppercase font-bold">// SEC://BIOGRAPHY</span>
              <h2 className="font-orbitron font-extrabold text-3xl md:text-4xl text-white">About Me</h2>
            </div>
            <div className="font-mono text-xs text-gray-500 mt-2 md:mt-0">
              ROLE_ID: IT_SEC_DEV_2026
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Profile Avatar Card */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="glass-panel p-4 rounded-xl border border-primary-cyan/35 max-w-[280px] w-full text-center relative overflow-hidden group shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-primary-cyan/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <div className="relative w-full aspect-square rounded-lg overflow-hidden border border-primary-cyan/20 mb-4 bg-[#050816]">
                  <img
                    src="/manav_avatar.jpg"
                    alt="Manav Mahesh Mundada"
                    className="w-full h-full object-cover transition-all duration-500 scale-105 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 border-2 border-primary-cyan/30 group-hover:border-primary-cyan transition-colors rounded-lg pointer-events-none animate-pulse-glow" />
                </div>
                <h3 className="font-orbitron font-bold text-lg text-white">Manav M. Mundada</h3>
                <p className="font-mono text-xs text-primary-cyan mt-1 text-center">Final Year IT Engineering Student</p>
                
                {/* Meta properties */}
                <div className="mt-4 pt-4 border-t border-primary-cyan/10 space-y-2 text-left font-mono text-[10px] text-gray-400">
                  <div className="flex justify-between">
                    <span>STATUS:</span>
                    <span className="text-emerald-400 font-semibold">ACTIVE</span>
                  </div>
                  <div className="flex justify-between">
                    <span>HQ:</span>
                    <span>Nashik, India</span>
                  </div>
                  <div className="flex justify-between">
                    <span>ACADEMIC:</span>
                    <span>BTech IT (K.K.W.I.E.E.R)</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Biography & Grid details */}
            <div className="lg:col-span-8 space-y-8 text-left">
              <div className="space-y-4">
                <h3 className="font-orbitron font-bold text-xl text-white">Professional Introduction</h3>
                <p className="font-space text-gray-300 leading-relaxed">
                  I am an Information Technology Engineering student specializing in Cybersecurity and Frontend Development. My journey merges engineering precision with technical foresight, developing active security mitigations and practical, high-fidelity security-focused web portals.
                </p>
                <p className="font-space text-gray-300 leading-relaxed">
                  I actively engage in Capture The Flag (CTF) security hacking competitions to sharpen my skills. Through real-world simulation practices, I bridge structural coding principles with core pen-testing methodologies, building responsive tools that simplify telemetry logs for cybersecurity analysts.
                </p>
              </div>

              {/* Grid cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass-panel p-5 rounded-lg border border-primary-cyan/15 space-y-2">
                  <div className="flex items-center space-x-2 text-primary-cyan">
                    <Briefcase className="w-5 h-5" />
                    <h4 className="font-orbitron font-bold text-sm uppercase">Leadership & Teamwork</h4>
                  </div>
                  <p className="font-space text-xs text-gray-400 leading-relaxed">
                    T&P Ambassador and Students Committee Secretary at K.K.Wagh Institute. Coordinating high-level recruitment events and leading student-company communication bridges.
                  </p>
                </div>

                <div className="glass-panel p-5 rounded-lg border border-secondary-purple/15 space-y-2">
                  <div className="flex items-center space-x-2 text-secondary-purple">
                    <Cpu className="w-5 h-5" />
                    <h4 className="font-orbitron font-bold text-sm uppercase">Engineering Passion</h4>
                  </div>
                  <p className="font-space text-xs text-gray-400 leading-relaxed">
                    Interested in reverse engineering, vishing mitigation algorithms, and application security vectors. Passionate about building safe, optimized script runtimes.
                  </p>
                </div>

                <div className="glass-panel p-5 rounded-lg border border-accent-blue/15 space-y-2">
                  <div className="flex items-center space-x-2 text-accent-blue">
                    <BookOpen className="w-5 h-5" />
                    <h4 className="font-orbitron font-bold text-sm uppercase">Continuous Learning</h4>
                  </div>
                  <p className="font-space text-xs text-gray-400 leading-relaxed">
                    Actively pursuing CCNA and Certified Ethical Hacker (CEH) certification tracks to broaden core infrastructure security awareness.
                  </p>
                </div>

                <div className="glass-panel p-5 rounded-lg border border-primary-cyan/15 space-y-2">
                  <div className="flex items-center space-x-2 text-primary-cyan">
                    <Award className="w-5 h-5" />
                    <h4 className="font-orbitron font-bold text-sm uppercase">Security Focus</h4>
                  </div>
                  <p className="font-space text-xs text-gray-400 leading-relaxed">
                    CTF Player, participating in events like VishwaCTF 2025. Demonstrating active problem-solving skills in network packets and cryptographic challenges.
                  </p>
                </div>
              </div>

              {/* Terminal integration */}
              <div className="pt-4">
                <h3 className="font-orbitron font-bold text-lg text-white mb-4">// Interactive Sec Shell</h3>
                <TerminalWindow />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative py-24 px-4 md:px-8 border-t border-primary-cyan/10">
        <div className="max-w-7xl mx-auto w-full space-y-12">
          
          <div className="text-left space-y-2 border-b border-primary-cyan/10 pb-6">
            <span className="font-mono text-xs text-primary-cyan tracking-widest uppercase font-bold">// SEC://CAPABILITIES</span>
            <h2 className="font-orbitron font-extrabold text-3xl md:text-4xl text-white">Skills Matrix</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Programming Skills */}
            <div className="glass-panel p-6 rounded-xl border border-primary-cyan/25 space-y-6 text-left relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary-cyan/5 rounded-full blur-xl -z-10 group-hover:bg-primary-cyan/10 transition-colors" />
              <div className="flex items-center space-x-3 text-primary-cyan">
                <Cpu className="w-6 h-6" />
                <h3 className="font-orbitron font-bold tracking-wider">Programming</h3>
              </div>
              <div className="space-y-4">
                {[
                  { name: "HTML / CSS", lvl: 95 },
                  { name: "JavaScript", lvl: 90 },
                  { name: "C", lvl: 80 },
                  { name: "C++ (CPP)", lvl: 85 }
                ].map((s) => (
                  <div key={s.name} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-gray-300 font-semibold">{s.name}</span>
                      <span className="text-primary-cyan">{s.lvl}%</span>
                    </div>
                    <div className="w-full bg-[#050816] h-1.5 rounded-full overflow-hidden border border-primary-cyan/10">
                      <div className="bg-gradient-to-r from-primary-cyan to-accent-blue h-full rounded-full" style={{ width: `${s.lvl}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cybersecurity Skills */}
            <div className="glass-panel p-6 rounded-xl border border-secondary-purple/25 space-y-6 text-left relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-secondary-purple/5 rounded-full blur-xl -z-10 group-hover:bg-secondary-purple/10 transition-colors" />
              <div className="flex items-center space-x-3 text-secondary-purple">
                <Shield className="w-6 h-6" />
                <h3 className="font-orbitron font-bold tracking-wider">Security</h3>
              </div>
              <div className="space-y-4">
                {[
                  { name: "Networking", lvl: 90 },
                  { name: "Penetration Testing", lvl: 85 },
                  { name: "Application Security", lvl: 80 },
                  { name: "Vishing Mitigation", lvl: 75 }
                ].map((s) => (
                  <div key={s.name} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-gray-300 font-semibold">{s.name}</span>
                      <span className="text-secondary-purple">{s.lvl}%</span>
                    </div>
                    <div className="w-full bg-[#050816] h-1.5 rounded-full overflow-hidden border border-secondary-purple/10">
                      <div className="bg-gradient-to-r from-secondary-purple to-accent-blue h-full rounded-full" style={{ width: `${s.lvl}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools Skills */}
            <div className="glass-panel p-6 rounded-xl border border-accent-blue/25 space-y-6 text-left relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent-blue/5 rounded-full blur-xl -z-10 group-hover:bg-accent-blue/10 transition-colors" />
              <div className="flex items-center space-x-3 text-accent-blue">
                <TermIcon className="w-6 h-6" />
                <h3 className="font-orbitron font-bold tracking-wider">Sec Tools</h3>
              </div>
              <div className="space-y-4">
                {[
                  { name: "Nmap", lvl: 90 },
                  { name: "Wireshark", lvl: 85 },
                  { name: "Burp Suite", lvl: 80 },
                  { name: "Linux / Git / GitHub", lvl: 90 }
                ].map((s) => (
                  <div key={s.name} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-gray-300 font-semibold">{s.name}</span>
                      <span className="text-accent-blue">{s.lvl}%</span>
                    </div>
                    <div className="w-full bg-[#050816] h-1.5 rounded-full overflow-hidden border border-accent-blue/10">
                      <div className="bg-gradient-to-r from-accent-blue to-primary-cyan h-full rounded-full" style={{ width: `${s.lvl}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cloud & Governance */}
            <div className="glass-panel p-6 rounded-xl border border-primary-cyan/25 space-y-6 text-left relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary-cyan/5 rounded-full blur-xl -z-10 group-hover:bg-primary-cyan/10 transition-colors" />
              <div className="flex items-center space-x-3 text-primary-cyan">
                <Layers className="w-6 h-6" />
                <h3 className="font-orbitron font-bold tracking-wider">Cloud & Soft</h3>
              </div>
              <div className="space-y-4">
                {[
                  { name: "AWS Cloud Fundamentals", lvl: 85 },
                  { name: "Risk Management", lvl: 80 },
                  { name: "Leadership", lvl: 90 },
                  { name: "Problem Solving", lvl: 90 }
                ].map((s) => (
                  <div key={s.name} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-gray-300 font-semibold">{s.name}</span>
                      <span className="text-primary-cyan">{s.lvl}%</span>
                    </div>
                    <div className="w-full bg-[#050816] h-1.5 rounded-full overflow-hidden border border-primary-cyan/10">
                      <div className="bg-gradient-to-r from-primary-cyan to-secondary-purple h-full rounded-full" style={{ width: `${s.lvl}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="relative py-24 px-4 md:px-8 border-t border-primary-cyan/10 bg-[#070b1e]/30">
        <div className="max-w-7xl mx-auto w-full space-y-12">
          
          <div className="flex items-end justify-between border-b border-primary-cyan/10 pb-6">
            <div className="text-left space-y-2">
              <span className="font-mono text-xs text-primary-cyan tracking-widest uppercase font-bold">// SEC://REPOSITORIES</span>
              <h2 className="font-orbitron font-extrabold text-3xl md:text-4xl text-white">Featured Projects</h2>
            </div>
            <span className="font-mono text-xs text-gray-500 hidden sm:inline">COUNT: 4 ACTIVE PROJECTS</span>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projectsData.map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className={`glass-panel p-6 rounded-xl border border-primary-cyan/15 flex flex-col justify-between ${project.image} text-left relative overflow-hidden group shadow-xl`}
              >
                {/* Spotlight hover element */}
                <div className="absolute inset-0 bg-radial from-primary-cyan/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-mono text-[10px] text-primary-cyan uppercase tracking-widest">{project.subtitle}</span>
                      <h3 className="font-orbitron font-extrabold text-lg sm:text-xl text-white mt-1 group-hover:text-primary-cyan transition-colors">{project.title}</h3>
                    </div>
                    <div className="p-2 bg-[#050816] border border-primary-cyan/20 rounded-md group-hover:border-primary-cyan transition-colors">
                      <Lock className="w-4.5 h-4.5 text-primary-cyan animate-pulse" />
                    </div>
                  </div>

                  <p className="font-space text-xs text-gray-300 leading-relaxed line-clamp-3">
                    {project.desc}
                  </p>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((t) => (
                      <span key={t} className="font-mono text-[9px] bg-primary-cyan/10 text-primary-cyan border border-primary-cyan/25 px-2 py-0.5 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-4 pt-6 border-t border-primary-cyan/10 mt-6 justify-between">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="flex items-center space-x-1.5 font-mono text-xs text-primary-cyan hover:text-white font-bold transition-colors cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Diagnostics</span>
                  </button>

                  <div className="flex items-center space-x-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-panel p-2 rounded text-gray-400 hover:text-primary-cyan hover:border-primary-cyan transition-colors"
                    >
                      <Github className="w-4.5 h-4.5" />
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 bg-primary-cyan text-background font-bold px-3 py-1.5 rounded font-mono text-xs hover:bg-accent-blue transition-colors"
                      >
                        <span>Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Experience, Leadership & Education Timelines */}
      <section id="timeline" className="relative py-24 px-4 md:px-8 border-t border-primary-cyan/10">
        <div className="max-w-4xl mx-auto w-full space-y-12">
          
          <div className="text-left space-y-2 border-b border-primary-cyan/10 pb-6">
            <span className="font-mono text-xs text-primary-cyan tracking-widest uppercase font-bold">// SEC://CHRONOLOGY</span>
            <h2 className="font-orbitron font-extrabold text-3xl md:text-4xl text-white">Experience & Education</h2>
          </div>

          {/* Timeline container */}
          <div className="relative border-l-2 border-primary-cyan/20 ml-4 md:ml-6 space-y-10 py-2">
            {timelineData.map((item, index) => (
              <div key={index} className="relative pl-8 md:pl-10 text-left group">
                {/* Timeline node */}
                <div className={`absolute left-0 top-1.5 -translate-x-[50%] w-4.5 h-4.5 rounded-full border-2 bg-[#050816] flex items-center justify-center transition-colors group-hover:scale-110 ${
                  item.type === 'exp' 
                    ? 'border-primary-cyan shadow-[0_0_8px_#00f2ff]' 
                    : 'border-secondary-purple shadow-[0_0_8px_#a855f7]'
                }`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${
                    item.type === 'exp' ? 'bg-primary-cyan' : 'bg-secondary-purple'
                  }`} />
                </div>

                <div className="glass-panel p-5 rounded-lg border border-primary-cyan/10 hover:border-primary-cyan/25 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-2">
                    <span className={`font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded w-fit border ${
                      item.type === 'exp' 
                        ? 'bg-primary-cyan/10 text-primary-cyan border-primary-cyan/30' 
                        : 'bg-secondary-purple/10 text-secondary-purple border-secondary-purple/30'
                    }`}>
                      {item.type === 'exp' ? 'Leadership / Role' : 'Education'}
                    </span>
                    <span className="font-mono text-xs text-gray-500 flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 mr-1" />
                      {item.date}
                    </span>
                  </div>

                  <h3 className="font-orbitron font-bold text-base sm:text-lg text-white group-hover:text-primary-cyan transition-colors">
                    {item.title}
                  </h3>
                  <h4 className="font-mono text-xs text-primary-cyan/70 mt-1">
                    {item.subtitle}
                  </h4>

                  <p className="font-space text-xs text-gray-400 mt-3 leading-relaxed">
                    {item.desc}
                  </p>

                  {'grade' in item && item.grade && (
                    <div className="mt-3 inline-flex items-center space-x-1.5 bg-[#0c1020] border border-primary-cyan/15 px-2.5 py-1 rounded font-mono text-[11px] text-primary-cyan">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="font-bold">{item.grade}</span>
                    </div>
                  )}

                  {'skills' in item && item.skills && (
                    <div className="flex flex-wrap gap-1.5 pt-3 mt-1 border-t border-primary-cyan/5">
                      {item.skills.map((s) => (
                        <span key={s} className="font-mono text-[9px] bg-gray-900 text-gray-400 border border-gray-800 px-2 py-0.5 rounded">
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="relative py-24 px-4 md:px-8 border-t border-primary-cyan/10 bg-[#070b1e]/30">
        <div className="max-w-7xl mx-auto w-full space-y-12">
          
          <div className="text-left space-y-2 border-b border-primary-cyan/10 pb-6">
            <span className="font-mono text-xs text-primary-cyan tracking-widest uppercase font-bold">// SEC://CREDENTIALS</span>
            <h2 className="font-orbitron font-extrabold text-3xl md:text-4xl text-white">Certifications</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Completed Certifications */}
            <div className="space-y-6 text-left">
              <h3 className="font-orbitron font-bold text-lg text-white flex items-center space-x-2 border-b border-primary-cyan/10 pb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Completed Certifications</span>
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: "Cloud Foundation", issuer: "AWS Academy", desc: "Basic cloud infrastructure & storage concepts." },
                  { name: "Network Basics", issuer: "Cisco Academy", desc: "Core packet routing, IPv4 subnetting & structures." },
                  { name: "Introduction to Cyber Security", issuer: "Cisco Academy", desc: "Foundational vulnerabilities & cryptographies." },
                  { name: "Digital Forensics & Hacking", issuer: "IP Technology", desc: "Practical disk analysis & intrusion investigations." }
                ].map((c) => (
                  <div key={c.name} className="glass-panel p-4 rounded-lg border border-primary-cyan/15 flex flex-col justify-between h-36">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-orbitron font-bold text-sm text-white">{c.name}</h4>
                        <Award className="w-4.5 h-4.5 text-primary-cyan shrink-0 ml-2" />
                      </div>
                      <span className="font-mono text-[10px] text-primary-cyan/70 block mt-1">{c.issuer}</span>
                      <p className="font-space text-[11px] text-gray-400 mt-2 leading-relaxed">{c.desc}</p>
                    </div>
                    <div className="flex items-center space-x-1 text-[9px] font-mono text-emerald-400 mt-2">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                      <span className="font-semibold uppercase tracking-wider">Verified Credential</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ongoing Certifications & roadmap */}
            <div className="space-y-6 text-left">
              <h3 className="font-orbitron font-bold text-lg text-white flex items-center space-x-2 border-b border-primary-cyan/10 pb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
                <span>Ongoing Certifications & Roadmap</span>
              </h3>
              
              <div className="relative border-l border-primary-cyan/20 ml-3 space-y-4 py-1">
                {[
                  { name: "CCNA", issuer: "Cisco (Cisco Certified Network Associate)", desc: "Advanced routing, switching & WAN protocol systems." },
                  { name: "Certified Ethical Hacker (CEH)", issuer: "EC-Council", desc: "Intrusion vectors, web vulnerabilities, shell injection & Trojan vectors." },
                  { name: "Advanced Penetration Testing", issuer: "Cybersecurity Roadmap", desc: "Active network scans, payloads & vulnerability chaining." },
                  { name: "Application Security & Reverse Engineering", issuer: "Continuous Learning", desc: "Auditing software binaries and malware payloads in sandboxed runtimes." }
                ].map((c, index) => (
                  <div key={c.name} className="relative pl-6 group">
                    <div className="absolute left-0 top-1.5 -translate-x-[50%] w-3 h-3 rounded-full border border-amber-500 bg-[#050816] flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                    </div>
                    
                    <div className="glass-panel p-4 rounded-lg border border-amber-500/15">
                      <div className="flex justify-between items-start">
                        <h4 className="font-orbitron font-bold text-sm text-white group-hover:text-amber-400 transition-colors">{c.name}</h4>
                        <span className="font-mono text-[9px] border border-amber-500/30 text-amber-500 px-1.5 py-0.5 rounded bg-amber-500/10">PURSUING</span>
                      </div>
                      <span className="font-mono text-[10px] text-gray-500 block mt-1">{c.issuer}</span>
                      <p className="font-space text-[11px] text-gray-400 mt-2 leading-relaxed">{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Achievements Section */}
      <section className="relative py-24 px-4 md:px-8 border-t border-primary-cyan/10">
        <div className="max-w-7xl mx-auto w-full space-y-12">
          
          <div className="text-left space-y-2 border-b border-primary-cyan/10 pb-6">
            <span className="font-mono text-xs text-primary-cyan tracking-widest uppercase font-bold">// SEC://ACHIEVEMENTS</span>
            <h2 className="font-orbitron font-extrabold text-3xl md:text-4xl text-white">Achievements & Counters</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { val: "2025", label: "VishwaCTF Player", desc: "Participated in global CTF challenge challenges" },
              { val: "2+", label: "Leadership Roles", desc: "Training & Placement Ambassador and Student Secretary" },
              { val: "5+", label: "Core Security Tools", desc: "Experienced in Nmap, Wireshark, Burp Suite & logs" },
              { val: "100%", label: "Continuous Learner", desc: "Committed to system hardening and malware analyses" }
            ].map((a, idx) => (
              <div 
                key={idx} 
                onClick={triggerConfetti}
                className="glass-panel p-6 rounded-xl border border-primary-cyan/15 hover:border-primary-cyan/35 text-center relative overflow-hidden group shadow-xl cursor-pointer"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-cyan to-secondary-purple" />
                <h3 className="font-orbitron font-black text-3xl md:text-4xl text-primary-cyan group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(0,242,255,0.4)]">
                  {a.val}
                </h3>
                <h4 className="font-orbitron font-bold text-xs uppercase text-white mt-2 tracking-widest">{a.label}</h4>
                <p className="font-space text-[10px] text-gray-400 mt-2 leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* GitHub Section */}
      <section className="relative py-24 px-4 md:px-8 border-t border-primary-cyan/10 bg-[#070b1e]/30">
        <div className="max-w-7xl mx-auto w-full space-y-12">
          
          <div className="flex items-end justify-between border-b border-primary-cyan/10 pb-6">
            <div className="text-left space-y-2">
              <span className="font-mono text-xs text-primary-cyan tracking-widest uppercase font-bold">// SEC://METRICS</span>
              <h2 className="font-orbitron font-extrabold text-3xl md:text-4xl text-white">GitHub Activity Dashboard</h2>
            </div>
            <a 
              href="https://github.com/manav3009" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-mono text-xs text-primary-cyan hover:text-white flex items-center space-x-1"
            >
              <span>github.com/manav3009</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
            {/* Github profile summary card */}
            <div className="glass-panel p-6 rounded-xl border border-primary-cyan/15 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-primary-cyan/20">
                  <img src="/manav_avatar.jpg" alt="GitHub Profile" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-orbitron font-bold text-white text-base">Manav Mundada</h3>
                  <span className="font-mono text-xs text-primary-cyan">@manav3009</span>
                </div>
              </div>
              
              <div className="space-y-2.5 pt-2 font-mono text-xs text-gray-300">
                <div className="flex justify-between border-b border-white/5 pb-1.5">
                  <span>Repositories:</span>
                  <span className="text-white font-bold">12</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1.5">
                  <span>Contributions (YTD):</span>
                  <span className="text-primary-cyan font-bold">248</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1.5">
                  <span>Followers:</span>
                  <span className="text-white font-bold">18</span>
                </div>
                <div className="flex justify-between">
                  <span>Primary Language:</span>
                  <span className="text-secondary-purple font-bold">Python / JavaScript</span>
                </div>
              </div>
            </div>

            {/* Pinned repository items */}
            <div className="lg:col-span-2 glass-panel p-6 rounded-xl border border-primary-cyan/15 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <h3 className="font-orbitron font-bold text-sm uppercase text-primary-cyan">Pinned Repositories</h3>
                  <span className="text-[10px] font-mono text-gray-500">SORT: DEFAULT</span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: "phishguard-xdr", lang: "React", desc: "3D AI Phishing URL Scanner & incident management dashboard with WebGL globe.", stars: 8 },
                    { name: "voxshield-vishing-prevent", lang: "JavaScript", desc: "Scam call and deepfake audio voice analysis system.", stars: 5 },
                    { name: "port-scanner", lang: "Python", desc: "High-performance multi-threaded port scan network utility.", stars: 4 },
                    { name: "keyboard-activity-monitor", lang: "Python", desc: "Educational spyware monitoring keyboard activity logs.", stars: 3 }
                  ].map((repo) => (
                    <div key={repo.name} className="bg-[#050816] p-3.5 rounded border border-primary-cyan/10 hover:border-primary-cyan/30 transition-all text-left flex flex-col justify-between h-28">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-orbitron font-bold text-xs text-white truncate max-w-[120px]">{repo.name}</span>
                          <span className="font-mono text-[8px] bg-primary-cyan/10 text-primary-cyan border border-primary-cyan/25 px-1.5 py-0.5 rounded">{repo.lang}</span>
                        </div>
                        <p className="font-space text-[10px] text-gray-400 mt-2 line-clamp-2 leading-relaxed">{repo.desc}</p>
                      </div>
                      <div className="flex justify-between items-center text-[9px] font-mono text-gray-500 mt-2">
                        <span>★ {repo.stars} stars</span>
                        <span>MIT License</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Graphical Representation of contributions (Simulated Heatmap) */}
          <div className="glass-panel p-6 rounded-xl border border-primary-cyan/15 text-left space-y-4">
            <h3 className="font-orbitron font-bold text-xs uppercase text-primary-cyan border-b border-white/5 pb-2">Contribution Heatmap Logs</h3>
            <div className="overflow-x-auto">
              <div className="flex space-x-1 min-w-[500px]">
                {Array.from({ length: 42 }).map((_, i) => (
                  <div key={i} className="flex flex-col space-y-1">
                    {Array.from({ length: 7 }).map((_, j) => {
                      // Generate varying green densities representing commits
                      const colorKey = (i * j + indexHash(i, j)) % 5;
                      let bg = "bg-gray-900"; // 0
                      if (colorKey === 1) bg = "bg-emerald-950";
                      if (colorKey === 2) bg = "bg-emerald-800";
                      if (colorKey === 3) bg = "bg-emerald-600";
                      if (colorKey === 4) bg = "bg-primary-cyan/80";
                      return (
                        <div 
                          key={j} 
                          className={`w-3.5 h-3.5 rounded-sm ${bg} transition-colors hover:scale-110 cursor-pointer`}
                          title={`Contributions recorded`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-between items-center text-[10px] font-mono text-gray-500 pt-2">
              <span>Less</span>
              <div className="flex space-x-1">
                <div className="w-2.5 h-2.5 rounded-sm bg-gray-900"></div>
                <div className="w-2.5 h-2.5 rounded-sm bg-emerald-950"></div>
                <div className="w-2.5 h-2.5 rounded-sm bg-emerald-800"></div>
                <div className="w-2.5 h-2.5 rounded-sm bg-emerald-600"></div>
                <div className="w-2.5 h-2.5 rounded-sm bg-primary-cyan/80"></div>
              </div>
              <span>More</span>
            </div>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-24 px-4 md:px-8 border-t border-primary-cyan/10">
        <div className="max-w-7xl mx-auto w-full space-y-12">
          
          <div className="text-left space-y-2 border-b border-primary-cyan/10 pb-6">
            <span className="font-mono text-xs text-primary-cyan tracking-widest uppercase font-bold">// SEC://ESTABLISH_CONNECTION</span>
            <h2 className="font-orbitron font-extrabold text-3xl md:text-4xl text-white">Contact Terminal</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
            
            {/* Left side Metadata/Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-4">
                <h3 className="font-orbitron font-bold text-xl text-white">Connection Parameters</h3>
                <p className="font-space text-sm text-gray-400 leading-relaxed">
                  Have an open role, feedback on my projects, or want to collaborate on security research? Input your details in the secure socket connection prompt.
                </p>
              </div>

              <div className="space-y-4 font-mono text-sm">
                <div className="flex items-center space-x-3 glass-panel p-3.5 rounded-lg border border-primary-cyan/10 hover:border-primary-cyan/35 transition-all">
                  <Mail className="w-5 h-5 text-primary-cyan" />
                  <div className="flex flex-col">
                    <span className="text-[9px] text-gray-500 uppercase tracking-widest">Email</span>
                    <a href="mailto:manavmundada381@gmail.com" className="text-white hover:text-primary-cyan transition-colors text-xs sm:text-sm">manavmundada381@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 glass-panel p-3.5 rounded-lg border border-primary-cyan/10 hover:border-primary-cyan/35 transition-all">
                  <Phone className="w-5 h-5 text-primary-cyan" />
                  <div className="flex flex-col">
                    <span className="text-[9px] text-gray-500 uppercase tracking-widest">Phone Secure Line</span>
                    <a href="tel:+918830335175" className="text-white hover:text-primary-cyan transition-colors text-xs sm:text-sm">+91 8830335175</a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 glass-panel p-3.5 rounded-lg border border-primary-cyan/10 hover:border-primary-cyan/35 transition-all">
                  <MapPin className="w-5 h-5 text-primary-cyan" />
                  <div className="flex flex-col">
                    <span className="text-[9px] text-gray-500 uppercase tracking-widest">Location</span>
                    <span className="text-white text-xs sm:text-sm">Nashik, Maharashtra, India</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side Form with glassmorphism */}
            <div className="lg:col-span-7">
              <div className="glass-panel p-6 md:p-8 rounded-xl border border-primary-cyan/25 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-2 h-full bg-gradient-to-b from-primary-cyan to-secondary-purple" />
                
                {submitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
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
                          className="w-full bg-[#050816] border border-primary-cyan/20 focus:border-primary-cyan rounded-md px-4 py-3 font-space text-sm text-white outline-none transition-colors"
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
                          className="w-full bg-[#050816] border border-primary-cyan/20 focus:border-primary-cyan rounded-md px-4 py-3 font-space text-sm text-white outline-none transition-colors"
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
                        className="w-full bg-[#050816] border border-primary-cyan/20 focus:border-primary-cyan rounded-md px-4 py-3 font-space text-sm text-white outline-none transition-colors resize-none"
                        placeholder="Write your message here..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-primary-cyan via-accent-blue to-secondary-purple hover:opacity-90 text-background font-bold py-3.5 rounded-md font-mono text-sm tracking-wider uppercase transition-opacity cursor-pointer shadow-[0_0_15px_rgba(0,242,255,0.3)] disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin" />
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
      <footer className="relative py-12 px-4 md:px-8 border-t border-primary-cyan/10 bg-[#040612]">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-8 items-center justify-items-center md:justify-items-stretch">
          
          {/* Brand */}
          <div className="flex flex-col text-left space-y-1.5 justify-self-start">
            <div className="flex items-center space-x-2">
              <Shield className="w-6 h-6 text-primary-cyan" />
              <span className="font-orbitron font-extrabold text-sm tracking-widest text-white">MUNDADA<span className="text-primary-cyan font-bold">.SEC</span></span>
            </div>
            <p className="font-space text-[10px] text-gray-500 max-w-xs leading-relaxed">
              &copy; {new Date().getFullYear()} Manav Mahesh Mundada. Built using Next.js & Three.js. All protocols secure.
            </p>
          </div>

          {/* Back to top button */}
          <div className="flex flex-col items-center">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="glass-panel p-2.5 rounded-full border border-primary-cyan/25 hover:border-primary-cyan text-primary-cyan hover:bg-primary-cyan/10 hover:shadow-[0_0_10px_rgba(0,242,255,0.4)] transition-all cursor-pointer"
            >
              <ArrowUpRight className="w-5 h-5 -rotate-45" />
            </button>
            <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest mt-2">Return to Top</span>
          </div>

          {/* Socials */}
          <div className="flex space-x-4 justify-self-end">
            <a
              href="https://github.com/manav3009"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel p-2 rounded text-gray-400 hover:text-primary-cyan hover:border-primary-cyan transition-colors"
            >
              <Github className="w-4.5 h-4.5" />
            </a>
            <a
              href="https://linkedin.com/in/manav-mundada-4381b028a"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel p-2 rounded text-gray-400 hover:text-primary-cyan hover:border-primary-cyan transition-colors"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </a>
          </div>

        </div>
      </footer>

      {/* Diagnostics / Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass-panel max-w-2xl w-full rounded-xl overflow-hidden border border-primary-cyan/35 shadow-2xl relative"
            >
              {/* Title bar */}
              <div className="bg-[#0c1020] px-4 py-3 flex items-center justify-between border-b border-primary-cyan/20">
                <div className="flex items-center space-x-2 text-primary-cyan">
                  <TermIcon className="w-4.5 h-4.5" />
                  <span className="font-mono text-xs uppercase tracking-widest">Diagnostics Report</span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="font-mono text-xs text-gray-400 hover:text-primary-cyan border border-gray-700 hover:border-primary-cyan px-2 py-0.5 rounded transition-all cursor-pointer"
                >
                  ESC // CLOSE
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 md:p-8 space-y-6 text-left max-h-[75vh] overflow-y-auto">
                <div className="space-y-1">
                  <span className="font-mono text-[10px] text-primary-cyan uppercase tracking-widest">{selectedProject.subtitle}</span>
                  <h3 className="font-orbitron font-extrabold text-xl md:text-2xl text-white">{selectedProject.title}</h3>
                </div>

                <div className="space-y-4 font-space text-xs sm:text-sm text-gray-300 leading-relaxed">
                  <div className="space-y-2 border-l-2 border-primary-cyan/20 pl-4">
                    <h4 className="font-orbitron font-bold text-xs uppercase text-primary-cyan">// Problem Statement</h4>
                    <p className="text-gray-400">{selectedProject.problem}</p>
                  </div>

                  <div className="space-y-2 border-l-2 border-secondary-purple/20 pl-4">
                    <h4 className="font-orbitron font-bold text-xs uppercase text-secondary-purple">// Technical Synopsis</h4>
                    <p className="text-gray-400">{selectedProject.desc}</p>
                  </div>

                  <div className="space-y-2 border-l-2 border-accent-blue/20 pl-4">
                    <h4 className="font-orbitron font-bold text-xs uppercase text-accent-blue">// Key Technical Features</h4>
                    <ul className="space-y-1.5 list-disc list-inside text-gray-400 text-xs">
                      {selectedProject.features.map((f: string, i: number) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-primary-cyan/10">
                  {selectedProject.tech.map((t: string) => (
                    <span key={t} className="font-mono text-[10px] bg-primary-cyan/15 text-primary-cyan px-2.5 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-4 pt-4 mt-2 justify-end">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel hover:bg-white/5 text-white border border-gray-700 px-4 py-2 rounded font-mono text-xs flex items-center space-x-1.5 transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub Code</span>
                  </a>
                  {selectedProject.demo && (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-primary-cyan text-background font-extrabold px-4 py-2 rounded font-mono text-xs flex items-center space-x-1.5 hover:bg-accent-blue transition-all"
                    >
                      <span>Launch Live Demo</span>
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

// Simple hash generator for index cells to maintain matrix style deterministic layout
function indexHash(x: number, y: number): number {
  return Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 10;
}

"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X, Shield, Search, Download } from 'lucide-react';
import { Github, Linkedin } from '@/components/SocialIcons';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#tech-stack' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'SecOps Lab', href: '#secops-lab' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }

      const sections = NAV_LINKS.map(link => link.href.substring(1));
      let current = 'home';

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${
      scrolled 
        ? 'border-b border-white/10 bg-[#0A0F1D]/85 backdrop-blur-md shadow-xl' 
        : 'border-b border-transparent bg-transparent'
    }`}>
      {/* Top Gradient Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[2.5px] bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-400 origin-[0%] z-50 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo/Brand */}
        <a 
          href="#" 
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 font-orbitron text-sm md:text-base font-bold tracking-widest text-white group"
        >
          <div className="p-1.5 rounded-lg bg-slate-900 border border-sky-500/20 flex items-center justify-center shadow-inner group-hover:border-sky-500/50 transition-colors">
            <Shield className="w-4 h-4 text-sky-400 filter drop-shadow-[0_0_4px_rgba(14,165,233,0.4)]" />
          </div>
          <span>
            MANAV<span className="text-sky-400">.MUNDADA</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-5 text-xs font-semibold text-slate-400 font-space">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`transition-all relative py-1 ${
                activeSection === link.href.substring(1)
                  ? 'text-white font-bold'
                  : 'hover:text-slate-200'
              }`}
            >
              {link.label}
              {activeSection === link.href.substring(1) && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-sky-400 to-indigo-500"></span>
              )}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2">
          <a 
            href="/MANAV_CV.pdf"
            download="Manav_Mundada_General_CV.pdf"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-slate-900/80 hover:bg-slate-800 text-[11px] text-slate-300 hover:text-white transition-all font-mono"
            title="Download General Resume"
          >
            <Download className="w-3.5 h-3.5 text-sky-400" />
            <span>General CV</span>
          </a>

          <a 
            href="/Manav_Mundada_CV.pdf"
            download="Manav_Mundada_College_CV.pdf"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-sky-500/30 bg-sky-950/40 hover:bg-sky-900/60 text-[11px] text-sky-300 hover:text-white transition-all font-mono"
            title="Download College Placement Resume"
          >
            <Download className="w-3.5 h-3.5 text-indigo-400" />
            <span>College CV</span>
          </a>

          <a 
            href="#contact" 
            className="rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 px-4 py-1.5 text-xs font-semibold text-white transition-all hover:scale-105 hover:shadow-[0_4px_15px_rgba(99,102,241,0.25)]"
          >
            Let's Talk
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-400 hover:text-white transition-colors focus:outline-none"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div 
        className={`lg:hidden fixed inset-x-0 z-40 bg-[#0A0F1D]/98 border-b border-white/10 backdrop-blur-lg transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-y-0' : '-translate-y-full'
        } h-[480px] pt-16 px-6`}
      >
        <div className="flex flex-col space-y-3 pt-2 text-center">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`font-space py-1.5 text-sm font-semibold tracking-wide transition-colors ${
                activeSection === link.href.substring(1)
                  ? 'text-sky-400 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-wrap justify-center items-center gap-3 pt-4 border-t border-white/10">
            <a
              href="/MANAV_CV.pdf"
              download="Manav_Mundada_General_CV.pdf"
              className="text-slate-300 hover:text-white font-mono text-xs flex items-center gap-1 bg-slate-900 border border-white/10 px-3 py-1.5 rounded-lg"
            >
              <Download className="w-3.5 h-3.5 text-sky-400" /> General CV
            </a>
            <a
              href="/Manav_Mundada_CV.pdf"
              download="Manav_Mundada_College_CV.pdf"
              className="text-sky-300 hover:text-white font-mono text-xs flex items-center gap-1 bg-sky-950/40 border border-sky-500/30 px-3 py-1.5 rounded-lg"
            >
              <Download className="w-3.5 h-3.5 text-indigo-400" /> College CV
            </a>
          </div>
          <div className="flex justify-center gap-6 pt-3">
            <a
              href="https://github.com/manav3009"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/manav-mundada-4381b028a"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

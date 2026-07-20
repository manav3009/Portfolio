"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X, Shield, Search } from 'lucide-react';
import { Github, Linkedin } from '@/components/SocialIcons';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Tech Stack', href: '#tech-stack' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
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
      // Set scrolled state
      setScrolled(window.scrollY > 40);

      // Calculate scroll progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }

      // Track active section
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
        ? 'border-b border-white/5 bg-[#0A0F1D]/75 backdrop-blur-md shadow-lg' 
        : 'border-b border-transparent bg-transparent'
    }`}>
      {/* Top Gradient Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[2.5px] bg-gradient-to-r from-sky-500 to-indigo-500 origin-[0%] z-50 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo/Brand - Corporate Geometric Style */}
        <a 
          href="#" 
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 font-orbitron text-sm md:text-base font-bold tracking-widest text-white group"
        >
          <div className="p-1.5 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-center shadow-inner group-hover:border-sky-500/30 transition-colors">
            <Shield className="w-4 h-4 text-sky-400 filter drop-shadow-[0_0_4px_rgba(14,165,233,0.3)]" />
          </div>
          <span>
            MANAV<span className="text-sky-400">.MUNDADA</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs lg:text-sm font-semibold text-slate-400 font-space">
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

        {/* Actions (Mock Search + Let's Talk CTA) */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => alert("Search functionality active on production shell via prompt command 'help'!")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/5 bg-slate-900/60 hover:bg-slate-800 text-[11px] text-slate-400 hover:text-white transition-all cursor-pointer font-space"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search</span>
            <kbd className="text-[9px] opacity-60 bg-slate-950 px-1 py-0.5 rounded font-mono border border-white/10">⌘K</kbd>
          </button>

          <a 
            href="#contact" 
            className="rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 px-5 py-2 text-xs font-semibold text-white transition-all hover:scale-105 hover:shadow-[0_4px_15px_rgba(99,102,241,0.25)]"
          >
            Let's Talk
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center">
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
        className={`md:hidden fixed inset-x-0 z-40 bg-[#0A0F1D]/98 border-b border-white/5 backdrop-blur-lg transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-y-0' : '-translate-y-full'
        } h-[420px] pt-16 px-6`}
      >
        <div className="flex flex-col space-y-4 pt-4 text-center">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`font-space py-2 text-base font-semibold tracking-wide transition-colors ${
                activeSection === link.href.substring(1)
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="flex justify-center gap-6 pt-6 border-t border-white/5">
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

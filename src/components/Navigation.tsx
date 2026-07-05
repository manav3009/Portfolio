"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X, Shield, Terminal } from 'lucide-react';
import { Github, Linkedin } from '@/components/SocialIcons';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Simple intersection tracker
      const sections = NAV_LINKS.map(link => link.href.substring(1));
      let current = 'home';
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If section is close to the top of screen
          if (rect.top <= 120) {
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
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'py-3 bg-[#050816]/80 backdrop-blur-md border-b border-primary-cyan/15 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' 
        : 'py-5 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo with cyberpunk brand */}
          <div className="flex items-center space-x-2 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Shield className="w-8 h-8 text-primary-cyan group-hover:rotate-[360deg] transition-transform duration-700 filter drop-shadow-[0_0_8px_rgba(0,242,255,0.6)]" />
            <div className="flex flex-col text-left">
              <span className="font-orbitron font-extrabold text-sm sm:text-base tracking-widest text-white group-hover:text-primary-cyan transition-colors">
                MUNDADA<span className="text-primary-cyan font-bold">.SEC</span>
              </span>
              <span className="text-[8px] font-mono text-primary-cyan/60 uppercase tracking-widest leading-none">
                Cybersecurity Portfolio
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`font-mono text-sm font-semibold tracking-wider transition-colors relative py-1 ${
                    activeSection === link.href.substring(1)
                      ? 'text-primary-cyan'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {link.label}
                  {activeSection === link.href.substring(1) && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary-cyan to-secondary-purple shadow-[0_0_8px_#00f2ff]"></span>
                  )}
                </a>
              ))}
            </div>

            {/* Quick action buttons */}
            <div className="flex items-center space-x-4 border-l border-primary-cyan/20 pl-6">
              <a
                href="https://github.com/manav3009"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-cyan transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/manav-mundada-4381b028a"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-cyan transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#contact"
                className="glass-panel px-4 py-2 rounded-md font-mono text-xs text-primary-cyan font-semibold border border-primary-cyan/35 hover:bg-primary-cyan/10 hover:border-primary-cyan hover:shadow-[0_0_12px_rgba(0,242,255,0.3)] transition-all"
              >
                Access Shell
              </a>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center space-x-4">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-primary-cyan transition-colors focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Menu Drawer */}
      <div className={`md:hidden fixed inset-0 z-40 bg-[#050816]/95 border-b border-primary-cyan/20 backdrop-blur-lg transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-y-0' : '-translate-y-full'
      } h-[380px] pt-20 px-4`}>
        <div className="flex flex-col space-y-4 text-center">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`font-mono py-2 text-lg font-semibold tracking-wider transition-colors ${
                activeSection === link.href.substring(1)
                  ? 'text-primary-cyan'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="flex justify-center space-x-6 pt-4 border-t border-primary-cyan/10">
            <a
              href="https://github.com/manav3009"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-primary-cyan transition-colors"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://linkedin.com/in/manav-mundada-4381b028a"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-primary-cyan transition-colors"
            >
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

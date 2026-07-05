"use client";

import React, { useState, useRef, useEffect } from 'react';

interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success';
}

export default function TerminalWindow() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    { text: "MAHESH MUNDADA CORE TERMINAL v2.8.5", type: 'output' },
    { text: "Type 'help' to view authorized commands.", type: 'output' },
    { text: "", type: 'output' }
  ]);
  
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newHistory = [...history, { text: `Guest@MundadaSec:~$ ${cmd}`, type: 'input' as const }];

    if (trimmed === '') {
      setHistory(newHistory);
      return;
    }

    let reply: TerminalLine[] = [];

    switch (trimmed) {
      case 'help':
        reply = [
          { text: "Available System Commands:", type: 'output' },
          { text: "  about          - Display profile synopsis & summary", type: 'output' },
          { text: "  skills         - List key engineering & cybersecurity skills", type: 'output' },
          { text: "  projects       - Show featured repository details", type: 'output' },
          { text: "  certs          - Audit completed and current learning pathways", type: 'output' },
          { text: "  scan           - Execute live virtual network port scanning diagnostic", type: 'output' },
          { text: "  clear          - Flush terminal history cache", type: 'output' }
        ];
        break;

      case 'about':
        reply = [
          { text: "================ ABOUT ME ================", type: 'success' },
          { text: "Name: Manav Mahesh Mundada", type: 'output' },
          { text: "Role: IT Engineering Student & Cybersecurity Enthusiast", type: 'output' },
          { text: "Detail: Specializing in Network Security, Penetration Testing, and Frontend Web Apps.", type: 'output' },
          { text: "Interests: Malware Analysis, Reverse Engineering, Vishing Prevention.", type: 'output' },
          { text: "Currently pursuing BTech at K.K.Wagh Institute of Engineering Education and Research.", type: 'output' }
        ];
        break;

      case 'skills':
        reply = [
          { text: "================ SKILLS MATRIX ================", type: 'success' },
          { text: "Programming: HTML, CSS, JavaScript, C, C++", type: 'output' },
          { text: "Security Frameworks: Networking, Penetration Testing, Application Security", type: 'output' },
          { text: "Pen-Testing Tools: Nmap, Wireshark, Burp Suite, Linux, Git", type: 'output' },
          { text: "Cloud: AWS Cloud Fundamentals (Completed)", type: 'output' }
        ];
        break;

      case 'projects':
        reply = [
          { text: "================ FEATURED PROJECTS ================", type: 'success' },
          { text: "1. PhishGuard XDR           - 3D AI URL Scanner & Incident Analyzer", type: 'output' },
          { text: "2. CallShield AI            - Scam Audio deep learning voice classifier", type: 'output' },
          { text: "3. Port Scanner Tool        - Python socket-based multi-threaded scan script", type: 'output' },
          { text: "4. Keyboard Monitor         - Activity keylogger developed for sandbox testing", type: 'output' }
        ];
        break;

      case 'certs':
        reply = [
          { text: "================ CERTIFICATIONS ================", type: 'success' },
          { text: "[COMPLETED] Introduction to Cyber Security (Cisco Academy)", type: 'output' },
          { text: "[COMPLETED] Network Basics (Cisco Academy)", type: 'output' },
          { text: "[COMPLETED] AWS Academy Cloud Foundation", type: 'output' },
          { text: "[COMPLETED] Digital Forensics & Ethical Hacking (IP Tech)", type: 'output' },
          { text: "[COMPLETED] SQL Injection Attacks (EC Council)", type: 'output' },
          { text: "[ONGOING]   CCNA (Cisco Certified Network Associate)", type: 'output' },
          { text: "[ONGOING]   CEH (Certified Ethical Hacker)", type: 'output' }
        ];
        break;

      case 'scan':
        reply = [
          { text: "Initializing Socket Diagnostic on localhost...", type: 'output' },
          { text: "[*] Port 21 (FTP)     - CLOSED", type: 'output' },
          { text: "[*] Port 22 (SSH)     - FILTERED (Active honeypot trace)", type: 'error' },
          { text: "[*] Port 80 (HTTP)    - OPEN (Next.js server node)", type: 'success' },
          { text: "[*] Port 443 (HTTPS)  - OPEN (TLS v1.3 handshake active)", type: 'success' },
          { text: "[*] Port 3000 (DEV)   - OPEN (Vite listener active)", type: 'success' },
          { text: "Scan completed. 3 ports OPEN, 1 FILTERED, 1 CLOSED.", type: 'success' }
        ];
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        reply = [
          { text: `Error: command '${trimmed}' unrecognized by core server shell.`, type: 'error' },
          { text: "Type 'help' to list authorized commands.", type: 'output' }
        ];
        break;
    }

    setHistory([...newHistory, ...reply]);
    setInput('');
  };

  return (
    <div className="glass-panel rounded-lg border border-primary-cyan/20 overflow-hidden font-mono text-sm max-w-2xl mx-auto shadow-2xl h-80 flex flex-col text-left">
      {/* Terminal Title Bar */}
      <div className="bg-[#0c1020] px-4 py-2 flex items-center justify-between border-b border-primary-cyan/15 select-none">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
        </div>
        <span className="text-xs text-primary-cyan/60 font-semibold tracking-wider font-orbitron">MundadaSec Shell v2.8</span>
        <div className="w-6"></div>
      </div>
      
      {/* Terminal Content */}
      <div className="p-4 flex-1 overflow-y-auto space-y-1.5 bg-[#050816]/95">
        {history.map((line, idx) => {
          let color = 'text-primary-cyan/80';
          if (line.type === 'input') color = 'text-white';
          if (line.type === 'error') color = 'text-red-400 font-semibold';
          if (line.type === 'success') color = 'text-emerald-400 font-semibold';
          return (
            <div key={idx} className={`${color} leading-relaxed break-all`}>
              {line.text}
            </div>
          );
        })}
        <div ref={terminalEndRef} />
      </div>

      {/* Terminal Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleCommand(input);
        }}
        className="bg-[#070b18] px-4 py-3 border-t border-primary-cyan/10 flex items-center"
      >
        <span className="text-primary-cyan font-bold mr-2 select-none">Guest@MundadaSec:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-transparent outline-none border-none text-white focus:ring-0 p-0 font-mono text-sm caret-primary-cyan"
          placeholder="Enter command (e.g. help, about, scan)..."
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
        />
      </form>
    </div>
  );
}

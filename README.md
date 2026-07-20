# Sleek SaaS Tech & Cybersecurity Portfolio

[![Deployment Status](https://img.shields.Drawing.svg?label=Vercel&message=Deployed&color=0EA5E9&logo=vercel)](https://manav-mundada-portfolio.vercel.app)
[![GitHub License](https://img.shields.io/github/license/manav3009/Portfolio?color=6366F1)](https://github.com/manav3009/Portfolio)
[![Next.js Version](https://img.shields.io/badge/Next.js-16.2.10-F8FAFC?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-38BDF8?logo=tailwindcss)](https://tailwindcss.com/)

A premium, high-fidelity corporate developer landing page designed for campus placements and recruiter audits. This repository features the complete source code, assets, and styling configurations for the interactive portfolio of **Manav Mahesh Mundada** (Cybersecurity Enthusiast & Frontend Developer).

🔗 **Live Production URL**: [https://manav-mundada-portfolio.vercel.app](https://manav-mundada-portfolio.vercel.app)

---

## 🚀 Key Architectural Features

### 💻 Corporate SaaS Aesthetic
- Built using **Next.js 16 (Turbopack)** and **Tailwind CSS v4** for high performance.
- Clean typography utilizing **Plus Jakarta Sans** for modern geometric headings and **Inter** for high-legibility body content.
- Ambient dark-slate backgrounds, grid patterns, and glassmorphic panels inspired by enterprise landing pages.

### 🌐 SecOps Interactive Lab (Tabbed Console)
- **3D Holographic Globe**: Rendered in hardware-accelerated WebGL utilizing **Three.js** to trace geographic attack trajectories mapping key nodes.
- **Interactive Security Shell**: A fully-featured hacker console supporting commands (`help`, `about`, `skills`, `projects`, `certs`, `scan`) and portraying real-time port auditing loops.

### 🛡️ Heuristics & Diagnostics Modals
- Built-in **Diagnostics Reports** for featured projects.
- In-modal **Source Code Previews** rendering live mock code snippets of scanning algorithms, socket scripts, and Web Audio APIs.

### 📨 Forwarding Contact Form
- Integrated with **Web3Forms API** to enable live email forwarding. Recruiters can submit payloads directly on the site, forwarding submissions to the registered email address.

---

## 🛠️ Technology Stack

- **Core Framework**: Next.js (App Router, TypeScript)
- **Styling**: Tailwind CSS v4, Framer Motion
- **3D Graphics**: Three.js, Canvas API
- **Form Dispatch**: Web3Forms API
- **Icons**: Lucide React, Custom SVGs
- **Deployment**: Vercel

---

## ⚙️ Local Development Setup

To test, inspect, or modify the portfolio locally:

### 1. Clone the Repository
```bash
git clone https://github.com/manav3009/Portfolio.git
cd Portfolio
```

### 2. Install Node Dependencies
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```
Navigate to `http://localhost:3000` to view the local copy.

### 4. Build for Production
```bash
npm run build
```

---

## ☁️ Deployment

The project is pre-configured for automated deploys on Vercel linked to the main GitHub branch.

To deploy manually using the Vercel CLI:
```bash
# Log in to Vercel
npx vercel login

# Deploy staging
npx vercel

# Promote to production
npx vercel --prod
```

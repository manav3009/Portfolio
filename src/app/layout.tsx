import type { Metadata } from "next";
import "./globals.css";
import CursorGlow from "@/components/CursorGlow";

export const metadata: Metadata = {
  title: "Manav Mahesh Mundada | Cybersecurity & Frontend Developer Portfolio",
  description: "IT Engineering student specializing in Cybersecurity, Networking, and Frontend Development. Check out my projects and certifications.",
  keywords: [
    "Manav Mahesh Mundada",
    "Manav Mundada",
    "Cybersecurity Portfolio",
    "Frontend Developer Nashik",
    "K.K.Wagh IT Engineering",
    "PhishGuard XDR",
    "CallShield AI",
    "Vishing Detection"
  ],
  authors: [{ name: "Manav Mahesh Mundada" }],
  openGraph: {
    title: "Manav Mahesh Mundada | Cybersecurity & Frontend Developer",
    description: "IT Engineering student specializing in Cybersecurity, Networking, and Frontend Development.",
    type: "website",
    locale: "en_US",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="antialiased min-h-screen">
        <CursorGlow />
        <div className="cyber-grid" />
        <div className="cyber-glow" />
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}

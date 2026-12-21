import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manav M. Mundada | Cybersecurity & SOC Operations Portfolio",
  description:
    "Final-year B.Tech Information Technology student specializing in Cybersecurity, SOC Operations, and Application Security. Explore projects, certifications, and resume.",
  keywords: [
    "Manav Mundada",
    "Manav M. Mundada",
    "Cybersecurity Portfolio",
    "SOC Operations",
    "Application Security",
    "KKWIEER Nashik",
    "AttackTrace",
    "CallShield AI",
    "PortScanner Pro",
    "PhishGuard XDR",
  ],
  authors: [{ name: "Manav M. Mundada" }],
  openGraph: {
    title: "Manav M. Mundada | Cybersecurity Portfolio",
    description:
      "Final-year B.Tech IT student focused on Cybersecurity, SOC Operations, and Application Security.",
    url: "https://manav-mundada-portfolio.vercel.app",
    siteName: "Manav M. Mundada",
    type: "website",
    locale: "en_US",
  },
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
      <body className="antialiased min-h-screen bg-[#090d16] text-slate-100">
        {children}
      </body>
    </html>
  );
}

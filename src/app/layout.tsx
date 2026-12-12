import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Soumajit Chakraborty — Full-Stack Developer & CS Student",
  description:
    "Personal developer portfolio of Soumajit Chakraborty, B.Tech Computer Science & Engineering student at Asansol Engineering College. Full-stack web applications, React, Node.js, Java, and AI integrations.",
  keywords: [
    "Soumajit Chakraborty",
    "Full Stack Developer",
    "Computer Science Student",
    "Asansol Engineering College",
    "React Developer",
    "Node.js",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: "Soumajit Chakraborty" }],
  openGraph: {
    title: "Soumajit Chakraborty — Full-Stack Developer",
    description:
      "Computer Science Student | Full Stack Developer | Problem Solver. Building scalable web platforms and thoughtful digital products.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Soumajit Chakraborty",
    jobTitle: "Full-Stack Developer & Computer Science Student",
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Asansol Engineering College",
    },
    email: "mailto:aec.cse.2024soumajitchakraborty@gmail.com",
    sameAs: [
      "https://github.com/Soumajit1",
      "https://linkedin.com/in/soumajit-chakraborty-aec",
      "https://leetcode.com/u/SoumajitC9/",
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..600;1,9..144,400..600&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}

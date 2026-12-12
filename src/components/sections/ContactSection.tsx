"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, ExternalLink } from "lucide-react";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  GitHubLogo,
  GmailLogo,
  LeetCodeLogo,
  LinkedInLogo,
} from "@/components/ui/OfficialLogos";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Software Engineering / Internship Opportunity");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback if clipboard API blocked
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.open(PROFILE.contactFormUrl, "_blank", "noopener,noreferrer");
  };

  const renderOfficialLogo = (key: string) => {
    if (key === "github") return <GitHubLogo className="h-4 w-4" />;
    if (key === "linkedin") return <LinkedInLogo className="h-4 w-4" />;
    if (key === "leetcode") return <LeetCodeLogo className="h-4 w-4" />;
    return <GmailLogo className="h-4 w-4" />;
  };

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeader
        index="06"
        kicker="Contact"
        title="Get in Touch"
        subtitle="Open to software engineering internships, full-stack opportunities, and technical collaboration."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <LiquidGlassCard spotlightColor="rgba(58, 102, 86, 0.08)" className="rounded-xl">
            <div className="p-6 sm:p-7">
              <p className="font-mono text-xs tracking-widest text-sage uppercase">
                Direct Email &amp; Contact Form
              </p>
              <p className="mt-2 break-all font-display text-base font-semibold text-ink-primary sm:text-lg">
                {PROFILE.email}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <motion.a
                  whileTap={{ scale: 0.96 }}
                  href={PROFILE.contactFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-sheen inline-flex items-center gap-2 rounded-lg bg-sage px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2F5547]"
                >
                  <span>Open Google Form</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </motion.a>

                <motion.a
                  whileTap={{ scale: 0.96 }}
                  href={`mailto:${PROFILE.email}`}
                  className="crystal-pill inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium text-ink-primary transition-all hover:border-white"
                >
                  <GmailLogo className="h-3.5 w-3.5" />
                  <span>Send Email</span>
                </motion.a>

                <motion.button
                  whileTap={{ scale: 0.96 }}
                  type="button"
                  onClick={handleCopyEmail}
                  className="crystal-pill inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium text-ink-secondary transition-all hover:border-white hover:text-ink-primary"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-sage" />
                      <span className="text-sage">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Address</span>
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </LiquidGlassCard>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {SOCIAL_LINKS.map((social) => (
              <motion.a
                key={social.key}
                whileTap={{ scale: 0.98 }}
                href={social.href}
                target={social.key === "email" ? undefined : "_blank"}
                rel={social.key === "email" ? undefined : "noopener noreferrer"}
                className="liquid-glass-subtle liquid-sheen group flex items-center justify-between rounded-xl px-5 py-3.5 transition-all hover:border-white"
              >
                <div className="flex items-center gap-3.5">
                  <span className="crystal-pill flex h-9 w-9 items-center justify-center rounded-lg text-ink-primary transition-colors group-hover:text-sage">
                    {renderOfficialLogo(social.key)}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-ink-primary">
                      {social.name}
                    </p>
                    <p className="truncate font-mono text-[11px] text-ink-muted group-hover:text-ink-secondary">
                      {social.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-primary" />
              </motion.a>
            ))}
          </div>
        </div>

        <LiquidGlassCard
          className="rounded-xl lg:col-span-7"
          spotlightColor="rgba(75, 107, 138, 0.08)"
        >
          <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-primary/10 pb-4">
              <div>
                <h3 className="font-display text-xl font-bold text-ink-primary">
                  Send a Message
                </h3>
                <p className="mt-1 text-xs text-ink-secondary">
                  Submit via Google Form or reach out directly via email.
                </p>
              </div>
              <a
                href={PROFILE.contactFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-sage underline underline-offset-4 hover:text-ink-primary"
              >
                <span>Direct Form Link</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-ink-secondary"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-white/75 bg-white/35 px-4 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted backdrop-blur-md focus:border-sage focus:bg-white/60 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-ink-secondary"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-white/75 bg-white/35 px-4 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted backdrop-blur-md focus:border-sage focus:bg-white/60 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-ink-secondary"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-lg border border-white/75 bg-white/35 px-4 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted backdrop-blur-md focus:border-sage focus:bg-white/60 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-ink-secondary"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details regarding the opportunity or project..."
                className="w-full resize-none rounded-lg border border-white/75 bg-white/35 px-4 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted backdrop-blur-md focus:border-sage focus:bg-white/60 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <MagneticButton type="submit" variant="primary">
                <span>Continue to Contact Form</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </MagneticButton>

              {submitted && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs font-medium text-sage"
                >
                  Opened the Google Contact Form in a new tab.
                </motion.p>
              )}
            </div>
          </form>
        </LiquidGlassCard>
      </div>
    </section>
  );
}

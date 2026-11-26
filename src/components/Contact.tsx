"use client";

import { useLanguage } from "@/lib/i18n";
import { pick, contact, nav } from "@/lib/content";
import Reveal from "@/components/Reveal";
import MaskReveal from "@/components/MaskReveal";
import LocalTime from "@/components/LocalTime";
import BackToTop from "@/components/BackToTop";

export default function Contact() {
  const { locale } = useLanguage();

  const footerLinks = [
    { href: "#work", label: pick(nav.work, locale) },
    { href: "#about", label: pick(nav.about, locale) },
    { href: "#skills", label: pick(nav.skills, locale) },
    { href: "#contact", label: pick(nav.contact, locale) },
  ];

  return (
    <section
      id="contact"
      className="border-t border-border px-6 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            <span className="font-mono text-xs">05</span>
            <span className="mx-3 text-border">/</span>
            {pick(contact.kicker, locale)}
          </p>
        </Reveal>

        <MaskReveal className="mt-6">
          <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            {pick(contact.heading, locale)}
          </h2>
        </MaskReveal>

        <Reveal>
          <p className="mt-5 max-w-xl text-lg text-muted">
            {pick(contact.body, locale)}
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${contact.email}`}
              className="rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
            >
              {contact.email}
            </a>
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border px-7 py-3.5 text-sm font-medium transition-colors hover:border-foreground/40"
            >
              {contact.githubLabel} ↗
            </a>
            <span className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {pick(contact.status, locale)}
            </span>
          </div>
        </Reveal>

        <footer className="mt-20 border-t border-border pt-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold">Weraphat Pankab</p>
              <p className="mt-1 text-sm text-muted">Full Stack Developer</p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <LocalTime />
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted">
              © 2026 Weraphat Pankab · {pick(contact.rights, locale)}
            </p>
            <BackToTop />
          </div>
        </footer>
      </div>
    </section>
  );
}

"use client";

import { useLanguage } from "@/lib/i18n";
import { pick, nav } from "@/lib/content";
import LanguageToggle from "@/components/LanguageToggle";

export default function Nav() {
  const { locale } = useLanguage();

  const items = [
    { href: "#work", label: pick(nav.work, locale) },
    { href: "#about", label: pick(nav.about, locale) },
    { href: "#skills", label: pick(nav.skills, locale) },
    { href: "#contact", label: pick(nav.contact, locale) },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-foreground text-xs font-semibold text-background">
            WP
          </span>
          <span className="hidden text-sm font-semibold tracking-tight sm:inline">
            Weraphat Pankab
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </div>

        <LanguageToggle />
      </nav>
    </header>
  );
}

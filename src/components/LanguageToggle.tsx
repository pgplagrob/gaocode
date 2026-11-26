"use client";

import { useLanguage } from "@/lib/i18n";
import type { Locale } from "@/lib/content";

const options: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "th", label: "TH" },
];

export default function LanguageToggle() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="flex items-center rounded-full border border-border p-0.5 text-xs">
      {options.map((option) => (
        <button
          key={option.code}
          type="button"
          onClick={() => setLocale(option.code)}
          aria-pressed={locale === option.code}
          className={`rounded-full px-2.5 py-1 font-medium transition-colors ${
            locale === option.code
              ? "bg-foreground text-background"
              : "text-muted hover:text-foreground"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

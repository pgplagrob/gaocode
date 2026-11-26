"use client";

import { useLanguage } from "@/lib/i18n";
import { pick, marquee } from "@/lib/content";

export default function Marquee() {
  const { locale } = useLanguage();

  const items = [pick(marquee.open, locale), ...marquee.tech];

  return (
    <div className="overflow-hidden border-y border-border bg-card py-4">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((half) => (
          <div
            key={half}
            aria-hidden={half === 1}
            className="flex shrink-0 items-center"
          >
            {items.map((item, i) => (
              <span key={i} className="flex items-center">
                <span className="whitespace-nowrap px-6 text-sm font-medium uppercase tracking-wider text-muted">
                  {item}
                </span>
                <span className="text-muted/50">✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

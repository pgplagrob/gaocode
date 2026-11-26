"use client";

import { useLanguage } from "@/lib/i18n";
import { pick, about } from "@/lib/content";
import Reveal from "@/components/Reveal";
import MaskReveal from "@/components/MaskReveal";

export default function About() {
  const { locale } = useLanguage();

  return (
    <section id="about" className="border-t border-border px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            <span className="font-mono text-xs">02</span>
            <span className="mx-3 text-border">/</span>
            {pick(about.kicker, locale)}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div>
            <MaskReveal>
              <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                {pick(about.heading, locale)}
              </h2>
            </MaskReveal>
            <Reveal>
              <ul className="mt-9 flex flex-wrap gap-2">
                {about.facts.map((fact) => (
                  <li
                    key={fact.en}
                    className="rounded-full border border-border px-4 py-1.5 text-sm text-muted"
                  >
                    {pick(fact, locale)}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              {about.body.map((paragraph, i) => (
                <p key={i}>{pick(paragraph, locale)}</p>
              ))}
            </div>

            <div className="mt-9 rounded-2xl border border-border bg-card p-6">
              <h3 className="text-sm font-medium uppercase tracking-[0.15em] text-muted">
                {pick(about.currentlyTitle, locale)}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {about.currently.map((item) => (
                  <li key={item.en} className="flex gap-3 text-muted">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-foreground/50" />
                    <span>{pick(item, locale)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

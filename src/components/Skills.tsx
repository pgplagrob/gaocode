"use client";

import { useLanguage } from "@/lib/i18n";
import { pick, skills } from "@/lib/content";
import Reveal from "@/components/Reveal";
import MaskReveal from "@/components/MaskReveal";

export default function Skills() {
  const { locale } = useLanguage();

  return (
    <section id="skills" className="border-t border-border px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            <span className="font-mono text-xs">03</span>
            <span className="mx-3 text-border">/</span>
            {pick(skills.kicker, locale)}
          </p>
        </Reveal>

        <MaskReveal className="mt-6">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {pick(skills.heading, locale)}
          </h2>
        </MaskReveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr]">
          <Reveal>
            <h3 className="text-sm font-medium uppercase tracking-[0.15em] text-muted">
              {pick(skills.stackTitle, locale)}
            </h3>
            <ul className="mt-6 flex flex-wrap gap-2">
              {skills.stack.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border px-4 py-1.5 text-sm transition-colors hover:border-foreground/40"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100}>
            <h3 className="text-sm font-medium uppercase tracking-[0.15em] text-muted">
              {pick(skills.strongTitle, locale)}
            </h3>
            <ul className="mt-6 space-y-3">
              {skills.strong.map((item) => (
                <li
                  key={item.en}
                  className="flex gap-3 border-l-2 border-foreground/20 pl-4 text-muted"
                >
                  {pick(item, locale)}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={160}>
            <h3 className="text-sm font-medium uppercase tracking-[0.15em] text-muted">
              {pick(skills.developingTitle, locale)}
            </h3>
            <ul className="mt-6 space-y-3">
              {skills.developing.map((item) => (
                <li
                  key={item.en}
                  className="flex gap-3 border-l-2 border-border pl-4 text-muted"
                >
                  {pick(item, locale)}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

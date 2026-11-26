"use client";

import { useLanguage } from "@/lib/i18n";
import { pick, process } from "@/lib/content";
import Reveal from "@/components/Reveal";
import MaskReveal from "@/components/MaskReveal";

export default function HowIWork() {
  const { locale } = useLanguage();

  return (
    <section id="process" className="border-t border-border px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            <span className="font-mono text-xs">04</span>
            <span className="mx-3 text-border">/</span>
            {pick(process.kicker, locale)}
          </p>
        </Reveal>

        <MaskReveal className="mt-6">
          <h2 className="max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
            {pick(process.heading, locale)}
          </h2>
        </MaskReveal>

        <div className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, i) => (
            <Reveal key={step.index} delay={i * 70}>
              <div className="border-t border-foreground/20 pt-5">
                <span className="font-mono text-sm text-muted">
                  {step.index}
                </span>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">
                  {pick(step.title, locale)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {pick(step.desc, locale)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

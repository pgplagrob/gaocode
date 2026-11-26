"use client";

import { useLanguage } from "@/lib/i18n";
import { pick, whatIdo } from "@/lib/content";
import Reveal from "@/components/Reveal";
import MaskReveal from "@/components/MaskReveal";

export default function WhatIDo() {
  const { locale } = useLanguage();

  return (
    <section id="what-i-do" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            {pick(whatIdo.kicker, locale)}
          </p>
        </Reveal>

        <MaskReveal className="mt-6">
          <h2 className="max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
            {pick(whatIdo.heading, locale)}
          </h2>
        </MaskReveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whatIdo.items.map((item, i) => (
            <Reveal key={item.key} delay={i * 70}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/30">
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                  {pick(item.title, locale)}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {pick(item.desc, locale)}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-foreground/[0.04] px-2.5 py-0.5 text-[11px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

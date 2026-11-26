"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n";
import { pick, hero } from "@/lib/content";
import Reveal from "@/components/Reveal";
import MaskReveal from "@/components/MaskReveal";
import Parallax from "@/components/Parallax";

export default function Hero() {
  const { locale } = useLanguage();

  return (
    <section id="top" className="px-6 pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              {pick(hero.meta, locale)}
            </p>
            <span className="flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {pick(hero.status, locale)}
            </span>
          </div>
        </Reveal>

        <MaskReveal delay={0.05} className="mt-8">
          <h1 className="text-[clamp(3rem,13vw,10rem)] font-semibold leading-[1] tracking-[-0.03em]">
            Weraphat
            <br />
            Pankab
          </h1>
        </MaskReveal>

        <MaskReveal delay={0.15} className="mt-8">
          <p className="font-serif text-3xl italic text-muted sm:text-5xl">
            {pick(hero.tagline, locale)}
          </p>
        </MaskReveal>

        <Reveal delay={0.2}>
          <p className="mt-3 text-sm font-medium uppercase tracking-[0.2em] text-muted">
            {pick(hero.role, locale)}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-12 md:grid-cols-[1fr_auto] md:items-end">
          <Reveal delay={0.3}>
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              {pick(hero.intro, locale)}
            </p>

            <div className="mt-10 flex gap-10 sm:gap-14">
              {hero.stats.map((stat) => (
                <div key={stat.value}>
                  <div className="text-3xl font-semibold tracking-tight sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-muted">
                    {pick(stat.label, locale)}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
              >
                {pick(hero.ctaWork, locale)}
              </a>
              <a
                href="#contact"
                className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-foreground/40"
              >
                {pick(hero.ctaContact, locale)}
              </a>
            </div>
          </Reveal>

          <Parallax amount={30} className="md:pb-2">
            <Image
              src="/profile.jpg"
              alt="Weraphat Pankab"
              width={220}
              height={220}
              priority
              className="rounded-full object-cover ring-1 ring-border"
            />
          </Parallax>
        </div>
      </div>
    </section>
  );
}

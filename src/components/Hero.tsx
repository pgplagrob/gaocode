"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n";
import { pick, hero } from "@/lib/content";
import Reveal from "@/components/Reveal";
import Parallax from "@/components/Parallax";
import ResumeSlider from "@/components/ResumeSlider";

export default function Hero() {
  const { locale } = useLanguage();

  return (
    <section id="top" className="px-6 pt-24 pb-16 sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              {pick(hero.meta, locale)}
            </p>
            {/* <span className="flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {pick(hero.status, locale)}
            </span> */}
          </div>
        </Reveal>

        <div className="grid gap-y-8 md:grid-cols-[minmax(0,1fr)_220px] md:gap-x-6 lg:gap-x-12 xl:grid-cols-[minmax(0,1fr)_300px]">
          <div>
            <h1 className="mt-0.5 text-[clamp(3rem,13vw,10rem)] font-semibold leading-[1] tracking-[-0.03em]">
              Weraphat
              <br />
              Pankab
            </h1>

            <p className="mt-0.5 font-serif text-3xl italic text-muted sm:text-5xl">
              {pick(hero.tagline, locale)}
            </p>

            {/* <Reveal delay={200}>
              <p className="mt-2 text-sm font-medium uppercase tracking-[0.2em] text-muted">
                {pick(hero.role, locale)}
              </p>
            </Reveal> */}
          </div>

          <Reveal delay={300} className="md:col-start-1 md:row-start-2">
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

          <Parallax
            amount={30}
            className="mt-4 flex w-[220px] max-w-full flex-col items-center gap-4 md:col-start-2 md:row-start-1 md:mt-0 md:translate-y-4 md:self-center xl:w-full"
          >
            <Image
              src="/profile.jpg"
              alt="Weraphat Pankab"
              width={300}
              height={300}
              sizes="(min-width: 80rem) 300px, 220px"
              priority
              className="aspect-square w-full rounded-full object-cover ring-1 ring-border"
            />
            <ResumeSlider />
          </Parallax>
        </div>
      </div>
    </section>
  );
}

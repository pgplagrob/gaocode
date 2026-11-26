"use client";

import { useLanguage } from "@/lib/i18n";
import {
  pick,
  projects,
  work,
  type Project,
  type Locale,
} from "@/lib/content";
import Reveal from "@/components/Reveal";
import MaskReveal from "@/components/MaskReveal";

const toneClasses: Record<NonNullable<Project["statusTone"]>, string> = {
  active: "bg-emerald-500/10 text-emerald-700 ring-emerald-500/20",
  demo: "bg-amber-500/10 text-amber-700 ring-amber-500/20",
  progress: "bg-sky-500/10 text-sky-700 ring-sky-500/20",
};

function ProjectRow({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  return (
    <article className="group border-t border-border py-10 sm:py-12">
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-5">
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-sm text-muted">{project.index}</span>
            <h3 className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-muted sm:text-4xl">
              {project.name}
            </h3>
          </div>
          <p className="mt-3 font-serif text-lg italic text-muted sm:text-xl">
            {pick(project.tagline, locale)}
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 sm:items-end">
          <span className="font-mono text-xs uppercase tracking-wider text-muted">
            {pick(project.category, locale)}
          </span>
          {project.status && project.statusTone && (
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ${toneClasses[project.statusTone]}`}
            >
              {pick(project.status, locale)}
            </span>
          )}
        </div>
      </div>

      <p className="mt-6 max-w-3xl leading-relaxed text-muted">
        {pick(project.description, locale)}
      </p>

      <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
        {project.highlights.map((highlight, i) => (
          <li key={i} className="flex gap-2.5 text-sm text-muted">
            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-foreground/50" />
            <span>{pick(highlight, locale)}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-foreground/[0.04] px-3 py-1 text-xs text-muted"
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function SelectedWork() {
  const { locale } = useLanguage();

  return (
    <section id="work" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            <span className="font-mono text-xs">01</span>
            <span className="mx-3 text-border">/</span>
            {pick(work.kicker, locale)}
          </p>
        </Reveal>

        <MaskReveal className="mt-6">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
            {pick(work.heading, locale)}
          </h2>
        </MaskReveal>

        <Reveal>
          <p className="mt-4 font-serif text-lg italic text-muted">
            {pick(work.sub, locale)}
          </p>
        </Reveal>

        <div className="mt-8 border-t border-border">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 60}>
              <ProjectRow project={project} locale={locale} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

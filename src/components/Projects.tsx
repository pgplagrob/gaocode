"use client";

import { useLanguage } from "@/lib/i18n";
import { pick, projects, type Project, type Locale } from "@/lib/content";
import Reveal from "@/components/Reveal";

const toneClasses: Record<Project["statusTone"], string> = {
  active: "bg-emerald-500/10 text-emerald-700 ring-emerald-500/20",
  demo: "bg-amber-500/10 text-amber-700 ring-amber-500/20",
  progress: "bg-sky-500/10 text-sky-700 ring-sky-500/20",
};

function ProjectCard({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  return (
    <article className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/30 sm:p-10">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
        <div className="min-w-0">
          <span className="font-serif text-sm italic text-muted">
            {project.index}
          </span>
          <h3 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            {project.name}
          </h3>
          <p className="mt-2 font-serif text-lg italic text-muted sm:text-xl">
            {pick(project.tagline, locale)}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ${toneClasses[project.statusTone]}`}
        >
          {pick(project.status, locale)}
        </span>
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

export default function Projects() {
  const { locale } = useLanguage();

  return (
    <section id="work" className="border-t border-border px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            <span className="font-serif italic">03</span>
            <span className="mx-3 text-border">/</span>
            {pick({ en: "Selected work", th: "ผลงาน" }, locale)}
          </p>
          <h2 className="mt-10 text-3xl font-semibold tracking-tight sm:text-4xl">
            {pick({ en: "Projects", th: "โปรเจค" }, locale)}
          </h2>
        </Reveal>

        <div className="mt-14 space-y-6">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 60}>
              <ProjectCard project={project} locale={locale} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

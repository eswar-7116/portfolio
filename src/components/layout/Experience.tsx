import { ArrowUpRight, Github } from "lucide-react";
import Link from "next/link";
import experience from "@/data/experience.json";

export default function Experience() {
  return (
    <div className="mx-auto max-w-5xl space-y-12">
      <div className="space-y-6">
        <h2
          id="experience-heading"
          className="flex items-center gap-3 text-3xl font-medium sm:text-4xl"
        >
          <span className="font-mono text-accent/50">/</span>
          Experience
        </h2>
        <p className="max-w-2xl font-body text-foreground/60">
          Building student services, supporting campus communities, and
          contributing improvements back to open source.
        </p>
        <Link
          href="/experience"
          className="group/link inline-flex items-center gap-1.5 font-mono text-base text-accent"
        >
          <span className="underline decoration-accent/30 underline-offset-4 transition-colors group-hover/link:decoration-accent">
            view_all_experience()
          </span>
          <span
            aria-hidden="true"
            className="transition-transform group-hover/link:translate-x-1"
          >
            →
          </span>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {experience.workExperience.map((position) => (
          <article
            key={position.organization}
            className="overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/2"
          >
            <div className="h-1 bg-accent/50" />
            <div className="space-y-5 p-6">
              <header className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <p className="font-mono text-sm text-accent">
                    {position.role}
                  </p>
                  <p className="font-mono text-sm font-medium text-foreground/70">
                    {position.fromYear} - {position.toYear}
                  </p>
                </div>
                <h3 className="text-xl font-medium sm:text-2xl">
                  {position.organization}
                </h3>
                <p className="font-body leading-relaxed text-foreground/65">
                  {position.summary}
                </p>
              </header>
              <ul className="space-y-3 font-body leading-relaxed text-foreground/80">
                {position.highlights.slice(0, 2).map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <section aria-labelledby="home-open-source-heading" className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-sm text-accent/60">OPEN SOURCE</p>
            <h3
              id="home-open-source-heading"
              className="text-2xl font-medium sm:text-3xl"
            >
              Recent contributions
            </h3>
          </div>
          <Link
            href="/experience#open-source-heading"
            className="group/link inline-flex w-fit items-center gap-1.5 font-mono text-sm text-accent"
          >
            <span className="underline decoration-accent/30 underline-offset-4 transition-colors group-hover/link:decoration-accent">
              view_all_contributions()
            </span>
            <span
              aria-hidden="true"
              className="transition-transform group-hover/link:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {experience.openSource.slice(0, 3).map((contribution) => (
            <article
              key={contribution.pullRequest}
              className="group flex flex-col rounded-2xl border border-foreground/10 bg-foreground/2 p-6 transition-colors hover:border-accent/30"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <a
                  href={contribution.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-accent/75 transition-colors hover:text-accent"
                >
                  {contribution.repository}
                </a>
                <span className="shrink-0 rounded-full border border-accent/20 bg-accent/5 px-2.5 py-1 font-mono text-xs text-accent">
                  {contribution.status}
                </span>
              </div>
              <h4 className="mb-3 text-lg font-medium leading-snug transition-colors group-hover:text-accent">
                {contribution.title}
              </h4>
              <div className="mb-6 grow space-y-3 font-body leading-relaxed">
                <p className="text-sm text-foreground/45">
                  {contribution.about}
                </p>
                <div>
                  <span className="mb-1 block font-mono text-xs uppercase tracking-wide text-accent/75">
                    What I fixed
                  </span>
                  <p className="text-foreground/65">
                    {contribution.description}
                  </p>
                </div>
              </div>
              <a
                href={contribution.pullRequest}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 font-mono text-sm text-foreground/55 transition-colors hover:text-accent"
              >
                <Github size={15} aria-hidden="true" />
                View PR #{contribution.number}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

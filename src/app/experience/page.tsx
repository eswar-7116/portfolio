import type { Metadata } from "next";
import { ArrowUpRight, Github } from "lucide-react";
import experience from "@/data/experience.json";

export const metadata: Metadata = {
  title: "Experience | Eswar Dudi",
  description:
    "Experience building student services and maintaining college ERP infrastructure, contributing to GDG on Campus CVRCOE, and shipping open-source fixes.",
};

export default function ExperiencePage() {
  return (
    <main
      className="min-h-screen px-4 py-24 sm:px-10"
      aria-label="Experience of Eswar Dudi"
    >
      <div className="mx-auto max-w-5xl space-y-16">
        <header className="space-y-6 text-center">
          <p className="font-mono text-sm text-accent/70">experience.log</p>
          <h1 className="text-4xl font-medium tracking-tight sm:text-7xl">
            My{" "}
            <span className="text-accent underline decoration-accent/30 underline-offset-8">
              Experience
            </span>
          </h1>
          <p className="mx-auto max-w-2xl font-body text-lg leading-relaxed text-foreground/60 sm:text-xl">
            Products built with campus teams, systems kept dependable, and
            improvements contributed back to open source.
          </p>
        </header>

        <section aria-labelledby="work-heading" className="space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-sm text-accent/60">01 / WORK</p>
            <h2 id="work-heading" className="text-2xl font-medium sm:text-3xl">
              Work &amp; leadership
            </h2>
          </div>

          <div className="space-y-6">
            {experience.workExperience.map((position) => (
              <article
                key={position.organization}
                className="overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/2"
              >
                <div className="h-1 bg-accent/50" />
                <div className="space-y-6 p-6 sm:p-8">
                  <header className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                      <p className="font-mono text-sm text-accent">
                        {position.role}
                      </p>
                      <p className="font-mono text-sm font-medium text-foreground/70">
                        {position.fromYear} - {position.toYear}
                      </p>
                    </div>
                    <h3 className="text-2xl font-medium sm:text-3xl">
                      {position.organization}
                    </h3>
                    <p className="max-w-3xl font-body leading-relaxed text-foreground/65">
                      {position.summary}
                    </p>
                  </header>

                  <ul className="space-y-3 font-body leading-relaxed text-foreground/80">
                    {position.highlights.map((highlight) => (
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
        </section>

        <section aria-labelledby="open-source-heading" className="space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-sm text-accent/60">02 / COMMUNITY</p>
            <h2
              id="open-source-heading"
              className="text-2xl font-medium sm:text-3xl"
            >
              Open-source contributions
            </h2>
            <p className="max-w-2xl font-body leading-relaxed text-foreground/60">
              Merged fixes and improvements to projects I use and value.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {experience.openSource.map((contribution) => (
              <article
                key={contribution.pullRequest}
                className="group flex flex-col rounded-2xl border border-foreground/10 bg-foreground/2 p-6 transition-colors hover:border-accent/30"
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <a
                      href={contribution.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-sm text-accent/75 transition-colors hover:text-accent"
                    >
                      {contribution.repository}
                    </a>
                    <h3 className="text-lg font-medium leading-snug transition-colors group-hover:text-accent">
                      {contribution.title}
                    </h3>
                  </div>
                  <span className="shrink-0 rounded-full border border-accent/20 bg-accent/5 px-2.5 py-1 font-mono text-xs text-accent">
                    {contribution.status}
                  </span>
                </div>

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
    </main>
  );
}

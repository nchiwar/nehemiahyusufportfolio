import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
} from "lucide-react";
import {
  getCaseStudyBySlug,
  getAdjacentCaseStudies,
} from "@/data/projects";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";

export default function CaseStudy() {
  const { slug = "" } = useParams<{ slug: string }>();
  const project = getCaseStudyBySlug(slug);
  const { prev, next } = getAdjacentCaseStudies(slug);

  useDocumentMeta({
    title: project
      ? `${project.title} — Case Study | Nehemiah Yusuf`
      : "Case Study Not Found — Nehemiah Yusuf",
    description: project
      ? `${project.tagline} Built by Nehemiah Yusuf (${project.role}).`
      : "The requested engineering case study could not be found.",
    path: project ? `/work/${project.slug}` : "/work",
    type: project ? "article" : "website",
  });

  if (!project) {
    return (
      <section className="container py-24">
        <div className="studio-card mx-auto max-w-xl space-y-5 p-8 text-center">
          <p className="section-index">404 // CASE STUDY NOT FOUND</p>
          <h1 className="text-2xl font-semibold text-foreground">
            This project route doesn&apos;t exist.
          </h1>
          <p className="text-sm text-muted-foreground">
            The case study may have moved or the URL may be mistyped. Browse the full archive
            to inspect all flagship and applied AI systems.
          </p>
          <div className="pt-2">
            <Link
              to="/work"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to Work</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const isAI = project.accentType === "ai";

  return (
    <article className="animate-fade-in">
      {/* HERO / HEADER */}
      <header className="container pt-12 pb-12 md:pt-16 md:pb-14">
        <div className="space-y-8">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Work Archive</span>
          </Link>

          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`rounded border px-2.5 py-0.5 font-mono text-xs ${
                  isAI
                    ? "border-amber-tech/35 bg-amber-tech/10 text-amber-tech"
                    : "border-primary/35 bg-primary/10 text-primary"
                }`}
              >
                {project.index} // {project.category}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {project.timeline}
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>

            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {project.tagline}
            </p>
          </div>

          {/* Spec Strip */}
          <div className="grid gap-3 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="studio-card p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {metric.label}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-foreground">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          {/* Preview Image Frame (if available) */}
          {project.image && (
            <div className="overflow-hidden rounded-lg border border-border bg-surface">
              <img
                src={project.image}
                alt={`${project.title} interface overview`}
                className="max-h-[480px] w-full object-cover object-top"
              />
            </div>
          )}
        </div>
      </header>

      {/* MAIN CONTENT + STICKY SPEC SIDEBAR */}
      <section className="border-t border-border py-14 md:py-16">
        <div className="container grid gap-12 lg:grid-cols-12">
          {/* Primary Engineering Narrative */}
          <div className="space-y-12 lg:col-span-8">
            {/* 01 // OVERVIEW & ROLE */}
            <div className="space-y-3">
              <p className="section-index">01 // OVERVIEW &amp; ROLE</p>
              <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Context &amp; Ownership
              </h2>
              <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                {project.overview}
              </p>
            </div>

            {/* 02 // PROBLEM */}
            <div className="space-y-3 border-t border-border pt-10">
              <p className="section-index">02 // PROBLEM STATEMENT</p>
              <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Engineering Constraints
              </h2>
              <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                {project.problem}
              </p>
            </div>

            {/* 03 // ARCHITECTURE & TECH STACK */}
            <div className="space-y-5 border-t border-border pt-10">
              <div className="space-y-2">
                <p className="section-index">03 // ARCHITECTURE &amp; PIPELINE</p>
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  System Design
                </h2>
                <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                  {project.architecture.summary}
                </p>
              </div>

              <div className="space-y-3">
                {project.architecture.layers.map((layer, idx) => (
                  <div key={layer.name} className="studio-card p-5">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded border border-border bg-background font-mono text-xs text-primary">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="space-y-1.5">
                        <h3 className="text-sm font-semibold text-foreground sm:text-base">
                          {layer.name}
                        </h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {layer.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 04 // KEY ENGINEERING & SECURITY DECISIONS */}
            <div className="space-y-5 border-t border-border pt-10">
              <div className="space-y-2">
                <p className="section-index">04 // KEY ENGINEERING &amp; SECURITY DECISIONS</p>
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Trade-offs &amp; Hardening
                </h2>
              </div>

              <ul className="space-y-3.5">
                {project.engineeringDecisions.map((decision, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 rounded-lg border border-border bg-surface/60 p-4"
                  >
                    <ShieldCheck
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        isAI ? "text-amber-tech" : "text-primary"
                      }`}
                    />
                    <span className="text-sm leading-relaxed text-muted-foreground">
                      {decision}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 05 // OUTCOME */}
            <div className="space-y-5 border-t border-border pt-10">
              <div className="space-y-2">
                <p className="section-index">05 // OUTCOME &amp; IMPACT</p>
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Delivery Results
                </h2>
              </div>

              <ul className="space-y-3">
                {project.outcome.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sticky Metadata Sidebar */}
          <aside className="lg:col-span-4">
            <div className="studio-card sticky top-24 space-y-6 p-6">
              <div className="flex items-center gap-2 border-b border-border pb-4">
                <Layers className="h-4 w-4 text-primary" />
                <span className="section-index text-foreground">SYSTEM METADATA</span>
              </div>

              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Role
                  </dt>
                  <dd className="mt-1 font-medium text-foreground">{project.role}</dd>
                </div>

                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Timeline
                  </dt>
                  <dd className="mt-1 font-medium text-foreground">{project.timeline}</dd>
                </div>

                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Domain
                  </dt>
                  <dd className="mt-1 font-medium text-foreground">{project.category}</dd>
                </div>
              </dl>

              <div className="space-y-2.5 border-t border-border pt-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Core Stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded border px-2 py-0.5 font-mono text-[11px] ${
                        isAI
                          ? "border-amber-tech/30 bg-amber-tech/5 text-amber-tech"
                          : "border-border bg-background/80 text-muted-foreground"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 border-t border-border pt-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    <span>Visit Live System</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}

                <Link
                  to="/contact"
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md border border-border-strong bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
                >
                  <span>Discuss Similar Architecture</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* PREVIOUS / NEXT CASE STUDY NAVIGATION */}
      {(prev || next) && (
        <section className="border-t border-border py-12">
          <div className="container grid gap-4 sm:grid-cols-2">
            {prev && (
              <Link
                to={`/work/${prev.slug}`}
                className="studio-card-interactive group flex flex-col justify-between p-5"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  <span>Previous Case Study</span>
                </span>
                <div className="mt-3">
                  <p className="text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                    {prev.title}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                    {prev.category}
                  </p>
                </div>
              </Link>
            )}

            {next && (
              <Link
                to={`/work/${next.slug}`}
                className="studio-card-interactive group flex flex-col justify-between p-5 sm:items-end sm:text-right"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                  <span>Next Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
                <div className="mt-3">
                  <p className="text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                    {next.title}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                    {next.category}
                  </p>
                </div>
              </Link>
            )}
          </div>
        </section>
      )}
    </article>
  );
}
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Cpu, Layers, Globe, Terminal } from "lucide-react";
import {
  CASE_STUDY_PROJECTS,
  CLIENT_PLATFORMS,
} from "@/data/projects";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";

export default function Work() {
  useDocumentMeta({
    title: "Work & Systems — Nehemiah Yusuf",
    description:
      "Production fintech platforms, cross-platform web and mobile systems, applied AI & computer vision pipelines, and client web architectures engineered by Nehemiah Yusuf.",
    path: "/work",
  });

  const flagshipProjects = CASE_STUDY_PROJECTS.filter((p) => p.tier === "flagship");
  const aiProjects = CASE_STUDY_PROJECTS.filter((p) => p.tier === "ai");

  return (
    <div className="animate-fade-in">
      {/* PAGE HEADER */}
      <section className="container pt-10 pb-12 md:pt-14 md:pb-16">
        <div className="max-w-3xl space-y-5">
          <p className="section-index">WORK // ENGINEERING ARCHIVE</p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Production platforms, applied AI pipelines, and client architectures.
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            Organized by system scope—from multi-surface fintech products and deployed machine
            learning ensembles to production web platforms shipped for operating businesses.
          </p>

          {/* Quick Section Anchors */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <a
              href="#flagship"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
            >
              <Layers className="h-3.5 w-3.5 text-primary" />
              <span>01 Flagship Systems ({flagshipProjects.length})</span>
            </a>
            <a
              href="#applied-ai"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-amber-tech/60 hover:text-foreground"
            >
              <Cpu className="h-3.5 w-3.5 text-amber-tech" />
              <span>02 Applied AI &amp; CV ({aiProjects.length})</span>
            </a>
            <a
              href="#client-platforms"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
            >
              <Globe className="h-3.5 w-3.5 text-primary" />
              <span>03 Client Platforms ({CLIENT_PLATFORMS.length})</span>
            </a>
          </div>
        </div>
      </section>

      {/* TIER 1 — FLAGSHIP PRODUCT & FINTECH SYSTEMS */}
      <section id="flagship" className="scroll-mt-24 border-t border-border py-16 md:py-20">
        <div className="container space-y-8">
          <div className="space-y-2">
            <p className="section-index">01 // FLAGSHIP PRODUCT &amp; FINTECH SYSTEMS</p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Multi-Surface Production Platforms
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              End-to-end architecture, cross-platform mobile and web delivery, financial
              verification flows, and technical team leadership.
            </p>
          </div>

          <div className="space-y-6">
            {flagshipProjects.map((project) => (
              <article
                key={project.slug}
                className="studio-card-interactive group overflow-hidden"
              >
                <div className="grid lg:grid-cols-12">
                  {/* Media Column */}
                  <Link
                    to={`/work/${project.slug}`}
                    className="relative block aspect-[16/10] overflow-hidden border-b border-border bg-background lg:col-span-5 lg:aspect-auto lg:border-b-0 lg:border-r"
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : null}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded border border-border bg-background/85 px-2.5 py-1 font-mono text-[11px] text-foreground backdrop-blur-sm">
                      {project.index} // {project.category}
                    </span>
                  </Link>

                  {/* Details Column */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                    <div className="space-y-5">
                      <div className="space-y-1">
                        <Link
                          to={`/work/${project.slug}`}
                          className="inline-block text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary"
                        >
                          {project.title}
                        </Link>
                        <p className="font-mono text-xs text-primary">
                          {project.role} · {project.timeline}
                        </p>
                      </div>

                      <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {project.summary}
                      </p>

                      <div className="grid gap-2.5 sm:grid-cols-3">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-md border border-border bg-background/70 px-3 py-2.5"
                          >
                            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                              {metric.label}
                            </p>
                            <p className="mt-1 text-xs font-medium text-foreground">
                              {metric.value}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-border bg-background/60 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                      <Link
                        to={`/work/${project.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-opacity hover:opacity-80"
                      >
                        <span>Read Engineering Case Study</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <span>{project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TIER 2 — APPLIED AI & COMPUTER VISION SYSTEMS */}
      <section id="applied-ai" className="scroll-mt-24 border-t border-border py-16 md:py-20">
        <div className="container space-y-8">
          <div className="space-y-2">
            <p className="section-index">02 // APPLIED AI &amp; COMPUTER VISION</p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Machine Learning &amp; Vision Pipelines
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Production-oriented diagnostic ensembles, headless real-time object detection
              architectures, and domain-trained computer vision models served through FastAPI.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {aiProjects.map((project) => (
              <article
                key={project.slug}
                className="studio-card-interactive group flex flex-col overflow-hidden"
              >
                {/* Equal-Height Visual Header (UI Screenshot or Headless Pipeline Frame) */}
                <Link
                  to={`/work/${project.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-background/85"
                >
                  {project.image ? (
                    <>
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                      <span className="absolute left-3.5 top-3.5 rounded border border-amber-tech/40 bg-background/85 px-2.5 py-0.5 font-mono text-[10px] text-amber-tech backdrop-blur-sm">
                        {project.index} // {project.category.replace("Applied AI · ", "")}
                      </span>
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded border border-amber-tech/35 bg-amber-tech/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-tech">
                          {project.index} // {project.category.replace("Applied AI · ", "")}
                        </span>
                        <Terminal className="h-3.5 w-3.5 text-muted-foreground" />
                      </div>

                      <div className="space-y-1.5 font-mono text-[11px] text-muted-foreground">
                        {project.architecture.layers.map((layer, idx) => (
                          <div
                            key={layer.name}
                            className="flex items-center gap-2 truncate rounded border border-border bg-surface/80 px-2.5 py-1"
                          >
                            <span className="text-amber-tech">0{idx + 1}</span>
                            <span className="truncate text-foreground/90">{layer.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </Link>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Link
                        to={`/work/${project.slug}`}
                        className="block text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary"
                      >
                        {project.title}
                      </Link>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {project.summary}
                      </p>
                    </div>

                    <div className="space-y-2 border-t border-border pt-4">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="flex items-center justify-between gap-2 text-xs"
                        >
                          <span className="font-mono text-[11px] text-muted-foreground">
                            {metric.label}
                          </span>
                          <span className="font-medium text-foreground text-right">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-amber-tech/25 bg-amber-tech/5 px-2 py-0.5 font-mono text-[11px] text-amber-tech"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
                    <Link
                      to={`/work/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-primary transition-opacity hover:opacity-80"
                    >
                      <span>View Architecture</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TIER 3 — SELECTED CLIENT WEB PLATFORMS */}
      <section
        id="client-platforms"
        className="scroll-mt-24 border-t border-border py-16 md:py-20"
      >
        <div className="container space-y-8">
          <div className="space-y-2">
            <p className="section-index">03 // SELECTED CLIENT WEB PLATFORMS</p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Shipped Production Web Systems
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Live operational web apps, inventory platforms, and corporate web deployments
              delivered for clients across finance, agriculture, advisory, and education.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {CLIENT_PLATFORMS.map((client, idx) => (
              <a
                key={client.domain}
                href={client.url}
                target="_blank"
                rel="noreferrer"
                className="studio-card-interactive group flex items-start justify-between gap-4 p-5"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary sm:text-base">
                      {client.name}
                    </h3>
                    <span className="rounded border border-border bg-background/70 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                      {client.tag}
                    </span>
                  </div>

                  <p className="pl-6 text-sm text-muted-foreground">{client.summary}</p>
                  <p className="pl-6 font-mono text-xs text-primary/80">{client.domain}</p>
                </div>

                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="border-t border-border py-14">
        <div className="container">
          <div className="studio-card flex flex-col gap-5 p-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-base font-semibold text-foreground">
                Want to walk through any of these architectures in detail?
              </p>
              <p className="text-sm text-muted-foreground">
                Available for remote senior engineering interviews, technical advisory, and
                new product builds.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Cpu,
  Layers,
  ShieldCheck,
} from "lucide-react";
import {
  SITE_CONFIG,
  CORE_PILLARS,
  CASE_STUDY_PROJECTS,
} from "@/data/projects";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";

const PILLAR_ICONS = [Layers, Cpu, ShieldCheck];

export default function Home() {
  useDocumentMeta({
    title: "Nehemiah Yusuf — Team Lead & Applied AI Product Engineer",
    description:
      "Team Lead & Applied AI Product Engineer specializing in React Native, React/Next.js, and Python/FastAPI. Shipping production web, mobile, and applied AI systems end-to-end.",
    path: "/",
  });

  const selectedSystems = CASE_STUDY_PROJECTS.filter((p) => p.featuredOnHome);

  return (
    <div className="animate-fade-in">
      {/* HERO */}
      <section className="container pt-8 pb-16 md:pt-12 md:pb-20">
        <div className="max-w-3xl space-y-7">
          {/* Headline */}
          <div className="space-y-4">
            <p className="section-index text-primary">
              TEAM LEAD &amp; APPLIED AI PRODUCT ENGINEER
            </p>

            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Engineering production{" "}
              <span className="text-primary">web, mobile,</span> and{" "}
              <span className="text-primary">applied AI</span> systems end-to-end.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              I&apos;m <span className="font-medium text-foreground">{SITE_CONFIG.name}</span>—a{" "}
              {SITE_CONFIG.role} leading cross-platform product delivery at{" "}
              <span className="font-medium text-foreground">ProptiBaank</span>. I architect
              fintech platforms, ship React Native &amp; React/Next.js products, and deploy
              Python/FastAPI machine learning systems built for reliability under real-world load.
            </p>
          </div>

          {/* Primary CTAs & Social Row */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/work"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <span>Explore Work</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={SITE_CONFIG.cvPath}
              download
              className="inline-flex h-11 items-center gap-2 rounded-md border border-border-strong bg-surface px-5 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              <Download className="h-4 w-4" />
              <span>Download CV</span>
            </a>

            <div className="flex items-center gap-2 sm:ml-2 sm:border-l sm:border-border sm:pl-4">
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Email Nehemiah Yusuf"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Technical Specialization Strip */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-6 font-mono text-xs text-muted-foreground">
            <span>React Native · React / Next.js</span>
            <span className="hidden sm:inline text-border-strong">/</span>
            <span>Python · FastAPI · PostgreSQL</span>
            <span className="hidden sm:inline text-border-strong">/</span>
            <span>Applied ML &amp; Computer Vision</span>
          </div>
        </div>
      </section>

      {/* 01 // CORE PILLARS */}
      <section className="border-t border-border py-16 md:py-20">
        <div className="container space-y-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="section-index">01 // CORE CAPABILITIES</p>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Engineering across product, AI, and delivery.
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              <span>Experience &amp; Stack</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {CORE_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? Layers;
              return (
                <div
                  key={pillar.index}
                  className="studio-card flex flex-col justify-between p-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-primary">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {pillar.index}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-base font-semibold text-foreground">
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {pillar.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border pt-4">
                    {pillar.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-border bg-background/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02 // SELECTED WORK PREVIEW */}
      <section className="border-t border-border py-16 md:py-24">
        <div className="container space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="section-index">02 // FEATURED SYSTEMS</p>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Selected Production &amp; AI Builds
              </h2>
            </div>

            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-primary transition-opacity hover:opacity-80"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {selectedSystems.map((project) => {
              const isAI = project.accentType === "ai";
              return (
                <Link
                  key={project.slug}
                  to={`/work/${project.slug}`}
                  className="studio-card-interactive group flex flex-col overflow-hidden"
                >
                  {/* Preview Media or Headless Architecture Frame */}
                  {project.image ? (
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-background">
                      <img
                        src={project.image}
                        alt={`${project.title} platform preview`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/75 via-transparent to-transparent" />
                      <span
                        className={`absolute left-4 top-4 rounded border px-2.5 py-1 font-mono text-[11px] backdrop-blur-sm ${
                          isAI
                            ? "border-amber-tech/40 bg-background/85 text-amber-tech"
                            : "border-border bg-background/85 text-foreground"
                        }`}
                      >
                        {project.index} // {project.category}
                      </span>
                    </div>
                  ) : (
                    <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden border-b border-border bg-background/80 p-6">
                      <div className="flex items-center justify-between">
                        <span
                          className={`rounded border px-2.5 py-1 font-mono text-[11px] ${
                            isAI
                              ? "border-amber-tech/35 bg-amber-tech/10 text-amber-tech"
                              : "border-primary/35 bg-primary/10 text-primary"
                          }`}
                        >
                          {project.index} // {project.category}
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          HEADLESS SERVICE
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2.5 pt-4">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded border border-border bg-surface/90 p-3"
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
                    </div>
                  )}

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                            {project.title}
                          </h3>
                          <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                            {project.role}
                          </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                      </div>

                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-1.5 border-t border-border pt-4">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className={`rounded border px-2 py-0.5 font-mono text-[11px] ${
                            isAI
                              ? "border-amber-tech/25 bg-amber-tech/5 text-amber-tech"
                              : "border-border bg-background/70 text-muted-foreground"
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="flex justify-center pt-2">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              <span>View All Case Studies &amp; Client Platforms</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 03 // COMPACT BOTTOM CTA BANNER */}
      <section className="border-t border-border py-16 md:py-20">
        <div className="container">
          <div className="studio-card flex flex-col gap-6 p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-xl space-y-2">
              <p className="section-index">03 // AVAILABILITY</p>
              <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Hiring a senior product engineer or scoping an AI build?
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Open to international remote engineering roles, technical leadership advisory,
                and high-impact full-stack or applied AI product engagements.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
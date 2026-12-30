import { Link } from "react-router-dom";
import {
  ArrowRight,
  Download,
  Briefcase,
  GraduationCap,
  MapPin,
  Terminal,
} from "lucide-react";
import {
  SITE_CONFIG,
  CAREER_TIMELINE,
  TECH_STACK,
} from "@/data/projects";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";

export default function About() {
  useDocumentMeta({
    title: "About & Experience — Nehemiah Yusuf",
    description:
      "Background, leadership experience, and technical stack of Nehemiah Yusuf — Team Lead & Applied AI Product Engineer (React Native, React/Next.js, Python/FastAPI).",
    path: "/about",
  });

  const workHistory = CAREER_TIMELINE.filter((item) => item.type === "work");
  const education = CAREER_TIMELINE.filter((item) => item.type === "education");

  return (
    <div className="animate-fade-in">
      {/* HERO / SENIOR BIO */}
      <section className="container pt-14 pb-16 md:pt-20 md:pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-8">
            <p className="section-index">ABOUT // ENGINEERING PROFILE</p>

            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Product-minded systems engineer focused on shipping resilient software.
            </h1>

            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                I&apos;m <span className="font-medium text-foreground">{SITE_CONFIG.name}</span>,
                a <span className="font-medium text-foreground">{SITE_CONFIG.role}</span> based in
                Nigeria and collaborating with distributed teams worldwide. My work sits at the
                intersection of cross-platform product engineering, fintech architecture, and
                production machine learning.
              </p>

              <p>
                Currently serving as <span className="font-medium text-foreground">Technical Team Lead at ProptiBaank</span>,
                I oversee full-stack and mobile engineering across five coordinated surfaces—from
                native React Native builds on the Google Play Store to multi-role V2 web portals
                handling financial verification and credit operations.
              </p>

              <p>
                Whether leading a migration across legacy endpoints or wrapping an ensemble ML or
                computer vision pipeline inside a typed FastAPI service, I optimize for clear
                architecture, predictable releases, and measurable business reliability over
                unnecessary complexity.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/work"
                className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>Inspect Case Studies</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={SITE_CONFIG.cvPath}
                download
                className="inline-flex h-10 items-center gap-2 rounded-md border border-border-strong bg-surface px-5 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                <Download className="h-4 w-4" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Operating Snapshot Card */}
          <aside className="studio-card space-y-5 p-6 lg:col-span-4">
            <div className="flex items-center gap-2 border-b border-border pb-4">
              <Terminal className="h-4 w-4 text-primary" />
              <span className="section-index text-foreground">PROFILE SNAPSHOT</span>
            </div>

            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Current Role
                </dt>
                <dd className="mt-1 font-medium text-foreground">
                  Technical Team Lead @ ProptiBaank
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Core Focus
                </dt>
                <dd className="mt-1 font-medium text-foreground">
                  React Native · React / Next.js · Python / FastAPI
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Base &amp; Timezone
                </dt>
                <dd className="mt-1 flex items-center gap-1.5 font-medium text-foreground">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  <span>Jos / Abuja, Nigeria (UTC+1)</span>
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Availability
                </dt>
                <dd className="mt-1 inline-flex items-center gap-2 font-medium text-foreground">
                  <span className="h-2 w-2 rounded-full bg-signal" />
                  <span>Remote Roles &amp; Advisory</span>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* 01 // CAREER TIMELINE */}
      <section className="border-t border-border py-16 md:py-20">
        <div className="container space-y-10">
          <div className="space-y-2">
            <p className="section-index">01 // EXPERIENCE</p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Career Timeline
            </h2>
          </div>

          <div className="relative space-y-6 before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-border md:before:left-[19px]">
            {workHistory.map((item) => (
              <div
                key={`${item.organization}-${item.period}`}
                className="relative pl-10 md:pl-14"
              >
                {/* Timeline Node */}
                <span className="absolute left-0 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-border-strong bg-background text-primary md:h-10 md:w-10">
                  <Briefcase className="h-3.5 w-3.5 md:h-4 md:w-4" />
                </span>

                <div className="studio-card p-6 sm:p-7">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-primary">
                        {item.organization}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {item.period}
                    </span>
                  </div>

                  {/* Role Progression Pills (e.g., VODERTECH -> ProptiBaank Team Lead) */}
                  {item.subRoles && item.subRoles.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.subRoles.map((sub) => (
                        <span
                          key={sub.title}
                          className="inline-flex items-center gap-2 rounded border border-border bg-background/80 px-2.5 py-1 font-mono text-[11px] text-foreground"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                          <span>{sub.title}</span>
                          <span className="text-muted-foreground">· {sub.period}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-border pt-4">
                    {item.highlights.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* EDUCATION BLOCK */}
          {education.map((edu) => (
            <div key={edu.organization} className="pt-4">
              <p className="section-index mb-4">EDUCATION</p>
              <div className="studio-card flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:justify-between sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-background text-primary">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold text-foreground sm:text-lg">
                      {edu.role}
                    </h3>
                    <p className="text-sm font-medium text-primary">
                      {edu.organization}
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {edu.summary}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted-foreground sm:pt-1">
                  {edu.period}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 02 // 4-COLUMN TECHNICAL STACK */}
      <section className="border-t border-border py-16 md:py-20">
        <div className="container space-y-10">
          <div className="space-y-2">
            <p className="section-index">02 // TECHNICAL STACK</p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Production Tools &amp; Technologies
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              The languages, frameworks, ML tooling, and security infrastructure I rely on to
              build and operate software in production.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK.map((column) => {
              const isAIColumn = column.title.includes("AI");
              return (
                <div key={column.index} className="studio-card flex flex-col p-6">
                  <div className="flex items-center justify-between border-b border-border pb-3.5">
                    <h3 className="text-sm font-semibold text-foreground">
                      {column.title}
                    </h3>
                    <span
                      className={`font-mono text-xs ${
                        isAIColumn ? "text-amber-tech" : "text-primary"
                      }`}
                    >
                      {column.index}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {column.items.map((tech) => (
                      <li
                        key={tech}
                        className="flex items-center gap-2.5 font-mono text-xs text-muted-foreground"
                      >
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            isAIColumn ? "bg-amber-tech" : "bg-primary"
                          }`}
                        />
                        <span className="text-foreground/90">{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="border-t border-border py-14">
        <div className="container">
          <div className="studio-card flex flex-col gap-5 p-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-base font-semibold text-foreground">
                Looking for technical leadership or a remote product engineer?
              </p>
              <p className="text-sm text-muted-foreground">
                Let&apos;s discuss your team, roadmap, or product architecture.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <span>Contact Me</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
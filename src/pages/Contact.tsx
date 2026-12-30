import { useState, type FormEvent } from "react";
import {
  Copy,
  Check,
  Mail,
  Github,
  Linkedin,
  ArrowUpRight,
  Send,
  Briefcase,
  Compass,
  Cpu,
} from "lucide-react";
import { toast } from "sonner";
import { SITE_CONFIG } from "@/data/projects";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";

const ENGAGEMENT_TRACKS = [
  {
    index: "01",
    title: "Senior Remote Engineering Roles",
    description:
      "Full-time remote Staff/Senior Engineer or Technical Team Lead roles building React Native, React/Next.js, or Python/FastAPI products.",
    icon: Briefcase,
  },
  {
    index: "02",
    title: "Technical Advisory & Architecture",
    description:
      "V2 platform migrations, mobile release hardening, API contract design, code audits, and engineering delivery reviews.",
    icon: Compass,
  },
  {
    index: "03",
    title: "Full-Stack & Applied AI Builds",
    description:
      "End-to-end MVP-to-production product engineering, fintech web/mobile apps, and deployable FastAPI machine learning or CV pipelines.",
    icon: Cpu,
  },
];

export default function Contact() {
  useDocumentMeta({
    title: "Contact & Availability — Nehemiah Yusuf",
    description:
      "Get in touch with Nehemiah Yusuf for senior remote engineering roles, technical leadership advisory, or full-stack and applied AI product builds.",
    path: "/contact",
  });

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Senior Remote Engineering Role");
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      toast.success("Email copied to clipboard", {
        description: SITE_CONFIG.email,
      });
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("Couldn't access clipboard", {
        description: `Reach me directly at ${SITE_CONFIG.email}`,
      });
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in your name, email, and project details.");
      return;
    }

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${topic} — ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nEngagement Type: ${topic}\n\n${message.trim()}`
    );

    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    toast.success("Opening your email client with a pre-filled brief.", {
      description: `Or copy ${SITE_CONFIG.email} directly above.`,
    });
  };

  return (
    <div className="animate-fade-in">
      {/* HEADER */}
      <section className="container pt-14 pb-12 md:pt-20 md:pb-14">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/90 px-3.5 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              Available for Q1/2027 Remote Roles &amp; Select Engagements
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Let&apos;s build something built to last.
          </h1>

          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            Reach out directly via email for the fastest response—typically within 24 hours
            across WAT, GMT, CET, and US Eastern overlap windows.
          </p>
        </div>
      </section>

      {/* ENGAGEMENT OPTIONS */}
      <section className="border-t border-border py-14">
        <div className="container space-y-8">
          <p className="section-index">01 // ENGAGEMENT MODELS</p>

          <div className="grid gap-5 md:grid-cols-3">
            {ENGAGEMENT_TRACKS.map((track) => {
              const Icon = track.icon;
              return (
                <div key={track.index} className="studio-card p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {track.index}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-base font-semibold text-foreground">
                      {track.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {track.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DIRECT CHANNELS + LIGHTWEIGHT BRIEF FORM */}
      <section className="border-t border-border py-14 md:py-20">
        <div className="container grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels & Copy Email */}
          <div className="space-y-6 lg:col-span-5">
            <div className="studio-card p-6 space-y-5">
              <div className="space-y-1">
                <p className="section-index">02 // DIRECT EMAIL</p>
                <h2 className="text-lg font-semibold text-foreground">
                  Prefer direct email?
                </h2>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-background px-3.5 py-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  <span className="truncate font-mono text-xs text-foreground sm:text-sm">
                    {SITE_CONFIG.email}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded border border-border-strong bg-surface px-2.5 font-mono text-xs text-foreground transition-colors hover:border-primary/60 hover:text-primary"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-signal" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md border border-border-strong bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                <span>Open Default Mail App</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* Social Links */}
            <div className="studio-card p-6 space-y-4">
              <p className="section-index">PROFILES</p>
              <div className="space-y-2.5">
                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-md border border-border bg-background/70 px-4 py-3 text-sm transition-colors hover:border-border-strong hover:text-primary"
                >
                  <span className="flex items-center gap-3 font-medium">
                    <Github className="h-4 w-4 text-muted-foreground" />
                    <span>GitHub</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                    <span>github.com/nchiwar</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>

                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-md border border-border bg-background/70 px-4 py-3 text-sm transition-colors hover:border-border-strong hover:text-primary"
                >
                  <span className="flex items-center gap-3 font-medium">
                    <Linkedin className="h-4 w-4 text-muted-foreground" />
                    <span>LinkedIn</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                    <span>in/nehemiah-yusuf</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Lightweight Project / Role Brief Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="studio-card p-6 sm:p-8 space-y-5">
              <div className="space-y-1">
                <p className="section-index">03 // SEND A BRIEF</p>
                <h2 className="text-lg font-semibold text-foreground">
                  Quick Inquiry
                </h2>
                <p className="text-sm text-muted-foreground">
                  Share the role, scope, or architecture challenge and I&apos;ll reply promptly.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-muted-foreground"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="h-10 w-full rounded-md border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs text-muted-foreground"
                  >
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="h-10 w-full rounded-md border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-topic"
                  className="block font-mono text-xs text-muted-foreground"
                >
                  Engagement Type
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="h-10 w-full rounded-md border border-input bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="Senior Remote Engineering Role">
                    Senior Remote Engineering Role
                  </option>
                  <option value="Technical Advisory & Architecture">
                    Technical Advisory &amp; Architecture
                  </option>
                  <option value="Full-Stack & Applied AI Product Build">
                    Full-Stack &amp; Applied AI Product Build
                  </option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-muted-foreground"
                >
                  Context / Timeline
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the team, technical stack, or product goals..."
                  className="w-full rounded-md border border-input bg-background p-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>Send Inquiry</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
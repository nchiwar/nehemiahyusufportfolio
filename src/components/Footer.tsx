import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/projects";
import logoImg from "@/assets/images/logo.png";

const FOOTER_ROUTES = [
  { label: "Overview", to: "/" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background/70 backdrop-blur-sm">
      <div className="container py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Identity & Status */}
          <div className="space-y-3 max-w-sm">
            <Link to="/" className="group inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-md border border-border-strong bg-[#070B14] transition-colors group-hover:border-primary/70">
                <img
                  src={logoImg}
                  alt="Nehemiah Yusuf Logo"
                  className="h-full w-full object-contain p-0.5"
                />
              </span>
              <span className="text-sm font-semibold tracking-tight text-foreground">
                {SITE_CONFIG.name}
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {SITE_CONFIG.role}. Shipping production web, mobile, and applied AI systems end-to-end.
            </p>

            <div className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
              </span>
              <span>Open to Remote &amp; Advisory</span>
            </div>
          </div>

          {/* Navigation & Direct Links */}
          <div className="flex flex-wrap gap-12 sm:gap-16">
            <div className="space-y-3">
              <p className="section-index">Navigation</p>
              <ul className="space-y-2 text-sm">
                {FOOTER_ROUTES.map((route) => (
                  <li key={route.to}>
                    <Link
                      to={route.to}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {route.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="section-index">Connect</p>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href={SITE_CONFIG.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-muted-foreground">
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            {SITE_CONFIG.location}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
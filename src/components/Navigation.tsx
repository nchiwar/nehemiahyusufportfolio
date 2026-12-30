import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { SITE_CONFIG } from "@/data/projects";
import logoImg from "@/assets/images/logo.png";

const NAV_LINKS = [
  { label: "Overview", to: "/", index: "01" },
  { label: "Work", to: "/work", index: "02" },
  { label: "About", to: "/about", index: "03" },
  { label: "Contact", to: "/contact", index: "04" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        isScrolled || isMobileMenuOpen
          ? "border-b border-border bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container flex h-16 items-center justify-between">
        {/* Brand Identity with Logo */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label={`${SITE_CONFIG.name} — Home`}
        >
          <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-md border border-border-strong bg-[#070B14] transition-colors group-hover:border-primary/70">
            <img
              src={logoImg}
              alt="Nehemiah Yusuf Logo"
              className="h-full w-full object-contain p-0.5"
            />
          </span>
          <span className="font-sans text-sm font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
            {SITE_CONFIG.name}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute inset-x-3.5 -bottom-[13px] h-[2px] rounded-full bg-primary" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={SITE_CONFIG.cvPath}
            download
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-surface px-3.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            <span>CV</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-muted-foreground"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={isMobileMenuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-foreground"
          >
            {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="border-t border-border bg-background/95 backdrop-blur-md md:hidden animate-fade-in">
          <nav className="container flex flex-col gap-1 py-4" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-surface text-primary border border-border"
                      : "text-muted-foreground hover:bg-surface/60 hover:text-foreground"
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-muted-foreground">{item.index}</span>
              </NavLink>
            ))}

            <div className="mt-3 pt-3 border-t border-border">
              <a
                href={SITE_CONFIG.cvPath}
                download
                className="flex w-full items-center justify-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                <span>Download CV</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navigation;
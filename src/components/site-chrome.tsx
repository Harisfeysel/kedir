import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Moon, Sun, Home, Building2, User, Mail } from "lucide-react";
import { SOCIALS } from "@/lib/socials";
import { cn } from "@/lib/utils";

function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className="relative inline-flex h-9 w-16 shrink-0 items-center border border-border bg-secondary transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-between px-2"
      >
        <Sun
          size={13}
          strokeWidth={1.75}
          className={cn("transition-opacity duration-300", dark ? "opacity-70" : "opacity-0")}
        />
        <Moon
          size={13}
          strokeWidth={1.75}
          className={cn("transition-opacity duration-300", dark ? "opacity-0" : "opacity-70")}
        />
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-1 flex h-7 w-7 items-center justify-center border border-border bg-background text-foreground transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)]",
          dark ? "translate-x-7" : "translate-x-0",
        )}
      >
        {dark ? <Moon size={13} strokeWidth={1.75} /> : <Sun size={13} strokeWidth={1.75} />}
      </span>
    </button>
  );
}

const NAV = [
  { to: "/projects", label: "Projects", icon: Building2 },
  { to: "/about", label: "About", icon: User },
  { to: "/contact", label: "Contact", icon: Mail },
] as const;

const TABS = [
  { to: "/", label: "Home", icon: Home },
  { to: "/projects", label: "Projects", icon: Building2 },
  { to: "/about", label: "About", icon: User },
  { to: "/contact", label: "Contact", icon: Mail },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <Link to="/" preload="render" className="font-display text-2xl leading-none">
          Kedir Hussien
        </Link>
        <nav className="hidden gap-10 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              preload="render"
              className="eyebrow transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {n.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
        <div className="flex items-center gap-5 md:hidden">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export function MobileTabBar() {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t bg-background/97 backdrop-blur-sm md:hidden"
    >
      {TABS.map((t) => (
        <Link
          key={t.to}
          to={t.to}
          preload="render"
          className="flex flex-col items-center gap-1 px-2 py-2.5 text-muted-foreground transition-colors active:bg-muted"
          activeProps={{ className: "!text-foreground" }}
          activeOptions={{ exact: t.to === "/" }}
        >
          <t.icon size={20} strokeWidth={1.5} />
          <span className="text-[10px] uppercase tracking-widest">{t.label}</span>
        </Link>
      ))}
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
        <p className="eyebrow">© 2026 Kedir Hussien — Architectural Designer</p>
        <div className="flex items-center gap-3">
          <a
            className="inline-flex h-9 items-center border border-border px-4 eyebrow text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
            href="mailto:hello@kedirhussien.com"
          >
            Email
          </a>
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              className="inline-flex h-9 w-9 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              title={s.label}
            >
              <s.icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

import { Mail, Moon, Sun } from "lucide-react";
import type { ReactNode } from "react";
import { BrandIcon } from "@/components/BrandIcon";
import { profile } from "@/data/profile";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Highlights", href: "#highlights" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-border/50 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <a href="#" className="text-sm font-semibold tracking-tight text-foreground">
          {profile.name.split(" ").slice(-2).join(" ")}
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            {profile.social.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border p-2 transition hover:border-accent/50 hover:bg-muted"
                title={link.name}
              >
                <BrandIcon
                  slug={link.icon}
                  title={link.name}
                  className={cn(
                    "h-4 w-4",
                    link.icon === "github" && "text-foreground",
                  )}
                  colored={link.icon !== "github"}
                />
              </a>
            ))}
            <a
              href={`mailto:${profile.email}`}
              className="rounded-lg border border-border p-2 transition hover:border-accent/50 hover:bg-muted"
              title="Email"
            >
              <Mail className="h-4 w-4 text-accent" />
            </a>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium transition hover:border-accent/50"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-4 w-4" />
                Light
              </>
            ) : (
              <>
                <Moon className="h-4 w-4" />
                Dark
              </>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 text-center">
      {eyebrow && (
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">{description}</p>
      )}
    </div>
  );
}

export function Section({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 px-4 py-20 md:px-6", className)}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

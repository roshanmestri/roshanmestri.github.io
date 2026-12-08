import type { ReactNode } from "react";

export function Section({
  id,
  title,
  intro,
  tinted = false,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  tinted?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={tinted ? "bg-tint" : ""}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <h2 id={`${id}-title`} className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          {title}
        </h2>
        {intro && <p className="mt-2 max-w-2xl text-muted">{intro}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

export function Chip({ children, small = false }: { children: ReactNode; small?: boolean }) {
  return (
    <li
      className={`rounded-md border border-border bg-surface text-muted ${small ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-sm"}`}
    >
      {children}
    </li>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-border bg-surface ${className}`}>
      {children}
    </div>
  );
}

const linkStyles = {
  primary: "bg-accent text-accent-fg hover:opacity-90",
  secondary: "border border-border bg-surface text-fg hover:border-fg/40",
};

export function ButtonLink({
  href,
  children,
  variant = "secondary",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof linkStyles;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${linkStyles[variant]}`}
    >
      {children}
    </a>
  );
}

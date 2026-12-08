import { profile } from "@/content/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-tint-yellow">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <h2 id="contact-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Get in touch
        </h2>
        <p className="mt-3 max-w-xl text-muted">
          Want to ask about anything on this page, or just say hello? Email is the best way to reach me.
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium">
          {[
            { href: `mailto:${profile.email}`, label: profile.email, icon: <MailIcon />, external: false },
            { href: profile.linkedin, label: "LinkedIn", icon: <LinkedInIcon />, external: true },
            { href: profile.github, label: "GitHub", icon: <GitHubIcon />, external: true },
          ].map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                {...(l.external && { target: "_blank", rel: "noopener noreferrer" })}
                className="inline-flex items-center gap-2 break-all underline decoration-muted/50 underline-offset-4 transition-colors hover:decoration-fg"
              >
                {l.icon}
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

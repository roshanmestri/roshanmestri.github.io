import { profile } from "@/content/site";
import { DeskIllustration } from "./desk-illustration";
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { ButtonLink } from "./ui";

export function Hero() {
  return (
    <section id="top" className="deep">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 pb-12 sm:px-6 sm:pt-20 sm:pb-20 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-sm text-muted">
            {profile.role} at {profile.company}
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {profile.headline} <span className="relative inline-block whitespace-nowrap">
              {profile.headlineMark}
              {/* hand-drawn underline */}
              <svg
                aria-hidden
                viewBox="0 0 200 14"
                preserveAspectRatio="none"
                className="absolute top-full left-0 h-3 w-full text-accent"
              >
                <path
                  d="M3 8C40 3 92 2 196 5 140 5 96 8 62 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
          </h1>
          <p className="mt-9 max-w-2xl text-lg leading-relaxed text-muted text-pretty">{profile.intro}</p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <ButtonLink href={profile.resume} variant="primary" external>
              <FileIcon /> Resume
            </ButtonLink>
            <ButtonLink href={profile.github} external>
              <GitHubIcon /> GitHub
            </ButtonLink>
            <ButtonLink href={profile.linkedin} external>
              <LinkedInIcon /> LinkedIn
            </ButtonLink>
            <ButtonLink href={`mailto:${profile.email}`}>
              <MailIcon /> Email
            </ButtonLink>
          </div>
        </div>

        <DeskIllustration />
      </div>
    </section>
  );
}

import { profile } from "@/content/site";
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { ReactAtom } from "./react-atom";
import { ButtonLink } from "./ui";

export function Hero() {
  return (
    <section id="top" className="bg-tint-blue">
      <div
        className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-16 pb-10 sm:px-6 sm:pt-24 sm:pb-14 lg:grid-cols-[1.2fr_1fr]"
      >
        <div>
          <p className="text-sm text-muted">
            {profile.role} at {profile.company}
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {profile.headline} <span className="marker">{profile.headlineMark}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted text-pretty">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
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

        <ReactAtom />
      </div>
    </section>
  );
}

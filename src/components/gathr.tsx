import Image from "next/image";
import { gathr } from "@/content/site";
import { ArrowUpRightIcon, GitHubIcon } from "./icons";
import { ButtonLink, Chip, Section } from "./ui";

function BrowserShot({
  src,
  width,
  height,
  path,
  caption,
  priority = false,
}: {
  src: string;
  width: number;
  height: number;
  path: string;
  caption: string;
  priority?: boolean;
}) {
  return (
    <figure>
      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="mx-auto truncate rounded-md bg-bg px-3 py-0.5 font-mono text-xs text-muted">
            gathr-meetup.vercel.app{path === "/" ? "" : path}
          </span>
        </div>
        <Image
          src={src}
          width={width}
          height={height}
          alt={`Screenshot of Gathr. ${caption}`}
          priority={priority}
          className="block h-auto w-full"
        />
      </div>
      <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

export function Gathr() {
  return (
    <Section
      id="gathr"
      title="Gathr, my side project"
      intro="I built this one end to end, from the database to the deploy. It's live and you can use it."
    >
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h3 className="text-xl font-semibold">{gathr.tagline}</h3>
          <p className="mt-3 leading-relaxed text-muted text-pretty">{gathr.summary}</p>
          <ol className="mt-5 space-y-2 text-sm">
            {gathr.flow.map((f) => (
              <li key={f.step}>
                <span className="font-semibold">{f.step}.</span> <span className="text-muted">{f.text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm leading-relaxed text-muted text-pretty">
            <span className="font-medium text-fg">On AI:</span> {gathr.ai.text}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={gathr.live} variant="primary" external>
              Open the live app <ArrowUpRightIcon />
            </ButtonLink>
            <ButtonLink href={gathr.repo} external>
              <GitHubIcon /> Source code
            </ButtonLink>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-medium text-muted">Tested on every push</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {gathr.quality.map((q) => (
                <li key={q.label}>
                  <span className="font-semibold">{q.value}</span> <span className="text-muted">{q.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium text-muted">Built with</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {gathr.stack.map((st) => (
                <Chip key={st} small>
                  {st}
                </Chip>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-10 grid items-start gap-4 lg:grid-cols-[1fr_auto]">
        <BrowserShot {...gathr.screens.home} priority />
        <figure className="mx-auto w-48 sm:w-56">
          <div className="overflow-hidden rounded-[2rem] border-[6px] border-[#0d1020] bg-[#0d1020] dark:border-[#23283a]">
            <Image
              src={gathr.screens.mobile.src}
              width={gathr.screens.mobile.width}
              height={gathr.screens.mobile.height}
              alt="Gathr home page on a phone"
              className="block h-auto w-full rounded-[1.6rem]"
            />
          </div>
          <figcaption className="mt-3 text-center text-sm text-muted">{gathr.screens.mobile.caption}</figcaption>
        </figure>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {gathr.screens.more.map((shot) => (
          <BrowserShot key={shot.src} {...shot} />
        ))}
      </div>

      <h3 className="mt-12 text-lg font-semibold">The parts that took real thought</h3>
      <dl className="mt-4 grid gap-x-10 gap-y-6 sm:grid-cols-2">
        {gathr.problems.map((pr) => (
          <div key={pr.title}>
            <dt className="font-semibold">{pr.title}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">{pr.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

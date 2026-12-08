import { earlierRoles, fyntune } from "@/content/site";
import { Card, Chip, Section } from "./ui";

export function Experience() {
  return (
    <Section
      id="experience"
      tinted
      title="Where I've worked"
      intro="From shipping modules to owning how the frontend is planned, built and released."
    >
      <Card className="overflow-hidden">
        <div className="grid gap-6 border-b border-border p-6 sm:p-8 lg:grid-cols-[1fr_1.6fr] lg:gap-10">
          <div>
            <div className="flex items-center gap-4">
              <div
                aria-hidden
                className="grid size-12 shrink-0 place-items-center rounded-lg border border-border bg-bg text-lg font-semibold"
              >
                FT
              </div>
              <div className="min-w-0">
                <h3 className="text-xl font-semibold">{fyntune.company}</h3>
                <p className="text-sm text-muted">{fyntune.short}</p>
              </div>
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-xs text-muted">Period</dt>
                <dd className="mt-0.5">{fyntune.period}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Tenure</dt>
                <dd className="mt-0.5">{fyntune.tenure}</dd>
              </div>
            </dl>
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tools used">
              {fyntune.stack.map((st) => (
                <Chip key={st} small>
                  {st}
                </Chip>
              ))}
            </ul>
          </div>
          <p className="text-lg leading-relaxed text-pretty lg:text-xl">{fyntune.story}</p>
        </div>

        <div className="grid gap-px bg-border md:grid-cols-3">
          {fyntune.pillars.map((pillar) => (
            <div key={pillar.title} className="bg-surface p-6 sm:p-7">
              <h4 className="text-lg font-semibold">{pillar.title}</h4>
              <p className="mt-1 text-sm text-muted">{pillar.lead}</p>
              <ul className="mt-4 list-disc space-y-2.5 pl-4 text-sm leading-relaxed marker:text-muted">
                {pillar.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>

      <h3 className="mt-10 font-semibold">Roles at FynTune</h3>
      <ol className="mt-4 grid gap-4 md:grid-cols-2">
        {fyntune.roles.map((role) => (
          <li key={role.title}>
            <Card className="h-full p-6">
              <h4 className="text-lg font-semibold">{role.title}</h4>
              <p className="mt-0.5 text-sm text-muted">{role.period}</p>
              <p className="mt-3 leading-relaxed text-muted">{role.summary}</p>
            </Card>
          </li>
        ))}
      </ol>

      <h3 className="mt-10 font-semibold">Before FynTune</h3>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {earlierRoles.map((r) => (
          <li key={r.company}>
            <Card className="h-full p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <h4 className="font-semibold">{r.company}</h4>
                <span className="text-xs text-muted">{r.period}</span>
              </div>
              <p className="text-sm">{r.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{r.text}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tools used">
                {r.stack.map((st) => (
                  <Chip key={st} small>
                    {st}
                  </Chip>
                ))}
              </ul>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}

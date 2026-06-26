import { Section, SectionHeading, Reveal, MonoTag } from "./primitives";
import { LogoBadge } from "./LogoBadge";

type Role = {
  company: string;
  title: string;
  period: string;
  location?: string;
  summary: string;
  stack: string[];
};

const ROLES: Role[] = [
  {
    company: "Current Company",
    title: "Software Engineer · AI / Data / Security / Fullstack",
    period: "2024 — Present",
    location: "Remote",
    summary:
      "Designing and shipping production systems spanning ML pipelines, security tooling, data infrastructure, and customer-facing fullstack features.",
    stack: ["TypeScript", "Python", "AWS", "PyTorch", "Postgres", "Kubernetes"],
  },
  {
    company: "Previous Role",
    title: "Software Engineer",
    period: "2022 — 2024",
    summary:
      "Built and scaled fullstack products; led migrations, owned reliability for a multi-tenant platform, and mentored junior engineers.",
    stack: ["React", "Node.js", "Terraform", "GraphQL"],
  },
  {
    company: "Earlier Role",
    title: "Software Engineering Intern",
    period: "2021",
    summary:
      "Shipped instrumentation and developer-experience tooling used by hundreds of engineers across the org.",
    stack: ["Go", "gRPC", "Datadog"],
  },
];

export function Experience() {
  return (
    <Section id="experience" eyebrow="03 · Work">
      <SectionHeading
        index="// professional timeline"
        title="Engineering across the"
        italic="stack and the org."
        caption="Roles in chronological order — most recent at the top."
      />

      <div className="relative grid gap-10 md:grid-cols-[180px_1fr] md:gap-14">
        {/* Sticky context rail */}
        <div className="hidden md:block">
          <div className="sticky top-32 space-y-5">
            <div>
              <div className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Timeline
              </div>
              <div className="mt-3 h-px w-12 bg-thread/60" />
            </div>
            <div className="space-y-3">
              <Stat label="Span" value="2021 — Now" />
              <Stat label="Roles" value={`0${ROLES.length}`} />
              <Stat label="Lens" value="AI · Sec · Stack" accent />
            </div>
            <div className="space-y-1.5 pt-2">
              {ROLES.map((r, i) => {
                const start = r.period.split(" — ")[0];
                const end = r.period.split(" — ")[1] ?? "";
                return (
                  <div
                    key={r.company}
                    className="mono flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
                  >
                    <span className="h-px w-3 bg-thread/60" />
                    <span className="text-thread/80">{start}</span>
                    <span className="text-muted-foreground/60">→</span>
                    <span>{end || "now"}</span>
                    <span className="ml-auto text-muted-foreground/60">0{ROLES.length - i}</span>
                  </div>
                );
              })}
            </div>
            <div className="relative mt-4 h-32 w-px bg-gradient-to-b from-thread/60 via-border to-transparent" />
          </div>
        </div>

        <ol className="relative space-y-10 before:absolute before:left-3 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-thread/50 before:via-border before:to-transparent md:before:left-2">
          {ROLES.map((r, i) => (
            <Reveal key={r.company} delay={i * 0.05}>
              <li className="relative pl-10">
                <span className="absolute left-0 top-2.5 flex h-5 w-5 items-center justify-center">
                  <span className="absolute inset-0 rounded-full bg-thread/20" />
                  <span className="relative h-2 w-2 rounded-full bg-thread shadow-thread" />
                </span>

                <div className="hairline group rounded-xl bg-card/40 p-6 transition-all hover:bg-card/60">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <LogoBadge label={r.company} accent="var(--thread)" size="lg" />
                      <div>
                        <div className="font-serif text-2xl text-foreground md:text-[26px]">
                          {r.title}
                        </div>
                        <div className="mono mt-1 text-xs uppercase tracking-[0.18em] text-thread">
                          @ {r.company}
                        </div>
                      </div>
                    </div>
                    <div className="mono text-right text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      <div>{r.period}</div>
                      {r.location && <div className="mt-0.5">{r.location}</div>}
                    </div>
                  </div>

                  <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
                    {r.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {r.stack.map((s) => (
                      <MonoTag key={s}>{s}</MonoTag>
                    ))}
                  </div>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  const long = value.length > 8;
  return (
    <div>
      <div className="mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </div>
      <div
        className={`font-serif ${long ? "text-lg leading-tight" : "text-2xl"} ${
          accent ? "text-thread" : "text-foreground"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

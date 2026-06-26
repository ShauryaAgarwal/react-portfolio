import { Section, SectionHeading, Reveal, MonoTag, HairlineCard } from "./primitives";
import { LogoBadge } from "./LogoBadge";

const COURSES = [
  "Machine Learning",
  "Computer Vision",
  "Reinforcement Learning",
  "Deep Learning",
  "Computational Perception",
  "Mobile & Ubiquitous Computing",
  "Information Security",
  "AI Ethics",
];

const MS_FACTS: Array<[string, string]> = [
  ["GPA", "4.0 / 4.0"],
  ["Location", "Atlanta, GA"],
  ["Expected", "2026"],
  ["Track", "ML · CV · Intelligence"],
];

const HONORS = [
  "Dean's List",
  "Research Award",
  "Hackathon — 1st place",
];

const ACTIVITIES = [
  "CV research reading group",
  "ML systems study circle",
  "Hackathon mentor",
];

export function Education() {
  return (
    <Section id="education" eyebrow="02 · School">
      <SectionHeading
        index="// academic chapter"
        title="The classroom keeps me"
        italic="curious on purpose."
        caption="Graduate study runs in parallel with full-time engineering."
      />

      <div className="grid gap-6 md:grid-cols-12 md:items-stretch">
        {/* Master's — full height, primary card */}
        <Reveal className="md:col-span-7 md:flex">
          <HairlineCard className="flex w-full flex-col p-8">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <LogoBadge label="Georgia Tech" accent="var(--accent-teal)" size="xl" />
                <div>
                  <div className="mono mb-2 text-[11px] uppercase tracking-[0.25em] text-thread">
                    Master of Science
                  </div>
                  <h3 className="font-serif text-3xl md:text-4xl">
                    Computer Science
                  </h3>
                  <div className="mt-2 text-base text-muted-foreground">
                    Georgia Institute of Technology
                  </div>
                </div>
              </div>
              <div className="mono text-right text-[11px] uppercase tracking-[0.18em] text-thread">
                In progress
              </div>
            </div>

            <p className="text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
              Specializing in machine learning, computer vision, intelligence, and
              devices — the seam where models meet the physical world.
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-y border-border/60 py-4">
              {MS_FACTS.map(([k, v]) => (
                <div key={k} className="flex flex-col">
                  <dt className="mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
                    {k}
                  </dt>
                  <dd className="mt-1 font-serif text-base text-foreground">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex-1">
              <div className="mono mb-3 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Selected coursework
              </div>
              <div className="flex flex-wrap gap-2">
                {COURSES.map((c) => (
                  <MonoTag key={c}>{c}</MonoTag>
                ))}
              </div>
            </div>
          </HairlineCard>
        </Reveal>

        {/* Right column — three balanced cards stacked */}
        <Reveal className="md:col-span-5 md:flex" delay={0.1}>
          <div className="flex w-full flex-col gap-6">
            {/* Bachelor of Science */}
            <HairlineCard className="flex-1">
              <div className="mono mb-3 text-[10px] uppercase tracking-[0.25em] text-thread">
                Bachelor of Science
              </div>
              <div className="flex items-start gap-3">
                <LogoBadge label="Prior Institution" accent="var(--accent-violet)" size="lg" />
                <div className="min-w-0">
                  <div className="font-serif text-xl leading-tight">
                    B.S. Computer Science
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    Prior Institution · Graduated with honors
                  </div>
                  <div className="mono mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    <span>GPA 3.9</span>
                    <span className="text-thread/60">·</span>
                    <span>2018 — 2022</span>
                  </div>
                </div>
              </div>
            </HairlineCard>

            {/* Honors */}
            <HairlineCard className="flex-1">
              <div className="mono mb-3 text-[10px] uppercase tracking-[0.25em] text-thread">
                Honors
              </div>
              <ul className="space-y-2 text-sm">
                {HONORS.map((h) => (
                  <li key={h} className="flex items-center gap-3">
                    <span className="h-px w-4 bg-thread" />
                    {h}
                  </li>
                ))}
              </ul>
            </HairlineCard>

            {/* Activities */}
            <HairlineCard className="flex-1">
              <div className="mono mb-3 text-[10px] uppercase tracking-[0.25em] text-thread">
                Activities
              </div>
              <ul className="space-y-2 text-sm">
                {ACTIVITIES.map((a) => (
                  <li key={a} className="flex items-center gap-3 text-muted-foreground">
                    <span className="h-1 w-1 rounded-full bg-thread/70" />
                    <span className="text-foreground/90">{a}</span>
                  </li>
                ))}
              </ul>
            </HairlineCard>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

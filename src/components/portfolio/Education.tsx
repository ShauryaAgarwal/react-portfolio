import { Section, SectionHeading, Reveal, MonoTag, HairlineCard } from "./primitives";
import { LogoBadge } from "./LogoBadge";
import { Award, GraduationCap, Users } from "lucide-react";
import georgiaTechLogo from "@/assets/georgia_institute_of_technology_logo.jpg";
import southBrunswickLogo from "@/assets/south-brunswick-schools-logo.jpg";

const COURSES = [
  "Machine Learning",
  "Computer Vision",
  "Artificial Intelligence",
  "Deep Learning",
  "Reinforcement Learning",
  "Natural Language Processing",
  "Robotics",
  "Data & Security",
];

const MS_FACTS: Array<[string, string]> = [
  ["Program", "OMSCS"],
  ["Location", "Atlanta, GA"],
  ["Expected", "May 2026"],
  ["Track", "Machine Learning"],
];

const HONORS = ["Dean's List", "Honors Program"];

const ACTIVITIES = [
  "The Agency - AI/ML",
  "RoboJackets RoboNav",
  "Web Dev Club",
  "Symphonic Band",
  "PianoForte Club",
];

export function Education() {
  return (
    <Section id="education" eyebrow="02 - School">
      <SectionHeading
        index="// academic foundation"
        title="The classroom keeps me"
        italic="curious on purpose."
        caption="Georgia Tech anchors the CS foundation; OMSCS keeps the ML track moving alongside work."
      />

      <div className="grid gap-6 md:grid-cols-12 md:items-stretch">
        <Reveal className="md:col-span-7 md:flex">
          <HairlineCard className="relative flex w-full flex-col bg-card/50 p-8 transition-all hover:bg-card/70">
            <span
              className="pointer-events-none absolute inset-x-0 top-0 h-px"
              style={{
                background: "linear-gradient(90deg, transparent, var(--accent-teal), transparent)",
              }}
            />
            <div className="mb-6 flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <LogoBadge
                  label="Georgia Tech"
                  src={georgiaTechLogo}
                  accent="var(--accent-teal)"
                  size="xl"
                />
                <div>
                  <div className="mono mb-2 text-[11px] uppercase tracking-[0.25em] text-thread">
                    Online Master of Science
                  </div>
                  <h3 className="font-serif text-3xl leading-tight md:text-4xl">
                    Computer Science
                  </h3>
                  <div className="mt-2 text-base text-muted-foreground">
                    Georgia Institute of Technology - OMSCS
                  </div>
                </div>
              </div>
              <div className="mono inline-flex shrink-0 items-center gap-1.5 rounded-full border border-thread/40 bg-thread/5 px-2.5 py-1 text-right text-[10px] uppercase tracking-[0.18em] text-thread">
                <span className="h-1.5 w-1.5 animate-thread-pulse rounded-full bg-thread" />
                In progress
              </div>
            </div>

            <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
              Specializing in machine learning through OMSCS while continuing to connect graduate
              coursework back to production systems: vision, language, robotics, and data/security
              infrastructure.
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-y border-border/60 py-4 sm:grid-cols-4">
              {MS_FACTS.map(([k, v]) => (
                <div key={k} className="flex flex-col">
                  <dt className="mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
                    {k}
                  </dt>
                  <dd className="mt-1 font-serif text-base text-foreground">{v}</dd>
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

        <Reveal className="md:col-span-5 md:flex" delay={0.1}>
          <div className="flex w-full flex-col gap-6">
            <HairlineCard className="flex-[1.15]">
              <div className="mono mb-3 text-[10px] uppercase tracking-[0.25em] text-[color:var(--accent-violet)]">
                Bachelor of Science
              </div>
              <div className="flex items-start gap-3">
                <LogoBadge
                  label="Georgia Tech"
                  src={georgiaTechLogo}
                  accent="var(--accent-violet)"
                  size="lg"
                />
                <div className="min-w-0 flex-1">
                  <div className="font-serif text-xl leading-tight">
                    B.S. Computer Science, Intelligence &amp; Devices
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    Georgia Institute of Technology - May 2025
                  </div>
                  <div className="mono mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    <span>GPA 3.7</span>
                    <span className="text-muted-foreground/60">/</span>
                    <span>Dean's List</span>
                    <span className="text-muted-foreground/60">/</span>
                    <span>Honors Program</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 border-t border-border/50 pt-3">
                <Award className="h-3.5 w-3.5 text-thread" />
                <span className="mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  {HONORS.join(" / ")}
                </span>
              </div>
            </HairlineCard>

            <HairlineCard className="flex-1">
              <div className="mb-3 flex items-center gap-2">
                <GraduationCap className="h-3.5 w-3.5 text-thread" />
                <div className="mono text-[10px] uppercase tracking-[0.25em] text-thread">
                  High School
                </div>
              </div>
              <div className="flex items-start gap-3">
                <LogoBadge
                  label="South Brunswick High School"
                  src={southBrunswickLogo}
                  accent="var(--thread)"
                  size="lg"
                />
                <div className="min-w-0 flex-1">
                  <div className="font-serif text-lg leading-tight">
                    South Brunswick High School
                  </div>
                  <div className="mono mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    Monmouth Junction, NJ
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <MonoTag>2018 - 2022</MonoTag>
                    <MonoTag>College prep</MonoTag>
                  </div>
                </div>
              </div>
            </HairlineCard>

            <HairlineCard className="flex-1">
              <div className="mb-3 flex items-center gap-2">
                <Users className="h-3.5 w-3.5 text-[color:var(--accent-sage)]" />
                <div className="mono text-[10px] uppercase tracking-[0.25em] text-[color:var(--accent-sage)]">
                  Campus &amp; Creative Life
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ACTIVITIES.map((activity) => (
                  <span
                    key={activity}
                    className="mono rounded-full border border-border/70 bg-background/35 px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    {activity}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                A mix of technical clubs, robotics, web work, and music: useful context without
                turning the card into a second resume.
              </p>
            </HairlineCard>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

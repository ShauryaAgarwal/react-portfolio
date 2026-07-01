import { Section, SectionHeading, Reveal, MonoTag } from "./primitives";
import aboutImg from "@/assets/about-portrait-1.jpg";
import { Brain, BriefcaseBusiness, GraduationCap, ShieldCheck } from "lucide-react";

const FACTS: Array<[string, string]> = [
  ["Role", "SDE · AWS"],
  ["School", "MS CS · Georgia Tech"],
  ["Focus", "ML / CV / Security"],
  ["Range", "Cloud / Data / Full-stack"],
  ["Based", "United States"],
  ["Open", "Good technical conversations"],
];

const SIGNALS: Array<{ icon: typeof Brain; title: string; body: string }> = [
  {
    icon: BriefcaseBusiness,
    title: "Production judgment",
    body: "I care about what survives deployment: reliability, ownership, and maintainability.",
  },
  {
    icon: Brain,
    title: "Applied intelligence",
    body: "My AI/ML interest is strongest when models meet real systems, users, and constraints.",
  },
  {
    icon: ShieldCheck,
    title: "Security awareness",
    body: "I like systems that account for failure modes instead of assuming the happy path.",
  },
  {
    icon: GraduationCap,
    title: "Creative range",
    body: "Music, design, and research keep me attentive to taste, structure, and ambiguity.",
  },
];

const NOW = [
  "Building at AWS",
  "MS CS · Machine Learning",
  "Computer vision systems",
  "Security-minded engineering",
];

export function About() {
  return (
    <Section id="about" eyebrow="01 · About">
      <SectionHeading
        index="// the long-form introduction"
        title="A builder who treats software as"
        italic="craft, not output."
        caption="Engineer by trade, researcher by habit, student by choice."
      />

      <div className="grid items-stretch gap-10 md:grid-cols-12 md:gap-12">
        <Reveal className="md:col-span-5 md:flex">
          <div className="flex w-full flex-col gap-5">
            <div className="hairline relative overflow-hidden rounded-2xl bg-card/40 p-2 backdrop-blur">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
                <img
                  src={aboutImg}
                  alt="Shaurya Agarwal at Georgia Tech graduation"
                  width={900}
                  height={1200}
                  className="h-full w-full object-cover object-[52%_center]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                <div className="mono absolute left-3 top-3 rounded-full border border-thread/40 bg-background/70 px-2 py-1 text-[9px] uppercase tracking-[0.25em] text-thread">
                  Georgia Tech
                </div>
                <div className="mono absolute bottom-3 left-3 right-3 flex items-center justify-between text-[9px] uppercase tracking-[0.3em]">
                  <span className="text-muted-foreground">B.S. CS</span>
                  <span className="text-thread">Atlanta, GA</span>
                </div>
              </div>
            </div>

            <div className="hairline rounded-2xl bg-card/40 p-5 backdrop-blur">
              <div className="mb-3 flex items-center justify-between">
                <div className="mono text-[10px] uppercase tracking-[0.3em] text-thread">
                  Snapshot
                </div>
                <span className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  profile
                </span>
              </div>
              <dl className="divide-y divide-border/60">
                {FACTS.map(([k, v]) => (
                  <div
                    key={k}
                    className="grid grid-cols-[72px_1fr] items-baseline gap-3 py-2 first:pt-0 last:pb-0"
                  >
                    <dt className="mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      {k}
                    </dt>
                    <dd className="text-right text-[13px] text-foreground">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>

        <Reveal className="md:col-span-7 md:flex" delay={0.1}>
          <div className="flex w-full flex-col space-y-7">
            <p className="text-balance font-serif text-3xl leading-[1.2] text-foreground md:text-[34px]">
              I build software that{" "}
              <span className="serif-italic text-thread">earns its complexity</span> — systems that
              respect the people who use them, the data they hold, and the engineers who maintain
              them.
            </p>

            <div className="space-y-5 text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
              <p>
                Day to day, I move across cloud services, data workflows, applied computer vision,
                and security-sensitive systems. The throughline is practical: make hard systems
                understandable enough to trust and maintain.
              </p>
              <p>
                Outside work, I am pursuing an M.S. in Computer Science at{" "}
                <span className="text-foreground">Georgia Tech</span>, focused on machine learning
                and the places where intelligent systems meet the physical world.
              </p>
            </div>

            <div>
              <div className="mono mb-3 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Current focus
              </div>
              <div className="flex flex-wrap gap-1.5">
                {NOW.map((n) => (
                  <MonoTag key={n} variant="thread">
                    {n}
                  </MonoTag>
                ))}
              </div>
            </div>

            <div className="hairline mt-auto rounded-2xl bg-card/40 p-5 backdrop-blur">
              <div className="mb-4 flex items-center justify-between">
                <div className="mono text-[10px] uppercase tracking-[0.3em] text-thread">
                  What I bring
                </div>
                <span className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  signals
                </span>
              </div>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SIGNALS.map(({ icon: Icon, title, body }) => (
                  <li
                    key={title}
                    className="group/p flex gap-3 rounded-lg border border-border/50 bg-background/40 p-3 transition-colors hover:border-thread/40"
                  >
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-thread/30 bg-thread/5 text-thread">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-serif text-sm leading-tight text-foreground">
                        {title}
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

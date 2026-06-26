import { Section, SectionHeading, Reveal, MonoTag } from "./primitives";
import heroImg from "@/assets/hero-portrait.jpg";
import { Compass, Layers3, ShieldCheck, Sparkles } from "lucide-react";

const FACTS: Array<[string, string]> = [
  ["Role", "Software Engineer"],
  ["Domains", "AI · Data · Security · Fullstack"],
  ["Studying", "MS CS · Georgia Tech"],
  ["Focus", "ML · CV · Intelligence · Devices"],
  ["Based", "United States"],
  ["Status", "Open to conversations"],
];

const PRINCIPLES: Array<{ icon: typeof Compass; title: string; body: string }> = [
  { icon: Compass, title: "Bias to clarity", body: "Name the problem before naming the tool." },
  { icon: Layers3, title: "Earn the abstraction", body: "Every layer pays rent in legibility." },
  { icon: ShieldCheck, title: "Safety is a feature", body: "Threat model the happy path too." },
  { icon: Sparkles, title: "Finish the seams", body: "The last 10% is where the craft shows." },
];

const NOW = [
  "Shipping AI features",
  "Researching CV / Intelligence",
  "Reading distributed systems",
  "Lifting on Fridays",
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

      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        {/* Portrait + ID card */}
        <Reveal className="md:col-span-5">
          <div className="space-y-5">
            <div className="hairline relative overflow-hidden rounded-2xl bg-card/40 p-2 backdrop-blur">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
                <img
                  src={heroImg}
                  alt="Portrait placeholder"
                  width={640}
                  height={800}
                  className="h-full w-full object-cover object-[60%_center]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                <div className="mono absolute left-3 top-3 rounded-full border border-thread/40 bg-background/70 px-2 py-1 text-[9px] uppercase tracking-[0.25em] text-thread">
                  Portrait · placeholder
                </div>
                <div className="mono absolute bottom-3 left-3 right-3 flex items-center justify-between text-[9px] uppercase tracking-[0.3em]">
                  <span className="text-muted-foreground">0x · self</span>
                  <span className="text-thread">ATL · USA</span>
                </div>
              </div>
            </div>

            <div className="hairline rounded-2xl bg-card/40 p-5 backdrop-blur">
              <div className="mb-3 flex items-center justify-between">
                <div className="mono text-[10px] uppercase tracking-[0.3em] text-thread">
                  ID · 0x01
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
                    <dd className="text-right text-[13px] text-foreground">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>

        {/* Lead narrative */}
        <Reveal className="md:col-span-7" delay={0.1}>
          <div className="space-y-7">
            <p className="text-balance font-serif text-3xl leading-[1.2] text-foreground md:text-[34px]">
              I build software that{" "}
              <span className="serif-italic text-thread">
                earns its complexity
              </span>{" "}
              — systems that respect the people who use them, the data they
              hold, and the engineers who maintain them.
            </p>

            <div className="space-y-5 text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
              <p>
                Day to day, I move across the stack: training and shipping
                models, hardening services, designing data flows, and rebuilding
                the UI layer when it gets in the way. The throughline is the
                same — make complex systems feel obvious.
              </p>
              <p>
                Nights and weekends, I'm a CS grad student at{" "}
                <span className="text-foreground">Georgia Tech</span> digging
                into machine learning, computer vision, intelligence, and the
                devices they run on — the seam where models meet the physical
                world.
              </p>
            </div>

            <blockquote className="relative border-l border-thread/50 pl-5 font-serif text-xl italic leading-snug text-foreground/90 md:text-2xl">
              "Good engineering is a quiet act of empathy stretched over time."
            </blockquote>

            <div>
              <div className="mono mb-3 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Now · this season
              </div>
              <div className="flex flex-wrap gap-1.5">
                {NOW.map((n) => (
                  <MonoTag key={n} variant="thread">
                    {n}
                  </MonoTag>
                ))}
              </div>
            </div>

            {/* Principles — fills bottom-right and balances the ID card on the left */}
            <div className="hairline rounded-2xl bg-card/40 p-5 backdrop-blur">
              <div className="mb-4 flex items-center justify-between">
                <div className="mono text-[10px] uppercase tracking-[0.3em] text-thread">
                  Operating · principles
                </div>
                <span className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  0x · craft
                </span>
              </div>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PRINCIPLES.map(({ icon: Icon, title, body }) => (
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
                      <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
                        {body}
                      </p>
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

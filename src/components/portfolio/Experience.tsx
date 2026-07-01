import { Section, SectionHeading, Reveal, MonoTag } from "./primitives";
import { LogoBadge } from "./LogoBadge";
import amazonLogo from "@/assets/amazon_logo.jpg";
import awsLogo from "@/assets/amazon_web_services_logo.jpg";
import georgiaTechLogo from "@/assets/georgia-tech-vip-logo.jpg";
import ima360Logo from "@/assets/ima360_logo.jpg";
import princetonLogo from "@/assets/princeton_university_logo.jpg";
import stonyBrookLogo from "@/assets/stony_brook_university_logo.jpg";

type Role = {
  company: string;
  title: string;
  period: string;
  location?: string;
  summary: string;
  stack: string[];
  logoSrc?: string;
};

const ROLES: Role[] = [
  {
    company: "Amazon Web Services",
    title: "Software Development Engineer - Return Intern",
    period: "Jun 2025 - Present",
    location: "Bellevue, WA",
    summary:
      "Service Boost Checkpoint's TDS/TDP, a Drools rule engine screening 6.3M+ yearly transits at 99.95% availability across 30+ regions. Architected RZCICO workflows spanning Asset Service, Mobility, and AmazonOne biometrics, and automated zero-touch CDK deploys across Commercial/GovCloud/CN partitions.",
    stack: ["AWS", "CDK", "Drools", "CloudWatch"],
    logoSrc: awsLogo,
  },
  {
    company: "Amazon Web Services",
    title: "Software Development Engineer Intern",
    period: "May 2024 - Aug 2024",
    location: "Bellevue, WA",
    summary:
      "Integrated AWS Rekognition CV into the Data Center Vision Tunnel for OCR serial extraction, cutting media rejections 40% and false positives 35% via a trained CustomLabels CNN. Deployed an async Lambda/S3/SQS pipeline at sub-1500ms p99 latency across 1M drives/day.",
    stack: ["AWS Rekognition", "Python", "Lambda", "CloudWatch"],
    logoSrc: amazonLogo,
  },
  {
    company: "Georgia Tech VIP",
    title: "Applied Software Researcher - CAV Cybersecurity & LLM Perception",
    period: "Jan 2024 - May 2025",
    location: "Atlanta, GA",
    summary:
      "Built multimodal AV perception with HuggingFace ViT-GPT2 + FLAN-T5 and LoRA PEFT, then migrated to Vertex-AI Gemini-1.5 Flash and GPT-4V for frame-wise reasoning and real-time cyber alerts. Simulated CARLA + SUMO AV scenarios and engineered a CAV cyberattack trajectory monitor.",
    stack: ["Python", "HuggingFace", "Gemini", "GPT-4V", "CARLA"],
    logoSrc: georgiaTechLogo,
  },
  {
    company: "Indeca Group Inc.",
    title: "Software Engineer Intern",
    period: "Jun 2023 - Sep 2023",
    location: "Dayton, NJ",
    summary:
      "Led an end-to-end web revamp, migrating to Vercel and tuning DNS/host latency down 30% while doubling traffic and SEO rank. Built Firebase Cloud Functions for serverless backend ops and enabled iOS-Android message sync, boosting engagement 30%.",
    stack: ["Vercel", "Firebase", "Swift", "Java"],
  },
  {
    company: "IMA360",
    title: "Software Engineer Intern",
    period: "May 2022 - Aug 2022",
    location: "Coppell, TX",
    summary:
      "Developed RESTful Go APIs with Gin/Gorm, cutting integration setup time 50%. Refactored 1000+ lines of code to reduce API calls 80% and built a PostgreSQL-backed service layer with robust error handling.",
    stack: ["Go", "Gin", "PostgreSQL", "Docker"],
    logoSrc: ima360Logo,
  },
  {
    company: "Princeton University",
    title: "Photonics & Nanoengineering Researcher",
    period: "Jul 2021 - Sep 2021",
    location: "Princeton, NJ",
    summary:
      "Used confocal microscopy and SEM to map iridescent butterfly-wing nanostructures at sub-10nm topography, generating 3D Python point-cloud models to guide biomimetic cloaking research.",
    stack: ["Python", "Confocal Microscopy", "SEM"],
    logoSrc: princetonLogo,
  },
  {
    company: "Stony Brook University",
    title: "AR & Optical Engineering Researcher",
    period: "May 2021 - Jul 2021",
    location: "Stony Brook, NY",
    summary:
      "Designed SLM-driven holographic Fresnel lenses and photon-sieve DOEs for AR adaptive optics, cutting chromatic aberrations and improving visual fidelity 50%. Built MATLAB wavefront models validating a 10x resolution gain.",
    stack: ["MATLAB", "Optics", "SLM"],
    logoSrc: stonyBrookLogo,
  },
];

export function Experience() {
  return (
    <Section id="experience" eyebrow="03 - Experience">
      <SectionHeading
        index="// professional timeline"
        title="Engineering across the"
        italic="stack and the org."
        caption="Production roles, applied research, and early technical work - most recent first."
      />

      <div className="relative grid gap-10 md:grid-cols-[180px_1fr] md:gap-14">
        <div className="hidden md:block">
          <div className="sticky top-32 space-y-5">
            <div>
              <div className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Timeline
              </div>
              <div className="mt-3 h-px w-12 bg-thread/60" />
            </div>
            <div className="space-y-3">
              <Stat
                label="Span"
                value={`${ROLES[ROLES.length - 1].period.split(" - ")[0]} - Now`}
              />
              <Stat label="Entries" value={`0${ROLES.length}`} />
              <Stat label="Focus" value="Cloud / AI / Security" accent />
            </div>
            <div className="space-y-1.5 pt-2">
              {ROLES.map((r, i) => {
                const start = r.period.split(" - ")[0];
                const end = r.period.split(" - ")[1] ?? "";
                return (
                  <div
                    key={`${r.company}-${r.period}`}
                    className="mono flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
                  >
                    <span className="h-px w-3 bg-thread/60" />
                    <span className="text-thread/80">{start}</span>
                    <span className="text-muted-foreground/60">to</span>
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
            <Reveal key={`${r.company}-${r.period}`} delay={i * 0.05}>
              <li className="relative pl-10">
                <span className="absolute left-0 top-2.5 flex h-5 w-5 items-center justify-center">
                  <span className="absolute inset-0 rounded-full bg-thread/20" />
                  <span className="relative h-2 w-2 rounded-full bg-thread shadow-thread" />
                </span>

                <div className="hairline group rounded-xl bg-card/40 p-6 transition-all hover:bg-card/60">
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-x-5 gap-y-3">
                    <div className="flex min-w-0 items-center gap-4">
                      <LogoBadge
                        label={r.company}
                        src={r.logoSrc}
                        accent="var(--thread)"
                        size="xl"
                      />
                      <div className="min-w-0">
                        <div className="font-serif text-2xl leading-tight text-foreground md:text-[30px]">
                          {r.company}
                        </div>
                        <div className="serif-italic mt-1 text-base font-normal leading-snug text-thread/90 md:text-lg">
                          {r.title}
                        </div>
                      </div>
                    </div>
                    <div className="mono shrink-0 text-right text-[11px] uppercase tracking-[0.18em] text-thread/70">
                      <div>{r.period}</div>
                      {r.location && <div className="mt-1 text-muted-foreground">{r.location}</div>}
                    </div>
                  </div>

                  <p className="max-w-3xl text-pretty text-[13px] leading-relaxed text-muted-foreground md:text-sm">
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

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  const long = value.length > 10;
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

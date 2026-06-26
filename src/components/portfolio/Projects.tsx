import { Section, SectionHeading, Reveal, MonoTag } from "./primitives";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import projVision1 from "@/assets/proj-vision-1.jpg";
import projVision2 from "@/assets/proj-vision-2.jpg";
import projSec1 from "@/assets/proj-security-1.jpg";
import projSec2 from "@/assets/proj-security-2.jpg";
import projSaas1 from "@/assets/proj-saas-1.jpg";
import projSaas2 from "@/assets/proj-saas-2.jpg";

type Project = {
  title: string;
  tag: string;
  blurb: string;
  stack: string[];
  visuals?: string[];
  accent: string;
  href?: string;
  featured?: boolean;
};

const PROJECTS: Project[] = [
  {
    title: "Project Alpha",
    tag: "AI / Vision",
    blurb:
      "A computer-vision pipeline turning raw device telemetry into actionable, low-latency intelligence.",
    stack: ["PyTorch", "ONNX", "Rust", "WebGPU"],
    visuals: [projVision1, projVision2],
    accent: "var(--accent-teal)",
    featured: true,
  },
  {
    title: "Project Beta",
    tag: "Security",
    blurb:
      "A detection-engineering platform unifying signal ingestion, rule authoring, and triage.",
    stack: ["Go", "ClickHouse", "Sigma"],
    visuals: [projSec1, projSec2],
    accent: "var(--accent-rose)",
    featured: true,
  },
  {
    title: "Project Gamma",
    tag: "Fullstack",
    blurb:
      "A multi-tenant SaaS rebuild — design system, edge runtime, and end-to-end type safety.",
    stack: ["TanStack", "Postgres", "tRPC"],
    visuals: [projSaas1, projSaas2],
    accent: "var(--accent-violet)",
    featured: true,
  },
  {
    title: "Side Quest I",
    tag: "Tooling",
    blurb: "Open-source CLI for ML reproducibility.",
    stack: ["Python"],
    accent: "var(--accent-teal)",
  },
  {
    title: "Side Quest II",
    tag: "Devices",
    blurb: "Embedded firmware for sensor fusion.",
    stack: ["C++", "Zephyr"],
    accent: "var(--thread)",
  },
  {
    title: "Side Quest III",
    tag: "Data",
    blurb: "Streaming ETL with exactly-once semantics.",
    stack: ["Flink"],
    accent: "var(--accent-sage)",
  },
];

export function Projects() {
  const featured = PROJECTS.filter((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <Section id="projects" eyebrow="03 · Work in the wild">
      <SectionHeading
        index="// selected projects"
        title="Things I've shipped,"
        italic="broken, and rebuilt."
        caption="A curated subset. Each one taught me a different lesson worth keeping."
      />

      <div className="grid gap-5 md:grid-cols-6">
        {featured.map((p, i) => (
          <Reveal
            key={p.title}
            delay={i * 0.06}
            className={i === 0 ? "md:col-span-4 md:row-span-2" : "md:col-span-2"}
          >
            <ProjectCard project={p} hero={i === 0} />
          </Reveal>
        ))}
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {rest.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.05}>
            <ProjectCard project={p} compact />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({
  project,
  hero,
  compact,
}: {
  project: Project;
  hero?: boolean;
  compact?: boolean;
}) {
  const hasVisuals = !!project.visuals?.length;
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl bg-card/40 backdrop-blur-sm transition-all",
        "hairline hover:-translate-y-0.5",
        hero ? "min-h-[380px]" : compact ? "min-h-[160px]" : "min-h-[220px]",
      )}
      style={
        {
          "--proj-accent": project.accent,
        } as CSSProperties
      }
    >
      {/* Accent top-line on hover */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
        }}
      />
      {/* Accent glow on hover */}
      <span
        className="pointer-events-none absolute -inset-px -z-10 rounded-2xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-60"
        style={{
          background: `radial-gradient(ellipse at 30% 0%, ${project.accent}, transparent 60%)`,
        }}
      />

      {hasVisuals && (
        <ProjectVisuals
          visuals={project.visuals!}
          accent={project.accent}
          tall={hero}
        />
      )}

      <div
        className={cn(
          "relative flex flex-1 flex-col justify-between gap-4",
          hero ? "p-6 md:p-7" : "p-5",
        )}
      >
        <div>
          <div className="mb-3 flex items-center justify-between">
            <span
              className="mono inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] uppercase tracking-[0.15em]"
              style={{
                color: project.accent,
                borderColor: `${project.accent}55`,
                background: `${project.accent}0d`,
              }}
            >
              {project.tag}
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden
            />
          </div>
          <h3
            className={cn(
              "font-serif leading-tight",
              hero ? "text-3xl md:text-4xl" : "text-xl",
            )}
          >
            {project.title}
          </h3>
          <p
            className={cn(
              "text-muted-foreground",
              hero ? "mt-3 max-w-md text-sm md:text-base" : "mt-2 text-[13px] leading-relaxed",
            )}
          >
            {project.blurb}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <MonoTag key={s}>{s}</MonoTag>
          ))}
        </div>
      </div>
    </article>
  );
}

function ProjectVisuals({
  visuals,
  accent,
  tall,
}: {
  visuals: string[];
  accent: string;
  tall?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused || visuals.length < 2) return;
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % visuals.length);
    }, 3800);
    return () => clearInterval(t);
  }, [paused, visuals.length]);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onClick={() => setIdx((i) => (i + 1) % visuals.length)}
      className={cn(
        "relative w-full cursor-pointer overflow-hidden",
        tall ? "h-[220px] md:h-[260px]" : "h-[130px]",
      )}
    >
      {visuals.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          loading="lazy"
          width={1280}
          height={800}
          aria-hidden
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-all duration-[1400ms] ease-out",
            i === idx
              ? "scale-100 opacity-100"
              : "scale-105 opacity-0",
          )}
        />
      ))}
      {/* Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
      {/* Accent corner mark */}
      <div
        className="pointer-events-none absolute left-4 top-4 h-1.5 w-1.5 rounded-full"
        style={{
          backgroundColor: accent,
          boxShadow: `0 0 12px ${accent}`,
        }}
      />
      {/* Cycle indicators */}
      <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5">
        {visuals.map((_, i) => (
          <button
            key={i}
            onClick={(e) => {
              e.stopPropagation();
              setIdx(i);
            }}
            aria-label={`Show visual ${i + 1}`}
            className={cn(
              "h-1 rounded-full transition-all",
              i === idx ? "w-6" : "w-2 opacity-50 hover:opacity-80",
            )}
            style={{
              backgroundColor: i === idx ? accent : "var(--muted-foreground)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

import { Section, SectionHeading, Reveal, MonoTag } from "./primitives";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ElementType } from "react";
import { cn } from "@/lib/utils";
import projSaas1 from "@/assets/proj-saas-1.jpg";
import projSaas2 from "@/assets/proj-saas-2.jpg";
import projSecurity1 from "@/assets/proj-security-1.jpg";
import projSecurity2 from "@/assets/proj-security-2.jpg";
import projVision1 from "@/assets/proj-vision-1.jpg";
import projVision2 from "@/assets/proj-vision-2.jpg";

type Project = {
  title: string;
  tag: string;
  blurb: string;
  stack: string[];
  visuals?: string[];
  accent: string;
  href?: string;
  featured?: boolean;
  wip?: boolean;
};

const PROJECTS: Project[] = [
  {
    title: "Vertlytics",
    tag: "AI / Vision",
    blurb:
      "Computer-vision ACL injury-risk analyzer using OpenCV and MediaPipe pose extraction, biomechanical feature engineering, and a Dockerized Streamlit interface.",
    stack: ["Python", "OpenCV", "MediaPipe", "Streamlit", "Docker"],
    visuals: [projVision1, projVision2],
    accent: "var(--accent-teal)",
    href: "https://github.com/ShauryaAgarwal/Vertlytics",
    featured: true,
  },
  {
    title: "ML Thyroid Cancer Predictor",
    tag: "ML / Healthcare",
    blurb:
      "Clinical-imaging classifier using PCA, SMOTE, TensorFlow, and SHAP-ranked tree baselines, served through FastAPI and SageMaker-oriented deployment patterns.",
    stack: ["TensorFlow", "scikit-learn", "FastAPI", "SageMaker"],
    visuals: [projSecurity1, projSecurity2],
    accent: "var(--accent-rose)",
    href: "https://shauryaagarwal.github.io/ML-Thyroid-Project",
  },
  {
    title: "COVID-19 Geodata",
    tag: "Mobile / Data",
    blurb:
      "Geolocalized COVID-19 census reporting app backed by a REST API and real-time Firebase synchronization.",
    stack: ["Java", "Firebase", "REST API", "Maps"],
    visuals: [projSaas1],
    accent: "var(--accent-violet)",
    href: "https://github.com/ShauryaAgarwal/COVID-Tracker",
  },
  {
    title: "Portfolio Website (v1)",
    tag: "Web",
    blurb:
      "Earlier React portfolio and public iteration history. Useful as a baseline for how this site is being rebuilt into a stronger identity system.",
    stack: ["React", "GitHub Pages", "UI Systems"],
    visuals: [projSaas2],
    accent: "var(--thread)",
    href: "https://shauryaagarwal.github.io/react-portfolio",
  },
  {
    title: "SHAuraKeys",
    tag: "Tools / Productivity",
    blurb:
      "Planned keyboard/productivity utility space for turning repeated actions into fast, inspectable workflows.",
    stack: ["TypeScript", "Automation", "UX"],
    visuals: [projSaas2],
    accent: "var(--accent-sage)",
    wip: true,
  },
  {
    title: "Drive Sorter",
    tag: "Utilities / Data",
    blurb:
      "Planned local file/workflow utility for organizing drive contents, surfacing stale artifacts, and making cleanup safer.",
    stack: ["Python", "Filesystem", "CLI"],
    visuals: [projSecurity1],
    accent: "var(--accent-violet)",
    wip: true,
  },
];

export function Projects() {
  const [hero, ...secondary] = PROJECTS;
  const sideRail = secondary.slice(0, 2);
  const rest = secondary.slice(2);

  return (
    <Section id="projects" eyebrow="04 - Work in the wild">
      <SectionHeading
        index="// selected projects"
        title="Things I've shipped,"
        italic="broken, and rebuilt."
        caption="A working index of applied ML, product, and utility projects. The layout keeps one flagship project readable while surfacing the rest without making them feel secondary."
      />

      <div className="grid gap-5 md:grid-cols-12">
        <Reveal className="md:col-span-8">
          <ProjectCard project={hero} hero />
        </Reveal>

        <div className="grid gap-5 md:col-span-4">
          {sideRail.map((p, i) => (
            <Reveal key={p.title} delay={(i + 1) * 0.06}>
              <ProjectCard project={p} side />
            </Reveal>
          ))}
        </div>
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
  side,
  compact,
}: {
  project: Project;
  hero?: boolean;
  side?: boolean;
  compact?: boolean;
}) {
  const hasVisuals = !!project.visuals?.length;
  const Wrapper = (project.href ? "a" : "article") as ElementType;
  const linkProps = project.href
    ? { href: project.href, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Wrapper
      {...linkProps}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl backdrop-blur-sm transition-all",
        "hairline hover:-translate-y-0.5",
        project.wip ? "bg-card/25 hover:bg-card/40" : "bg-card/40 hover:bg-card/55",
        hero
          ? "min-h-[460px]"
          : side
            ? "min-h-[225px]"
            : compact
              ? "min-h-[230px]"
              : "min-h-[260px]",
      )}
      style={{ "--proj-accent": project.accent } as CSSProperties}
    >
      <span
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
        }}
      />
      <span
        className="pointer-events-none absolute -inset-px -z-10 rounded-2xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-50"
        style={{
          background: `radial-gradient(ellipse at 30% 0%, ${project.accent}, transparent 60%)`,
        }}
      />

      {hasVisuals && (
        <ProjectVisuals
          visuals={project.visuals!}
          accent={project.accent}
          tall={hero}
          compact={compact || side}
        />
      )}

      <div
        className={cn("relative flex flex-1 flex-col justify-between gap-4", hero ? "p-7" : "p-5")}
      >
        <div>
          <div className="mb-3 flex items-center justify-between gap-3">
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
            {project.wip ? (
              <span className="mono inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] text-muted-foreground/70">
                <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/50" />
                Draft
              </span>
            ) : (
              <ArrowUpRight
                className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            )}
          </div>
          <h3
            className={cn(
              "font-serif leading-tight",
              hero ? "text-4xl md:text-5xl" : side ? "text-2xl" : "text-xl",
            )}
          >
            {project.title}
          </h3>
          <p
            className={cn(
              "text-muted-foreground",
              hero ? "mt-4 max-w-xl text-base leading-relaxed" : "mt-2 text-[13px] leading-relaxed",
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
    </Wrapper>
  );
}

function ProjectVisuals({
  visuals,
  accent,
  tall,
  compact,
}: {
  visuals: string[];
  accent: string;
  tall?: boolean;
  compact?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused || visuals.length < 2) return;
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % visuals.length);
    }, 4200);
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
        tall ? "h-[240px] md:h-[300px]" : compact ? "h-[120px]" : "h-[150px]",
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
            "absolute inset-0 h-full w-full object-cover transition-all duration-[1600ms] ease-out",
            i === idx ? "scale-100 opacity-100" : "scale-[1.03] opacity-0",
          )}
        />
      ))}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card via-card/35 to-transparent" />
      <div
        className="pointer-events-none absolute left-4 top-4 h-1.5 w-1.5 rounded-full"
        style={{
          backgroundColor: accent,
          boxShadow: `0 0 12px ${accent}`,
        }}
      />
      {visuals.length > 1 && (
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
      )}
    </div>
  );
}

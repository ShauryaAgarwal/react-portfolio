import { Section, SectionHeading, Reveal } from "./primitives";
import { useState } from "react";
import {
  Brain,
  Eye,
  Cpu,
  Sparkles,
  Bot,
  Database,
  Cloud,
  Server,
  ShieldCheck,
  Lock,
  KeyRound,
  Radar,
  Bell,
  Code2,
  Layers,
  Boxes,
  Terminal,
  Workflow,
  LineChart,
  Smartphone,
  Camera,
  Wrench,
  Wifi,
  CircuitBoard,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Skill = { name: string; icon: LucideIcon };
type Cluster = {
  key: string;
  name: string;
  blurb: string;
  color: string;
  ring: string;
  skills: Skill[];
};

const CLUSTERS: Cluster[] = [
  {
    key: "ai",
    name: "AI · ML · CV",
    blurb: "Deep learning, vision, and LLM tooling.",
    color: "var(--accent-teal)",
    ring: "ring-[color:var(--accent-teal)]/40",
    skills: [
      { name: "PyTorch", icon: Brain },
      { name: "TensorFlow", icon: Sparkles },
      { name: "Computer Vision", icon: Eye },
      { name: "HuggingFace / PEFT", icon: Bot },
      { name: "LLMs / Prompt Eng", icon: Cpu },
    ],
  },
  {
    key: "data",
    name: "Data · Infra",
    blurb: "Databases, queues, and pipelines.",
    color: "var(--thread)",
    ring: "ring-[color:var(--thread)]/40",
    skills: [
      { name: "Postgres", icon: Database },
      { name: "Redis", icon: Server },
      { name: "Kafka", icon: Layers },
      { name: "DynamoDB / Mongo", icon: Boxes },
      { name: "Athena / CloudWatch", icon: LineChart },
    ],
  },
  {
    key: "stack",
    name: "Fullstack · Cloud",
    blurb: "Cloud-native apps, end-to-end.",
    color: "var(--accent-violet)",
    ring: "ring-[color:var(--accent-violet)]/40",
    skills: [
      { name: "TypeScript", icon: Code2 },
      { name: "React / TanStack", icon: Terminal },
      { name: "Node / Go / Rust", icon: Server },
      { name: "AWS / Kubernetes", icon: Cloud },
      { name: "Docker / CI-CD", icon: Workflow },
    ],
  },
  {
    key: "devices",
    name: "Devices · Proto",
    blurb: "Optics, robotics, and applied hardware.",
    color: "var(--accent-sage)",
    ring: "ring-[color:var(--accent-sage)]/40",
    skills: [
      { name: "Swift / iOS", icon: Smartphone },
      { name: "Optics & Photonics", icon: Camera },
      { name: "SLAM", icon: CircuitBoard },
      { name: "CAD", icon: Wrench },
      { name: "Sensor / CV Hardware", icon: Wifi },
    ],
  },
  {
    key: "sec",
    name: "Security",
    blurb: "CAV security, detection, and alerts.",
    color: "var(--accent-rose)",
    ring: "ring-[color:var(--accent-rose)]/40",
    skills: [
      { name: "CAV Cybersecurity", icon: Radar },
      { name: "Threat Monitoring", icon: ShieldCheck },
      { name: "Biometric Auth", icon: KeyRound },
      { name: "Data Security", icon: Lock },
      { name: "Real-Time Alerts", icon: Bell },
    ],
  },
];

const SKILL_STRIPS: Array<[string, string[], string]> = [
  [
    "Languages",
    ["Python", "TypeScript", "Java", "Go", "Rust", "C/C++", "SQL", "MATLAB", "Swift", "HTML/CSS"],
    "var(--thread)",
  ],
  [
    "Frameworks",
    ["React", "TanStack", "FastAPI", "Firebase", "Gin/Gorm", "Streamlit", "Vite", "Tailwind"],
    "var(--accent-violet)",
  ],
  [
    "Cloud & Tools",
    ["AWS", "CDK", "Docker", "Kubernetes", "Vercel", "GitHub Actions", "CloudWatch", "SageMaker"],
    "var(--accent-teal)",
  ],
];

// Pentagon around center (300,300) at radius 198
const CENTER = { x: 300, y: 300 };
const RADIUS = 198;
const POS: Record<string, { x: number; y: number }> = (() => {
  const order = ["ai", "data", "stack", "devices", "sec"];
  const out: Record<string, { x: number; y: number }> = {};
  order.forEach((k, i) => {
    const angle = -Math.PI / 2 + (i * (2 * Math.PI)) / order.length;
    out[k] = {
      x: CENTER.x + RADIUS * Math.cos(angle),
      y: CENTER.y + RADIUS * Math.sin(angle),
    };
  });
  return out;
})();

export function Skills() {
  const [active, setActive] = useState<string | null>(null);
  const [hoverSkill, setHoverSkill] = useState<string | null>(null);
  const [mouse, setMouse] = useState<{ x: number; y: number } | null>(null);
  const [boardSize, setBoardSize] = useState(600);

  return (
    <Section id="skills" eyebrow="06 · Toolkit">
      <SectionHeading
        index="// skill constellation"
        title="A map of how the"
        italic="pieces connect."
        caption="Five orbits around a single practice. Hover a cluster to inspect its tools."
      />

      <div className="grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <div
            className="hairline relative aspect-square w-full overflow-hidden rounded-3xl bg-card/30"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setBoardSize(r.width);
              setMouse({ x: e.clientX - r.left, y: e.clientY - r.top });
            }}
            onMouseLeave={() => {
              setMouse(null);
              setHoverSkill(null);
            }}
          >
            <div className="pointer-events-none absolute inset-[-10%] bg-aurora opacity-40 animate-slow-spin" />
            <svg
              className="absolute inset-0 h-full w-full opacity-[0.07]"
              viewBox="0 0 600 600"
              aria-hidden
            >
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="600" height="600" fill="url(#grid)" />
            </svg>

            <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full" aria-hidden>
              {CLUSTERS.map((c) => {
                const p = POS[c.key];
                const isActive = active === c.key;
                return (
                  <line
                    key={`spoke-${c.key}`}
                    x1={CENTER.x}
                    y1={CENTER.y}
                    x2={p.x}
                    y2={p.y}
                    stroke={c.color}
                    strokeWidth={isActive ? 1.6 : 0.8}
                    strokeDasharray="4 6"
                    opacity={isActive ? 0.95 : 0.4}
                    className="transition-all duration-500"
                  />
                );
              })}
              <polygon
                points={CLUSTERS.map((c) => `${POS[c.key].x},${POS[c.key].y}`).join(" ")}
                fill="none"
                stroke="var(--thread)"
                strokeWidth="0.6"
                strokeDasharray="2 8"
                opacity="0.35"
              />
              <circle cx={CENTER.x} cy={CENTER.y} r="34" fill="var(--thread)" opacity="0.06" />
              <circle cx={CENTER.x} cy={CENTER.y} r="20" fill="var(--thread)" opacity="0.12" />
            </svg>

            {/* Center hub */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-full border-2 bg-background/80 backdrop-blur"
                  style={{
                    borderColor: "var(--thread)",
                    boxShadow: "0 0 28px var(--thread-soft), inset 0 0 12px var(--thread-soft)",
                  }}
                >
                  <span className="font-serif text-2xl italic text-gradient-thread">SA</span>
                </div>
                <div className="mono absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-center text-[9px] uppercase tracking-[0.35em] text-thread">
                  Engineer
                </div>
              </div>
            </div>

            {CLUSTERS.map((c) => {
              const p = POS[c.key];
              const isActive = active === c.key;
              return (
                <ClusterNode
                  key={c.key}
                  cluster={c}
                  x={p.x}
                  y={p.y}
                  active={isActive}
                  onEnter={() => setActive(c.key)}
                  onLeave={() => {
                    setActive(null);
                    setHoverSkill(null);
                  }}
                  onSkillHover={setHoverSkill}
                />
              );
            })}

            {/* Mouse-following skill tooltip, clamped inside the widget */}
            {hoverSkill && mouse && (
              <SkillTooltip mouse={mouse} label={hoverSkill} board={boardSize} />
            )}
          </div>
        </Reveal>

        <Reveal className="md:col-span-5" delay={0.1}>
          {/* Always-expanded legend */}
          <div className="hairline rounded-2xl bg-card/30 p-2 backdrop-blur">
            <ul className="divide-y divide-border/50">
              {CLUSTERS.map((c, i) => {
                const isActive = active === c.key;
                return (
                  <li
                    key={c.key}
                    onMouseEnter={() => setActive(c.key)}
                    onMouseLeave={() => setActive(null)}
                    className={cn(
                      "group rounded-xl px-3 py-2.5 transition-all",
                      isActive && "bg-card/70",
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full transition-all"
                          style={{
                            backgroundColor: c.color,
                            boxShadow: `0 0 ${isActive ? 18 : 10}px ${c.color}`,
                          }}
                        />
                        <div className="mono truncate text-[11px] uppercase tracking-[0.22em] text-foreground">
                          {c.name}
                        </div>
                      </div>
                      <div className="mono shrink-0 text-[10px] text-muted-foreground">
                        0{i + 1}
                      </div>
                    </div>
                    <p className="mono mt-1.5 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      {c.blurb}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {c.skills.map((s) => {
                        const Icon = s.icon;
                        return (
                          <span
                            key={s.name}
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-md border bg-background/50 px-2 py-1 transition-colors",
                              isActive ? "border-thread/40" : "border-border/60",
                            )}
                          >
                            <Icon className="h-3 w-3 shrink-0" style={{ color: c.color }} />
                            <span className="mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                              {s.name}
                            </span>
                          </span>
                        );
                      })}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-8" delay={0.15}>
        <div className="hairline rounded-2xl bg-card/30 p-5 backdrop-blur md:p-6">
          <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mono text-[10px] uppercase tracking-[0.3em] text-thread">
                Stack index
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                A searchable, low-drama index for the tools that support the deeper clusters above.
              </p>
            </div>
            <span className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              practical stack
            </span>
          </div>
          <div className="space-y-3">
            {SKILL_STRIPS.map(([label, items, accent], i) => (
              <MarqueeRow
                key={label}
                label={label}
                items={items}
                accent={accent}
                reverse={i % 2 === 1}
              />
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function MarqueeRow({
  label,
  items,
  accent,
  reverse,
}: {
  label: string;
  items: string[];
  accent: string;
  reverse?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="mono w-[78px] shrink-0 text-[9px] uppercase tracking-[0.22em] md:w-[104px]"
        style={{ color: accent }}
      >
        {label}
      </div>
      <div className="mask-fade-x relative flex-1 overflow-hidden py-0.5">
        <div
          className={cn(
            "flex w-max items-center gap-2",
            reverse ? "animate-marquee-reverse" : "animate-marquee",
          )}
        >
          {[...items, ...items, ...items, ...items].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="mono inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border/80 bg-card/60 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors"
            >
              <span
                className="h-1 w-1 shrink-0 rounded-full"
                style={{ backgroundColor: accent, opacity: 0.7 }}
              />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function SkillTooltip({
  mouse,
  label,
  board,
}: {
  mouse: { x: number; y: number };
  label: string;
  board: number;
}) {
  const estW = Math.max(110, label.length * 7 + 32);
  const flipX = mouse.x > board - estW - 12;
  const flipY = mouse.y < 48; // if near top, render below cursor instead
  const tx = flipX ? "-100%" : "0%";
  const ty = flipY ? "20px" : "calc(-100% - 14px)";
  return (
    <div
      className="pointer-events-none absolute z-30"
      style={{
        left: mouse.x,
        top: mouse.y,
        transform: `translate(${tx}, ${ty})`,
      }}
    >
      <div
        className="mono whitespace-nowrap rounded-full border border-thread/40 bg-background/90 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-foreground shadow-thread backdrop-blur"
        style={{ animation: "fade-in 200ms ease-out both" }}
      >
        {label}
      </div>
    </div>
  );
}

function ClusterNode({
  cluster,
  x,
  y,
  active,
  onEnter,
  onLeave,
  onSkillHover,
}: {
  cluster: Cluster;
  x: number;
  y: number;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onSkillHover: (name: string | null) => void;
}) {
  const left = `${(x / 600) * 100}%`;
  const top = `${(y / 600) * 100}%`;
  // Pause-in-place: keep the animation class on, toggle play-state via inline style.
  const playState = active ? "paused" : "running";

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left, top }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div
        className={cn(
          "absolute inset-0 -m-6 rounded-full transition-all duration-500",
          active ? "opacity-100" : "opacity-50",
        )}
        style={{
          background: `radial-gradient(circle, ${cluster.color}33, transparent 70%)`,
        }}
      />
      <div
        className={cn(
          "relative h-[120px] w-[120px]",
          active && "scale-110 transition-transform duration-500",
        )}
      >
        {/* Orbiting ring — pauses in place on hover */}
        <div className="absolute inset-0 animate-orbit" style={{ animationPlayState: playState }}>
          {cluster.skills.map((s, i) => {
            const angle = (i / cluster.skills.length) * Math.PI * 2 - Math.PI / 2;
            const r = 54;
            const sx = Math.cos(angle) * r;
            const sy = Math.sin(angle) * r;
            const Icon = s.icon;
            return (
              <div
                key={s.name}
                className="absolute left-1/2 top-1/2"
                style={{
                  transform: `translate(calc(-50% + ${sx}px), calc(-50% + ${sy}px))`,
                }}
              >
                <span
                  className="block animate-orbit-counter"
                  style={{ animationPlayState: playState }}
                >
                  <button
                    type="button"
                    onMouseEnter={() => onSkillHover(s.name)}
                    onMouseLeave={() => onSkillHover(null)}
                    onFocus={() => onSkillHover(s.name)}
                    onBlur={() => onSkillHover(null)}
                    className={cn(
                      "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border bg-background/80 backdrop-blur transition-all hover:scale-125",
                      active ? "border-foreground/40" : "border-border",
                    )}
                    style={{
                      boxShadow: active
                        ? `0 0 16px ${cluster.color}66`
                        : `0 0 6px ${cluster.color}33`,
                    }}
                    aria-label={s.name}
                  >
                    <Icon className="h-4 w-4" style={{ color: cluster.color }} />
                  </button>
                </span>
              </div>
            );
          })}
        </div>
        <div
          className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 bg-background"
          style={{
            borderColor: cluster.color,
            boxShadow: `0 0 ${active ? 28 : 14}px ${cluster.color}80`,
          }}
        >
          <div className="h-2 w-2 rounded-full" style={{ backgroundColor: cluster.color }} />
        </div>
      </div>
      {/* Category label — pushed ~15px below cluster to reduce overlap with orbiting icons */}
      <div
        className={cn(
          "mono absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-center text-[9px] uppercase tracking-[0.25em] transition-all",
          active ? "text-foreground" : "text-muted-foreground",
        )}
        style={{ top: "calc(100% + 11px)" }}
      >
        {cluster.name}
      </div>
    </div>
  );
}

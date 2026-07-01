import { Section, SectionHeading, Reveal, MonoTag } from "./primitives";

type ResearchItem = {
  index: string;
  title: string;
  type: string;
  context: string;
  year: string;
  abstract: string;
  keywords: string[];
  accent: string;
  status: "complete" | "in-progress" | "forthcoming";
};

const RESEARCH: ResearchItem[] = [
  {
    index: "01",
    title: "Label-Efficient Chest X-Ray Classification",
    type: "Classwork Research",
    context: "Georgia Tech · ML / Deep Learning",
    year: "2024",
    abstract:
      "Explored reducing annotation dependency in chest X-ray pathology classification by combining transfer learning from ImageNet-pretrained CNNs with self-supervised pretraining on unlabeled radiographs. Evaluated label-efficiency trade-offs across semi-supervised baselines and assessed downstream diagnostic performance.",
    keywords: ["Transfer Learning", "Self-Supervised Learning", "Medical Imaging", "CNNs"],
    accent: "var(--accent-teal)",
    status: "complete",
  },
  {
    index: "02",
    title: "Confident Liars in AI: Trust-Calibration Sandbox",
    type: "Exploratory Research",
    context: "Personal · AI Safety & Epistemics",
    year: "2024",
    abstract:
      "A computational sandbox probing how language models express confidence relative to factual accuracy — mapping when models are 'confident liars' and building calibration metrics to surface trust-relevant behavioral patterns. Investigates implications for downstream decision systems that rely on LLM-generated claims.",
    keywords: ["LLMs", "Trust Calibration", "AI Safety", "Confidence Estimation"],
    accent: "var(--accent-violet)",
    status: "in-progress",
  },
  {
    index: "03",
    title: "LLM Perception & CAV Cybersecurity",
    type: "Applied Research",
    context: "Georgia Tech VIP · Autonomous Vehicles",
    year: "2024–2025",
    abstract:
      "Multimodal AV perception pipeline combining vision-language models (Gemini 1.5 Flash, GPT-4V) with LoRA-finetuned ViT-GPT2 for frame-wise scene reasoning. Includes a cyberattack trajectory monitor built on CARLA and SUMO simulation environments, targeting detection of adversarial maneuver injection in connected autonomous vehicle fleets.",
    keywords: ["LLMs", "Computer Vision", "CAV Security", "CARLA", "HuggingFace"],
    accent: "var(--accent-rose)",
    status: "complete",
  },
];

export function Research() {
  return (
    <Section id="research" eyebrow="05 · Research">
      <SectionHeading
        index="// field notes"
        title="Questions worth"
        italic="chasing down."
        caption="Personal research threads, coursework investigations, and applied inquiry. Not publications — honest work."
      />

      <div className="space-y-5">
        {RESEARCH.map((item, i) => (
          <Reveal key={item.index} delay={i * 0.08}>
            <ResearchCard item={item} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ResearchCard({ item }: { item: ResearchItem }) {
  const isPulse = item.status === "in-progress" || item.status === "forthcoming";
  const statusLabel =
    item.status === "complete"
      ? "Complete"
      : item.status === "in-progress"
        ? "In Progress"
        : "Forthcoming";

  return (
    <div
      className="group relative rounded-2xl bg-card/50 p-7 transition-all hover:bg-card/65 md:p-8"
      style={{ border: "1px solid var(--border)" }}
    >
      {/* Left accent spine */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-[3px] rounded-l-2xl"
        style={{
          background: `linear-gradient(180deg, transparent 0%, ${item.accent} 30%, ${item.accent} 70%, transparent 100%)`,
        }}
      />

      {/* Faded background index number */}
      <div
        className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 select-none font-serif leading-none"
        style={{
          fontSize: "clamp(72px, 10vw, 128px)",
          color: "var(--foreground)",
          opacity: 0.035,
        }}
      >
        {item.index}
      </div>

      {/* Content — left-padded to clear spine */}
      <div className="relative pl-4">
        {/* Meta row */}
        <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span
            className="mono text-[10px] uppercase tracking-[0.28em]"
            style={{ color: item.accent }}
          >
            {item.type}
          </span>
          <span className="text-border/80 select-none">·</span>
          <span
            className="mono inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[9px] uppercase tracking-[0.18em] text-muted-foreground"
            style={{ borderColor: `${item.accent}45` }}
          >
            {isPulse && (
              <span
                className="h-1.5 w-1.5 rounded-full animate-thread-pulse"
                style={{ backgroundColor: item.accent }}
              />
            )}
            {statusLabel}
          </span>
          <span className="text-border/80 select-none">·</span>
          <span className="mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            {item.year}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-serif text-2xl leading-tight text-foreground md:text-3xl">
          {item.title}
        </h3>

        {/* Abstract */}
        <p className="mt-3 max-w-3xl text-pretty text-[13px] leading-relaxed text-muted-foreground md:text-sm">
          {item.abstract}
        </p>

        {/* Footer: keywords left, context right */}
        <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {item.keywords.map((k) => (
              <MonoTag key={k}>{k}</MonoTag>
            ))}
          </div>
          <div className="mono text-right text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            {item.context}
          </div>
        </div>
      </div>
    </div>
  );
}

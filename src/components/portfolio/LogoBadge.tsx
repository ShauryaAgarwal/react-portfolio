import { cn } from "@/lib/utils";

/**
 * Logo slot for schools and companies. Falls back to a compact monogram when
 * a source image is not available yet.
 */
export function LogoBadge({
  label,
  src,
  accent = "var(--thread)",
  size = "md",
  className,
}: {
  label: string;
  src?: string;
  accent?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const initials = label
    .replace(/[^A-Za-z0-9 .&-]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

  const sizeCls =
    size === "xl"
      ? "h-[72px] w-[72px] text-lg"
      : size === "lg"
        ? "h-14 w-14 text-base"
        : size === "sm"
          ? "h-10 w-10 text-[10px]"
          : "h-12 w-12 text-sm";

  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border bg-background/70 backdrop-blur",
        sizeCls,
        className,
      )}
      style={{
        borderColor: "oklch(0.78 0.11 75 / 32%)",
        boxShadow: `0 0 10px ${accent}12`,
      }}
      aria-label={label}
      title={label}
    >
      {src ? (
        <img src={src} alt="" aria-hidden loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <span className="mono font-medium tracking-[0.1em]" style={{ color: accent }}>
          {initials || "-"}
        </span>
      )}
      <span
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-20"
        style={{
          background: `conic-gradient(from 140deg, transparent, ${accent}30, transparent 60%)`,
          maskImage: "radial-gradient(circle, transparent 58%, black 60%, black 100%)",
          WebkitMaskImage: "radial-gradient(circle, transparent 58%, black 60%, black 100%)",
        }}
      />
    </div>
  );
}

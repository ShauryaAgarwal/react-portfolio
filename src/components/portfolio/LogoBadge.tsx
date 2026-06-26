import { cn } from "@/lib/utils";

/**
 * Placeholder logo slot — renders a monogram inside a hairline ring.
 * Swap to real <img src=".../logo.svg" /> later without changing layout.
 */
export function LogoBadge({
  label,
  accent = "var(--thread)",
  size = "md",
  className,
}: {
  label: string;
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
      ? "h-20 w-20 text-lg"
      : size === "lg"
        ? "h-16 w-16 text-base"
        : size === "sm"
          ? "h-10 w-10 text-[10px]"
          : "h-12 w-12 text-sm";

  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center rounded-full border bg-background/60 backdrop-blur",
        sizeCls,
        className,
      )}
      style={{
        borderColor: `${accent}55`,
        boxShadow: `inset 0 0 0 1px ${accent}10, 0 0 14px ${accent}22`,
      }}
      aria-label={label}
      title={label}
    >
      <span
        className="mono font-medium tracking-[0.1em]"
        style={{ color: accent }}
      >
        {initials || "·"}
      </span>
      <span
        className="pointer-events-none absolute -inset-px rounded-full opacity-50"
        style={{
          background: `conic-gradient(from 140deg, transparent, ${accent}30, transparent 60%)`,
          maskImage:
            "radial-gradient(circle, transparent 58%, black 60%, black 100%)",
          WebkitMaskImage:
            "radial-gradient(circle, transparent 58%, black 60%, black 100%)",
        }}
      />
    </div>
  );
}

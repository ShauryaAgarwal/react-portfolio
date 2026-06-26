import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode, HTMLAttributes } from "react";

export function Section({
  id,
  children,
  className,
  eyebrow,
  full,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  eyebrow?: string;
  full?: boolean;
}) {
  return (
    <section
      id={id}
      data-section={id}
      className={cn(
        "relative w-full",
        full ? "min-h-screen" : "py-28 md:py-36",
        className,
      )}
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        {eyebrow ? (
          <div className="mono mb-6 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            <span className="text-thread">/</span> {eyebrow}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  index,
  title,
  italic,
  caption,
}: {
  index: string;
  title: string;
  italic?: string;
  caption?: string;
}) {
  return (
    <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <div className="mono mb-3 text-xs text-muted-foreground">{index}</div>
        <h2 className="text-balance font-serif text-4xl leading-[1.05] md:text-6xl">
          {title}{" "}
          {italic ? <span className="serif-italic text-thread">{italic}</span> : null}
        </h2>
      </div>
      {caption ? (
        <p className="mono max-w-xs text-xs leading-relaxed text-muted-foreground md:text-right">
          {caption}
        </p>
      ) : null}
    </div>
  );
}

export function HairlineCard({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl bg-card/40 p-6 backdrop-blur-sm transition-colors",
        "hairline hover:border-thread/40",
        className,
      )}
      {...props}
    >
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-thread/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      {children}
    </div>
  );
}

export function MonoTag({
  children,
  variant = "default",
}: {
  children: ReactNode;
  variant?: "default" | "thread";
}) {
  return (
    <span
      className={cn(
        "mono inline-flex items-center rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.15em]",
        variant === "thread"
          ? "border border-thread/40 bg-thread/5 text-thread"
          : "border border-border bg-muted/40 text-muted-foreground",
      )}
    >
      {children}
    </span>
  );
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

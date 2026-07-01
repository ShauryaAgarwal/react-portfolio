import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import heroImg from "@/assets/hero-background-1.jpg";
import { Particles } from "./Particles";

const ROLES = [
  "Software Development Engineer",
  "AI / Computer Vision Builder",
  "Security-Minded Engineer",
  "Full-Stack Systems Builder",
  "MS CS · Georgia Tech",
];

export function Hero() {
  const reduced = useReducedMotion();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % ROLES.length), 2600);
    return () => clearInterval(t);
  }, [reduced]);

  return (
    <section
      id="hero"
      data-section="hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden"
    >
      {/* Portrait background — primary visual of this section */}
      <img
        src={heroImg}
        alt=""
        aria-hidden
        width={1280}
        height={1600}
        className="absolute inset-0 h-full w-full object-cover object-[58%_center] opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/60 to-background/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-background/50" />

      <Particles density={82} />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-6 pb-40 pt-40 md:px-10 md:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-7xl"
        >
          <div className="mono mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-thread">
            <span className="h-px w-10 bg-thread" />
            Portfolio · 2026
          </div>

          {/* Name — primary, fancy, animated gold-luminous gradient */}
          <h1 className="overflow-visible text-balance font-serif leading-none tracking-tight text-[clamp(3.8rem,13vw,6.5rem)] md:whitespace-nowrap md:text-[clamp(6.5rem,10.7vw,8.4rem)] lg:text-[clamp(8.6rem,10vw,10.25rem)]">
            <span className="serif-italic text-gradient-thread inline-block px-[0.035em] py-[0.1em] leading-[1.16]">
              Shaurya Agarwal
            </span>
          </h1>

          {/* Tagline — secondary, flat gold thread */}
          <p className="mt-6 max-w-5xl font-serif leading-[1.05] tracking-tight text-foreground/90 text-3xl md:text-5xl lg:text-6xl">
            Engineering <span className="serif-italic text-thread">at the seam</span> of systems
            &amp; minds.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <span className="mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Currently
            </span>
            <span className="relative h-6 overflow-hidden">
              <motion.span
                key={idx}
                initial={{ y: 20, opacity: 0, filter: "blur(6px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="mono inline-block text-xs uppercase tracking-[0.25em] text-foreground"
              >
                {ROLES[idx]}
              </motion.span>
            </span>
          </div>

          <p className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Software engineer at Amazon Web Services working across cloud infrastructure, computer
            vision, and applied security. Georgia Tech CS grad student focused on machine learning,
            with selected work, research, and projects collected here.
          </p>
        </motion.div>
      </div>

      <motion.button
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-label="Scroll to about"
      >
        <span className="mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="h-10 w-px bg-gradient-to-b from-thread to-transparent"
        />
      </motion.button>
    </section>
  );
}

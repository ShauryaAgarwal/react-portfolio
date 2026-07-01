import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive((visible.target as HTMLElement).id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.2, 0.5, 1] },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <>
      {/* Desktop pill */}
      <nav className="fixed left-1/2 top-6 z-50 hidden -translate-x-1/2 md:block">
        <div className="glass flex items-center gap-1 rounded-full px-2 py-2 shadow-elegant">
          <button
            onClick={() => go("hero")}
            className="mono group/dot cursor-pointer rounded-full px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-foreground transition-all hover:text-thread focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            aria-label="Top"
          >
            <span className="inline-block transition-transform duration-500 group-hover/dot:rotate-180">
              ◆
            </span>
          </button>
          <span className="mx-1 h-4 w-px bg-border" />
          {SECTIONS.slice(1).map((s) => (
            <button
              key={s.id}
              onClick={() => go(s.id)}
              className={cn(
                "mono group/nav relative cursor-pointer rounded-full px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                active === s.id
                  ? "text-thread"
                  : "text-muted-foreground hover:bg-thread/5 hover:text-foreground",
              )}
            >
              <span className="relative z-10">{s.label}</span>
              {active === s.id && (
                <>
                  <span className="absolute inset-x-2 -bottom-0.5 h-px bg-thread/70" />
                  <span className="absolute left-1/2 top-1 h-1 w-1 -translate-x-1/2 rounded-full bg-thread shadow-[0_0_8px_var(--thread)]" />
                </>
              )}
              <span className="pointer-events-none absolute inset-x-2 -bottom-0.5 h-px origin-center scale-x-0 bg-thread/40 transition-transform duration-300 group-hover/nav:scale-x-100" />
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile bottom dock */}
      <nav className="fixed inset-x-3 bottom-3 z-50 md:hidden">
        <div className="glass flex items-center justify-between rounded-full px-4 py-3 shadow-elegant">
          <button
            onClick={() => go("hero")}
            className="mono rounded-md text-[11px] uppercase tracking-[0.2em] text-thread focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            Portfolio
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="mono rounded-md text-[11px] uppercase tracking-[0.2em] text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            aria-label="Toggle menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
        {open && (
          <div className="glass mt-2 rounded-2xl p-3 shadow-elegant">
            <ul className="flex flex-col">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => go(s.id)}
                    className={cn(
                      "mono w-full rounded-lg px-3 py-3 text-left text-xs uppercase tracking-[0.2em] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                      active === s.id ? "bg-thread/10 text-thread" : "text-muted-foreground",
                    )}
                  >
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </>
  );
}

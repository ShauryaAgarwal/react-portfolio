import { useEffect, useRef, useState } from "react";

/**
 * Page-traversing silk thread.
 * Generates a smooth curving SVG path between section anchor points
 * and animates stroke-dashoffset based on scroll progress.
 */
export function SilkThread() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [d, setD] = useState("");
  const [length, setLength] = useState(0);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const build = () => {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-section]"),
      );
      if (!sections.length) return;
      const total = document.documentElement.scrollHeight;
      setHeight(total);

      const points = sections.map((el, i) => {
        const rect = el.getBoundingClientRect();
        const y = rect.top + window.scrollY + rect.height / 2;
        // alternate sides; clamp to viewport
        const w = window.innerWidth;
        const xBase = i % 2 === 0 ? w * 0.18 : w * 0.82;
        return { x: xBase, y };
      });

      // Smooth cubic bezier through points
      let pathD = `M ${points[0].x} ${points[0].y}`;
      for (let i = 0; i < points.length - 1; i++) {
        const p0 = points[i];
        const p1 = points[i + 1];
        const cy = (p0.y + p1.y) / 2;
        pathD += ` C ${p0.x} ${cy}, ${p1.x} ${cy}, ${p1.x} ${p1.y}`;
      }
      setD(pathD);
      requestAnimationFrame(() => {
        if (pathRef.current) setLength(pathRef.current.getTotalLength());
      });
    };

    build();
    const onResize = () => build();
    window.addEventListener("resize", onResize);
    // Rebuild after fonts/layout settle
    const t1 = setTimeout(build, 400);
    const t2 = setTimeout(build, 1200);
    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    if (!length) return;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, window.scrollY / max));
      if (pathRef.current) {
        pathRef.current.style.strokeDashoffset = `${length * (1 - progress)}`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [length]);

  return (
    <svg
      ref={svgRef}
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden opacity-60 mix-blend-screen md:block"
      style={{ height: height || "100%", width: "100%" }}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="thread-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.78 0.11 75 / 0)" />
          <stop offset="20%" stopColor="oklch(0.78 0.11 75 / 0.7)" />
          <stop offset="80%" stopColor="oklch(0.86 0.018 90 / 0.5)" />
          <stop offset="100%" stopColor="oklch(0.78 0.11 75 / 0)" />
        </linearGradient>
        <filter id="thread-glow">
          <feGaussianBlur stdDeviation="2" />
        </filter>
      </defs>
      {/* Soft glow underlay */}
      <path
        d={d}
        fill="none"
        stroke="url(#thread-grad)"
        strokeWidth="3"
        strokeLinecap="round"
        filter="url(#thread-glow)"
        opacity="0.28"
        style={{
          strokeDasharray: length,
          strokeDashoffset: length,
        }}
      />
      {/* Crisp thread */}
      <path
        ref={pathRef}
        d={d}
        fill="none"
        stroke="url(#thread-grad)"
        strokeWidth="1"
        strokeLinecap="round"
        style={{
          strokeDasharray: length,
          strokeDashoffset: length,
          transition: "stroke-dashoffset 0.15s linear",
        }}
      />
    </svg>
  );
}

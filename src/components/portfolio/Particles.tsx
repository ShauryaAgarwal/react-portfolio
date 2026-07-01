import { useEffect, useRef } from "react";

/**
 * Lightweight canvas particle drift — gold dust on ink.
 * Pauses when offscreen; respects reduced motion.
 */
export function Particles({ density = 60 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let running = true;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const W = () => canvas.clientWidth;
    const H = () => canvas.clientHeight;
    const particles = Array.from({ length: density }, () => {
      const sparkle = Math.random() < 0.12;
      return {
        x: Math.random() * W(),
        y: Math.random() * H(),
        r: sparkle ? Math.random() * 1.3 + 1.5 : Math.random() * 1.2 + 0.3,
        vx: (Math.random() - 0.5) * 0.15,
        vy: -Math.random() * 0.25 - 0.05,
        a: Math.random() * 0.6 + 0.2,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.7 + 0.35,
        wobble: Math.random() * 0.5 + 0.15,
        silver: Math.random() < 0.22,
        sparkle,
      };
    });

    let frame = 0;
    const tick = () => {
      if (!running) return;
      frame++;
      const t = frame / 60;
      ctx.clearRect(0, 0, W(), H());
      for (const p of particles) {
        p.x += p.vx + Math.sin(t * p.wobble + p.phase) * 0.035;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = H() + 10;
          p.x = Math.random() * W();
        }
        if (p.x < -10) p.x = W() + 10;
        if (p.x > W() + 10) p.x = -10;

        const twinkle = 0.55 + 0.45 * Math.sin(t * p.twinkleSpeed + p.phase);
        const alpha = p.a * twinkle * (p.silver ? 0.5 : 0.55);
        const fill = p.silver
          ? `oklch(0.86 0.018 90 / ${alpha})`
          : `oklch(0.85 0.11 75 / ${alpha})`;

        if (p.sparkle) {
          ctx.save();
          ctx.shadowBlur = 5;
          ctx.shadowColor = p.silver ? "oklch(0.86 0.018 90 / 0.7)" : "oklch(0.85 0.11 75 / 0.7)";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = fill;
          ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = fill;
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting && !reduced;
      if (running) tick();
      else cancelAnimationFrame(raf);
    });
    io.observe(canvas);

    if (!reduced) tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      io.disconnect();
    };
  }, [density]);

  return (
    <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
  );
}

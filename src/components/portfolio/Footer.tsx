export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 border-t border-border/60 px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 md:flex-row md:items-center">
        <div className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          © {year} · Hand-built with intent
        </div>
        <div className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Designed &amp; engineered as one piece · v1
        </div>
      </div>
    </footer>
  );
}

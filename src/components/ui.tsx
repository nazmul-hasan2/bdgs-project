import { useEffect, useRef, useState, type ReactNode } from "react";

/* Scroll-triggered reveal wrapper */
export function Reveal({
  children,
  delay = 0,
  y = 30,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Fallback for browsers / test environments without IntersectionObserver
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : `translateY(${y}px)`,
        transition: `opacity .9s cubic-bezier(.16,1,.3,1) ${delay}ms, transform .9s cubic-bezier(.16,1,.3,1) ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}

/* Cursor spotlight glow (desktop only) */
export function Spotlight() {
  const [pos, setPos] = useState({ x: 400, y: 300 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      // only glow over dark sections
      const el = document.elementFromPoint(e.clientX, e.clientY);
      setActive(Boolean(el?.closest("[data-glow]")));
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden mix-blend-screen transition-opacity duration-500 lg:block"
      style={{ opacity: active ? 1 : 0 }}
    >
      <div
        className="absolute h-[520px] w-[520px] rounded-full blur-[90px]"
        style={{
          left: pos.x - 260,
          top: pos.y - 260,
          background:
            "radial-gradient(circle, rgba(214,255,63,0.10) 0%, rgba(47,217,163,0.06) 40%, transparent 70%)",
        }}
      />
    </div>
  );
}

/* Numbered eyebrow label */
export function Eyebrow({
  index,
  label,
  tone = "lime",
}: {
  index: string;
  label: string;
  tone?: "lime" | "ink";
}) {
  const isLime = tone === "lime";
  return (
    <div className="flex items-center gap-4">
      <span
        className={`font-mono text-xs tracking-[0.3em] ${isLime ? "text-lime" : "text-ink/60"}`}
      >
        {index}
      </span>
      <span className={`h-px w-10 ${isLime ? "bg-lime/50" : "bg-ink/25"}`} />
      <span
        className={`text-xs font-semibold uppercase tracking-[0.3em] ${
          isLime ? "text-bone/70" : "text-ink/70"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

/* Infinite marquee row */
export function Marquee({
  items,
  reverse = false,
  slow = false,
  className = "",
  separator = "✦",
}: {
  items: string[];
  reverse?: boolean;
  slow?: boolean;
  className?: string;
  separator?: string;
}) {
  const track = (
    <>
      {items.map((item, i) => (
        <span key={`a-${i}`} className="flex shrink-0 items-center gap-6 whitespace-nowrap">
          {item}
          <span className="opacity-40">{separator}</span>
        </span>
      ))}
    </>
  );

  return (
    <div className={`marquee-paused flex overflow-hidden ${className}`}>
      <div
        className={`flex w-max gap-6 ${
          reverse ? "marquee-track-rev" : slow ? "marquee-track-slow" : "marquee-track"
        }`}
      >
        {track}
        {track}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

// Sections double as the route: each is a nav link and a stop on the line along the
// header's bottom edge. The plane reaches a stop when you reach that section, and the
// maroon line behind it is the distance flown.
const STOPS = [
  { id: "top", label: "Home" },
  { id: "updates", label: "Updates" },
  { id: "experience", label: "Experience" },
  { id: "concerts", label: "Concerts" },
  { id: "contact", label: "Contact" },
];

// Lucide "plane": drawn pointing up-right, rotated 45deg to face right.
const PLANE =
  "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z";

export default function Header() {
  const fill = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const dots = useRef<(HTMLAnchorElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const fillEl = fill.current;
    const planeEl = plane.current;
    if (!fillEl || !planeEl) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const last = STOPS.length - 1;
    let target = 0; // 0..1 along the route
    let current = 0;
    let raf = 0;
    let lastActive = 0;

    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const anchors = STOPS.map((s, i) => {
        if (i === 0) return 0;
        const el = document.getElementById(s.id);
        const top = el ? el.getBoundingClientRect().top + y - window.innerHeight * 0.4 : 0;
        return Math.min(top, max);
      });
      anchors[last] = max;
      let i = 0;
      while (i < last - 1 && y >= anchors[i + 1]) i++;
      const span = Math.max(1, anchors[i + 1] - anchors[i]);
      const t = Math.min(1, Math.max(0, (y - anchors[i]) / span));
      target = (i + t) / last;

      const a = y >= max - 4 ? last : i;
      if (a !== lastActive) {
        lastActive = a;
        setActive(a);
      }
    };

    const frame = () => {
      current = reduced ? target : current + (target - current) * 0.12;
      const pct = `${current * 100}%`;
      fillEl.style.width = pct;
      planeEl.style.left = pct;
      dots.current.forEach((d, i) => {
        if (d) d.dataset.passed = current >= i / last - 0.005 ? "1" : "0";
      });
      raf = requestAnimationFrame(frame);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-5xl items-center justify-between gap-4 px-6">
        <a href="#top" className="text-xl font-black tracking-tighter">
          PC
        </a>
        <nav aria-label="Sections" className="flex gap-x-5 font-mono text-[11px] uppercase tracking-widest md:gap-x-8">
          {STOPS.slice(1).map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={active === i + 1 ? "true" : undefined}
              className="border-b border-transparent pb-0.5 text-muted transition-colors hover:text-accent aria-[current=true]:border-accent aria-[current=true]:text-ink"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </div>

      {/* The route: a hairline aligned to the page column, with maroon fill, stops and the plane. */}
      <div className="mx-auto max-w-5xl px-6 pt-2">
        <div aria-hidden className="relative h-px w-full bg-line">
          <div ref={fill} className="absolute left-0 top-0 h-[2px] bg-accent" style={{ width: 0 }} />
          {STOPS.map((s, i) => (
            <a
              key={s.id}
              ref={(el) => {
                dots.current[i] = el;
              }}
              href={`#${s.id}`}
              tabIndex={-1}
              aria-label={s.label}
              className="route-stop absolute top-0 grid h-4 w-4 -translate-x-1/2 -translate-y-1/2 place-items-center"
              style={{ left: `${(i / (STOPS.length - 1)) * 100}%` }}
            >
              <span className="route-stop-dot block h-[7px] w-[7px] rounded-full border border-line bg-paper" />
            </a>
          ))}
          <div
            ref={plane}
            className="pointer-events-none absolute bottom-[7px] left-0 -translate-x-1/2"
            style={{ left: 0 }}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 rotate-45 text-accent" fill="currentColor">
              <path d={PLANE} />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
}

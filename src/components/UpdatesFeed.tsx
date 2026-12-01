"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Update } from "@/data/content";

const fmt = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

// Shows roughly three updates at a time; the rest scroll, with a blur at whichever
// edge still has hidden entries.
export default function UpdatesFeed({ items }: { items: Update[] }) {
  const sorted = [...items].sort((a, b) => b.date.localeCompare(a.date));
  const box = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ top: false, bottom: false });

  const measure = useCallback(() => {
    const el = box.current;
    if (!el) return;
    setEdge({
      top: el.scrollTop > 4,
      bottom: el.scrollTop + el.clientHeight < el.scrollHeight - 4,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, items]);

  const fade = (dir: "top" | "bottom", on: boolean) => (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 z-10 h-24 backdrop-blur-[3px] transition-opacity duration-300 ${
        dir === "top"
          ? "top-0 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          : "bottom-0 [mask-image:linear-gradient(to_top,black,transparent)]"
      } ${on ? "opacity-100" : "opacity-0"}`}
      style={{
        background: `linear-gradient(to ${dir === "top" ? "bottom" : "top"}, var(--paper), transparent)`,
      }}
    />
  );

  return (
    <div className="relative">
      {fade("top", edge.top)}
      <div
        ref={box}
        onScroll={measure}
        tabIndex={0}
        aria-label="Updates, scrollable"
        className="max-h-[18rem] overflow-y-auto py-1 pl-2 pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <ol className="relative ml-1.5 border-l-2 border-line">
          {sorted.map((u) => (
            <li key={u.date + u.text} className="relative pb-8 pl-7 last:pb-0">
              <span className="absolute -left-[7px] top-2 block h-3 w-3 rounded-full bg-accent ring-4 ring-paper" />
              <div className="flex flex-wrap items-center gap-3">
                <time dateTime={u.date} className="font-mono text-xs uppercase tracking-widest text-muted">
                  {fmt.format(new Date(u.date))}
                </time>
                {u.tag && (
                  <span className="rounded-full border border-accent px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-accent">
                    {u.tag}
                  </span>
                )}
              </div>
              <p className="mt-2 max-w-2xl text-2xl font-extrabold leading-snug tracking-tight md:text-3xl">
                {u.text}
              </p>
              {u.link && (
                <a
                  href={u.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block font-mono text-sm font-bold text-accent hover:underline"
                >
                  {u.link.label} &rarr;
                </a>
              )}
            </li>
          ))}
        </ol>
      </div>
      {fade("bottom", edge.bottom)}
    </div>
  );
}

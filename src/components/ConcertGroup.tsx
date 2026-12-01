"use client";

import { useEffect, useState } from "react";
import type { Concert } from "@/data/content";

const fmt = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

type Clip = { title: string; src: string };

function embedUrl(src: string): string | null {
  const m = src.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{11})/);
  return m ? `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0` : null;
}

export default function ConcertGroup({
  label,
  rows,
  muted,
}: {
  label: string;
  rows: Concert[];
  muted?: boolean;
}) {
  const [clip, setClip] = useState<Clip | null>(null);

  useEffect(() => {
    if (!clip) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setClip(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [clip]);

  if (!rows.length) return null;

  return (
    <div className="mb-8 last:mb-0">
      <h3 className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">{label}</h3>
      <ul className="divide-y divide-line border-y border-line">
        {rows.map((c) => (
          <li key={c.artist + (c.date ?? "")} className="flex items-center gap-4 py-4 md:gap-6">
            {c.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={c.photo}
                alt={c.venue ? `${c.artist} at ${c.venue}` : c.artist}
                width={800}
                height={600}
                loading="lazy"
                className={`aspect-[4/3] w-24 shrink-0 object-cover md:w-36 ${muted ? "opacity-80" : ""}`}
              />
            ) : (
              <div aria-hidden className="aspect-[4/3] w-24 shrink-0 bg-paper-deep md:w-36" />
            )}

            <div className={`grid min-w-0 flex-1 gap-x-4 gap-y-1 md:grid-cols-[8rem_1fr] md:items-baseline ${muted ? "text-muted" : ""}`}>
              {c.date ? (
                <time dateTime={c.date} className="font-mono text-sm">
                  {fmt.format(new Date(c.date))}
                </time>
              ) : (
                <span className="font-mono text-sm">Date TBD</span>
              )}
              <div>
                <p className="text-xl font-extrabold md:text-2xl">{c.artist}</p>
                {(c.venue || c.city) && (
                  <p className="text-sm">{[c.venue, c.city].filter(Boolean).join(", ")}</p>
                )}
              </div>
            </div>

            {c.video && (
              <button
                type="button"
                onClick={() => setClip({ title: c.venue ? `${c.artist} · ${c.venue}` : c.artist, src: c.video! })}
                className="shrink-0 rounded-full border border-accent px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-accent transition-colors hover:bg-accent hover:text-paper"
              >
                &#9654; Clip
              </button>
            )}
          </li>
        ))}
      </ul>

      {clip && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={clip.title}
          className="fixed inset-0 z-[60] grid place-items-center bg-ink/80 p-4 backdrop-blur-sm"
          onClick={() => setClip(null)}
        >
          <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between text-paper">
              <span className="font-mono text-xs uppercase tracking-widest">{clip.title}</span>
              <button
                type="button"
                onClick={() => setClip(null)}
                className="font-mono text-xs uppercase tracking-widest hover:underline"
              >
                Close &times;
              </button>
            </div>
            <div className="aspect-video w-full bg-ink">
              {embedUrl(clip.src) ? (
                <iframe
                  src={embedUrl(clip.src)!}
                  title={clip.title}
                  allow="autoplay; encrypted-media; fullscreen"
                  allowFullScreen
                  className="h-full w-full"
                />
              ) : (
                <video src={clip.src} controls autoPlay playsInline className="h-full w-full" />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

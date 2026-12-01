"use client";

import { useEffect, useState } from "react";

type Session = "open" | "closed";
type Market = { session: Session; history: number[] };

const START = 100;
const MAX_POINTS = 48;

// NYSE regular hours in New York time. Holidays are not modelled.
function getSession(now = new Date()): Session {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const weekday = get("weekday");
  const minutes = (Number(get("hour")) % 24) * 60 + Number(get("minute"));
  const isWeekday = weekday !== "Sat" && weekday !== "Sun";
  return isWeekday && minutes >= 570 && minutes < 960 ? "open" : "closed";
}

// Deterministic "last close" so the closed state is stable between visits.
function lastClose(now = new Date()): number {
  const seed = now.getUTCFullYear() * 400 + now.getUTCMonth() * 31 + now.getUTCDate();
  const r = Math.sin(seed * 9301 + 49297) * 233280;
  return START + (r - Math.floor(r) - 0.5) * 3;
}

// Monochrome on purpose: the ticker uses ink and grey only, so the maroon accent stays the one colour.
export default function Ticker() {
  const [market, setMarket] = useState<Market | null>(null);

  useEffect(() => {
    const tick = () =>
      setMarket((prev) => {
        const session = getSession();
        if (session === "closed") return { session, history: [lastClose()] };
        const base = prev && prev.session === "open" ? prev.history : [START];
        const next = base[base.length - 1] + (Math.random() - 0.5) * 0.9;
        return { session, history: [...base, next].slice(-MAX_POINTS) };
      });
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1500);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  const price = market?.history[market.history.length - 1] ?? START;
  const change = price - START;
  const pct = (change / START) * 100;
  const session = market?.session ?? "closed";
  const arrow = change >= 0 ? "▲" : "▼";
  const sign = change >= 0 ? "+" : "";

  return (
    <div>
      <div className="inline-flex items-center gap-4 rounded-full border border-line px-5 py-3 font-mono text-sm">
        <span className="font-bold">$PC</span>
        <span className="font-bold">{price.toFixed(2)}</span>
        <span className="text-muted">
          {session === "closed" ? "Market closed" : `${arrow} ${sign}${change.toFixed(2)} (${sign}${pct.toFixed(2)}%)`}
        </span>
        <Spark points={market?.history ?? []} />
      </div>
      <p className="mt-3 font-mono text-xs text-muted">Simulated ticker. Live Mon-Fri 9:30-4:00 ET.</p>
    </div>
  );
}

function Spark({ points }: { points: number[] }) {
  if (points.length < 2) {
    return <span className="block h-5 w-16 border-b border-dashed border-line" />;
  }
  const min = Math.min(...points);
  const span = Math.max(...points) - min || 1;
  const d = points
    .map((p, i) => {
      const x = (i / (MAX_POINTS - 1)) * 64;
      const y = 19 - ((p - min) / span) * 18;
      return `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg width="64" height="20" viewBox="0 0 64 20" aria-hidden>
      <path d={d} fill="none" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

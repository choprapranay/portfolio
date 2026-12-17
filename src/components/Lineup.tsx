import type { Concert } from "@/data/content";

export default function Lineup({ concerts }: { concerts: Concert[] }) {
  const past = concerts.filter((c) => !c.upcoming);
  const headliners = past.filter((c) => c.top).slice(0, 3);
  const others = new Map<string, number>();
  for (const c of past) if (!headliners.includes(c)) others.set(c.artist, (others.get(c.artist) ?? 0) + 1);
  const next = concerts.filter((c) => c.upcoming);

  return (
    <div>
      <ul className="space-y-1">
        {headliners.map((c) => (
          <li
            key={c.artist}
            className="display uppercase text-[clamp(2rem,5.4vw,4.25rem)] !leading-[0.95] text-[var(--maroon)]"
            style={{ fontWeight: 900, fontStretch: "125%" }}
          >
            {c.artist}
          </li>
        ))}
      </ul>

      <ul className="display mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[clamp(1.125rem,2vw,1.5rem)] uppercase !leading-tight" style={{ fontWeight: 700, fontStretch: "110%" }}>
        {[...others].map(([artist, n]) => (
          <li key={artist}>
            {artist}
            {n > 1 && <span className="ml-1 align-super text-xs text-[var(--mute)]"><span className="sr-only"> seen </span>{n}×</span>}
          </li>
        ))}
      </ul>

      {next.length > 0 && (
        <p className="ui mt-9 flex flex-wrap items-center gap-3 text-lg">
          <span className="rounded-full bg-[var(--accent)] px-4 py-1.5 text-[15px] text-[var(--ink)]">Next up</span>
          {next.map((c) => c.artist).join(", ")}
        </p>
      )}
    </div>
  );
}

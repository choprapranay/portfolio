import type { Concert } from "@/data/content";

const fmt = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function ConcertRows({ title, rows, soon }: { title: string; rows: Concert[]; soon?: boolean }) {
  if (!rows.length) return null;
  return (
    <section className="mt-14 first:mt-0">
      <h2 className="display mb-4 text-[1.75rem] text-[var(--maroon)]" style={{ fontWeight: 800, fontStretch: "110%" }}>
        {title}
      </h2>
      <ul className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
        {rows.map((c, i) => {
          const place = [c.venue, c.city].filter(Boolean).join(", ");
          return (
            <li key={c.artist + i} className="flex items-center gap-5 py-4">
              {c.photo ? (
                <img
                  src={c.photo}
                  alt={c.venue ? `${c.artist} at ${c.venue}` : `${c.artist} show photo`}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="aspect-[4/3] w-24 shrink-0 rounded-2xl object-cover sm:w-32"
                />
              ) : (
                <div aria-hidden className="aspect-[4/3] w-24 shrink-0 rounded-2xl bg-[var(--wash)] sm:w-32" />
              )}
              <div className="min-w-0 flex-1">
                <p className="display text-xl !leading-tight sm:text-2xl" style={{ fontWeight: 800, fontStretch: "108%" }}>
                  {c.artist}
                </p>
                {(c.date || soon) && (
                  <p className="text-base text-[var(--mute)]">{c.date ? fmt.format(new Date(c.date)) : "Date to be announced"}</p>
                )}
                {place && <p className="text-base text-[var(--mute)]">{place}</p>}
              </div>
              {c.video && (
                <a href={c.video} target="_blank" rel="noreferrer" className="ui flex min-h-11 shrink-0 items-center rounded-full border-2 border-[var(--maroon)] px-4 text-[15px] text-[var(--maroon)] transition-colors duration-200 hover:bg-[var(--maroon)] hover:text-[var(--paper)]">
                  Watch clip
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

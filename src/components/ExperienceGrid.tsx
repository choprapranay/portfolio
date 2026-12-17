import type { Experience } from "@/data/content";

export default function ExperienceGrid({ items }: { items: Experience[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((e, i) => {
        const featured = i === 0;
        return (
          <li
            key={e.role + e.org}
            className={`flex flex-col rounded-2xl border-2 border-[var(--maroon)] p-6 ${
              featured ? "bg-[var(--maroon)] text-[var(--paper)]" : "bg-[var(--wash)]/60"
            }`}
          >
            <p className={`text-base ${featured ? "text-[var(--paper)]/80" : "text-[var(--mute)]"}`}>{e.period}</p>
            <h3
              className={`display mt-3 text-[1.5rem] !leading-tight ${featured ? "" : "text-[var(--maroon)]"}`}
              style={{ fontWeight: 800, fontStretch: "108%" }}
            >
              {e.org}
            </h3>
            <p className="mt-1 font-semibold">
              {e.role}, {e.place}
            </p>
            <p className="mt-3">{e.blurb}</p>
          </li>
        );
      })}
    </ul>
  );
}

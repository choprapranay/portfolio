import type { Experience } from "@/data/content";

export default function ExperienceTimeline({ items }: { items: Experience[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {items.map((e) => (
        <li key={e.role + e.org} className="group flex flex-col border-2 border-ink bg-paper-deep/40 p-6 transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-paper">
          <span className="font-mono text-xs uppercase tracking-widest text-muted transition-colors group-hover:text-paper/70">{e.period}</span>
          <h3 className="mt-2 text-2xl font-extrabold tracking-tight">{e.role}</h3>
          <p className="mt-1 font-bold">
            {e.org} <span className="font-medium text-muted transition-colors group-hover:text-paper/70">· {e.place}</span>
          </p>
          <p className="mt-3">{e.blurb}</p>
        </li>
      ))}
    </ul>
  );
}

import Link from "next/link";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import UpdatesFeed from "@/components/UpdatesFeed";
import ConcertGroup from "@/components/ConcertGroup";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import { SITE_DESCRIPTION, SITE_URL } from "@/data/site";
import { updates, concerts, experience, profile } from "@/data/content";

export function Section({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-6 py-12 md:py-14">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2 className="text-4xl font-black tracking-tighter md:text-6xl">{title}</h2>
        {note && <span className="font-mono text-xs uppercase tracking-widest text-muted">{note}</span>}
      </div>
      {children}
    </section>
  );
}

export default function HomePage() {
  const upcoming = concerts.filter((c) => c.upcoming);
  const past = concerts.filter((c) => !c.upcoming);
  const top = past.filter((c) => c.top).slice(0, 3);

  return (
    <main className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            url: SITE_URL,
            description: SITE_DESCRIPTION,
            email: `mailto:${profile.email}`,
            jobTitle: "Data Engineer",
            worksFor: { "@type": "Organization", name: "Picton Investments" },
            alumniOf: { "@type": "CollegeOrUniversity", name: "University of Toronto" },
            sameAs: profile.links.filter((l) => l.label !== "Resume").map((l) => l.href),
          }).replace(/</g, String.fromCharCode(92) + "u003c"),
        }}
      />
      <Header />
      <div className="relative z-10">
      <Hero about={profile.about} />

      <Section id="updates" title="Excited to share">
        <UpdatesFeed items={updates} />
      </Section>

      <Section id="experience" title="Experience">
        <ExperienceTimeline items={experience} />
      </Section>

      <Section id="concerts" title="Concerts" note={`${past.length} attended`}>
        <ConcertGroup label="Upcoming" rows={upcoming} />
        <ConcertGroup label="All-time top 3" rows={top} />
        <Link
          href="/concerts"
          className="mt-6 inline-block font-mono text-xs font-bold uppercase tracking-widest text-accent hover:underline"
        >
          All {past.length} concerts &rarr;
        </Link>
      </Section>

      <footer id="contact" className="border-t border-line">
        <div className="mx-auto max-w-5xl px-6 py-14">
          <a
            href={`mailto:${profile.email}`}
            className="text-4xl font-black tracking-tighter hover:text-accent md:text-7xl"
          >
            Let&apos;s talk &rarr;
          </a>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 font-mono text-sm">
            {profile.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="hover:underline">
                {l.label}
              </a>
            ))}
          </div>
          <p className="mt-10 font-mono text-xs text-muted">
            &copy; {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </footer>
      </div>
    </main>
  );
}

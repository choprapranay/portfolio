import Link from "next/link";
import ConcertGroup from "@/components/ConcertGroup";
import { concerts } from "@/data/content";

export const metadata = {
  title: "Concerts",
  description: "Every concert Pranay Chopra has been to, plus what's coming up next.",
  alternates: { canonical: "/concerts" },
};

export default function ConcertsPage() {
  const upcoming = concerts.filter((c) => c.upcoming);
  const past = concerts.filter((c) => !c.upcoming);
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <Link href="/#concerts" className="font-mono text-xs uppercase tracking-widest text-muted hover:text-accent">
        &larr; Back
      </Link>
      <div className="mb-8 mt-6 flex items-baseline justify-between gap-4">
        <h1 className="text-5xl font-black tracking-tighter md:text-7xl">Concerts</h1>
        <span className="font-mono text-xs uppercase tracking-widest text-muted">{past.length} attended</span>
      </div>
      <ConcertGroup label="Upcoming" rows={upcoming} />
      <ConcertGroup label="Been there" rows={past} muted />
    </main>
  );
}

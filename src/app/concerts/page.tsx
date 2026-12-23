import ConcertRows from "@/components/ConcertRows";
import Lineup from "@/components/Lineup";
import { WRAP } from "@/components/wrap";
import { concerts } from "@/data/content";

export const metadata = { title: "Concerts" };

export default function Concerts() {
  const upcoming = concerts.filter((c) => c.upcoming);
  const past = concerts.filter((c) => !c.upcoming);
  return (
    <div className={`${WRAP} pt-24 pb-20 md:pt-28 md:pb-28`}>
      <h1 className="name !text-[clamp(2.5rem,min(13vw,20vh),9rem)]" style={{ mixBlendMode: "normal" }}>
        Concerts
      </h1>
      <p className="mt-4 max-w-[44ch]">{past.length} shows so far, and what&apos;s coming next.</p>

      <div className="mt-10 grid gap-12 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-5">
          <Lineup concerts={concerts} />
        </div>
        <div className="md:col-span-7">
          <ConcertRows title="Coming up" rows={upcoming} soon />
          <ConcertRows title="Been there" rows={past} />
        </div>
      </div>
    </div>
  );
}

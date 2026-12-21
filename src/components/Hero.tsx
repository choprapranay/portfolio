import Link from "next/link";
import { WRAP } from "./wrap";

const linkCls = "link";

function withLinks(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return part;
    return m[2].startsWith("/") ? (
      <Link key={i} href={m[2]} className={linkCls}>
        {m[1]}
      </Link>
    ) : (
      <a key={i} href={m[2]} target="_blank" rel="noreferrer" className={linkCls}>
        {m[1]}
      </a>
    );
  });
}

function Letters({ word, from }: { word: string; from: number }) {
  return (
    <span aria-hidden className="block whitespace-nowrap">
      {[...word].map((c, i) => (
        <span key={i} className="ch" style={{ "--i": from + i } as React.CSSProperties}>
          {c}
        </span>
      ))}
    </span>
  );
}

export default function Hero({ about }: { about: string[] }) {
  return (
    <section className="relative isolate overflow-x-clip">
      <div
        aria-hidden
        className="disc absolute -right-[12vw] top-24 -z-10 aspect-square w-[60vw] rounded-full md:-right-[8vw] md:top-24 md:w-[42rem]"
      />
      <div className="w-full px-5 pt-28 md:px-8 md:pt-36">
        <h1 className="name" aria-label="Pranay Chopra">
          <Letters word="Pranay" from={0} />
          <Letters word="Chopra" from={6} />
        </h1>
      </div>

      <div className={WRAP}>
      <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-7 md:col-start-5">
          <p className="display text-[clamp(1.5rem,2.6vw,2.125rem)] !leading-[1.15] text-[var(--ink)]" style={{ fontWeight: 700 }}>
            {about[0]}
          </p>
          <div className="mt-5 max-w-[62ch] space-y-4">
            {about.slice(1).map((p) => (
              <p key={p}>{withLinks(p)}</p>
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}

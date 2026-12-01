import Ticker from "./Ticker";

// Renders [text](url) as a link.
function withLinks(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? (
      <a
        key={i}
        href={m[2]}
        target="_blank"
        rel="noreferrer"
        className="underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
      >
        {m[1]}
      </a>
    ) : (
      part
    );
  });
}

export default function Hero({ about }: { about: string[] }) {
  return (
    <section id="top" className="mx-auto max-w-5xl px-6 pt-32 pb-0 md:pt-40">
      <p className="font-mono text-xs uppercase tracking-widest text-muted">
        Data, DJ, Fintech, CS @ U of T
      </p>
      <div className="mt-5 grid items-start gap-8 md:grid-cols-[1fr_20rem] md:gap-10">
        <h1 className="text-[clamp(3.25rem,13vw,9.5rem)] font-black leading-[0.9] tracking-tighter">
          Pranay
          <br />
          <span className="text-accent">Chopra.</span>
        </h1>

        <div>
          <div className="space-y-4 border-l-2 border-accent pl-5 leading-relaxed">
            {about.map((p, i) => (
              <p key={p} className={i === 0 ? "text-xl font-extrabold leading-snug" : "text-base"}>
                {withLinks(p)}
              </p>
            ))}
          </div>
          <div className="mt-6">
            <Ticker />
          </div>
        </div>
      </div>
    </section>
  );
}

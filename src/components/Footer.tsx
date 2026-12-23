import { profile } from "@/data/content";
import { WRAP } from "./wrap";

// The flyer's back panel: solid maroon ink, paper type.
export default function Footer() {
  return (
    <footer id="contact" className="onmaroon scroll-mt-20 bg-[var(--maroon)] text-[var(--paper)]">
      <div className={`${WRAP} pt-20 pb-10 md:pt-28 md:pb-12`}>
        <h2 className="display tight text-[clamp(3.5rem,13vw,10rem)] !leading-[0.9]" style={{ fontWeight: 900, fontStretch: "125%" }}>
          Let&apos;s talk
        </h2>
        <p className="mt-8 max-w-[34ch] text-xl">
          Working on something with technology, or want to talk music?{" "}
          <a href={`mailto:${profile.email}`} className="underline decoration-[var(--paper)]/70 decoration-[3px] underline-offset-[0.2em] hover:decoration-[var(--paper)]">
            Email me at {profile.email}
          </a>
          .
        </p>
        <ul className="ui mt-10 flex flex-wrap gap-x-8 gap-y-1 text-lg">
          {profile.links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center underline decoration-[var(--paper)]/70 decoration-[3px] underline-offset-[0.2em] hover:decoration-[var(--paper)]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-16 flex flex-wrap items-center justify-between gap-4 text-base text-[var(--paper)]/80">
          <span>&copy; {new Date().getFullYear()} {profile.name}</span>
        </p>
      </div>
    </footer>
  );
}

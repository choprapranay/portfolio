import { WRAP } from "./wrap";

export default function Block({
  id,
  title,
  wide,
  sticky,
  children,
}: {
  id?: string;
  title: string;
  wide?: boolean;
  sticky?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`${WRAP} scroll-mt-20 py-14 md:py-20`}>
      <div className={wide ? "" : "grid gap-8 md:grid-cols-12 md:gap-x-8"}>
        <h2
          className={`display tight self-start text-[clamp(2.5rem,4.2vw,3.5rem)] text-[var(--maroon)] ${
            wide ? "mb-8 md:mb-10" : `md:col-span-4 ${sticky ? "md:sticky md:top-28" : ""}`
          }`}
        >
          {title}
        </h2>
        <div className={wide ? "" : "md:col-span-8"}>{children}</div>
      </div>
    </section>
  );
}

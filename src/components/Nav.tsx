import Link from "next/link";

const LINKS = [
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/concerts", label: "Concerts" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-3 top-3 z-50 mx-auto max-w-[68rem] md:top-4">
      <nav
        aria-label="Main"
        className="flex items-center justify-between gap-2 rounded-full border border-[var(--rule)] bg-[var(--paper)]/90 py-1.5 pl-5 pr-2 backdrop-blur"
      >
        <Link
          href="/"
          aria-label="Pranay Chopra, home"
          className="display flex min-h-11 items-center text-xl text-[var(--maroon)]"
        >
          PC
        </Link>
        <ul className="flex items-center">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="ui flex min-h-11 items-center rounded-full px-2.5 text-[13px] transition-colors duration-200 hover:bg-[var(--maroon)] hover:text-[var(--paper)] sm:px-4 sm:text-[15px]"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

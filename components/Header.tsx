import { CtaLink } from "./CtaLink";
import { LogoBars } from "./LogoBars";

const LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#security", label: "Security" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  return (
    <header className="on-dark absolute inset-x-0 top-0 z-10 text-mist">
      <div className="page-container flex h-(--header-height) items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <LogoBars size={30} />
          <span className="text-2xl font-extrabold tracking-[-0.03em]">
            Kova
          </span>
        </div>
        <nav
          aria-label="Main"
          className="flex items-center gap-7 whitespace-nowrap min-[760px]:rounded-2xl min-[760px]:border min-[760px]:border-white/15 min-[760px]:bg-white/7 min-[760px]:py-1.5 min-[760px]:pr-1.5 min-[760px]:pl-6 min-[760px]:backdrop-blur-lg"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hidden rounded-sm min-[760px]:block"
            >
              {link.label}
            </a>
          ))}
          <CtaLink size="compact" />
        </nav>
      </div>
    </header>
  );
}

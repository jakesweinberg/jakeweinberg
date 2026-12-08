"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { hasBts } from "@/lib/work";

const links = site.portfolioMode
  ? [
      { href: "/", label: "Home" },
      { href: "/projects/", label: "Work" },
      ...(hasBts ? [{ href: "/bts/", label: "BTS" }] : []),
      { href: "/about/", label: "About" },
      { href: "/contact/", label: "Contact" },
    ]
  : [
      { href: "/", label: "Home" },
      { href: "/projects/", label: "Projects" },
      ...(hasBts ? [{ href: "/bts/", label: "BTS" }] : []),
      { href: "/info/", label: "Info" },
    ];

export default function Header() {
  const path = usePathname();
  return (
    <header className="header">
      <Link href="/" className="brand"><span className="brand-mark" aria-hidden>JW</span>{site.shortName}</Link>
      <nav className="nav">
        {links.map((l) => (
          <Link key={l.href} href={l.href} aria-current={(l.href === "/" ? path === "/" : path.startsWith(l.href.slice(0, -1))) ? "page" : undefined}>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

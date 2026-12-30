"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ME, PAGES } from "@/data/site";

export default function Nav() {
  const path = usePathname();
  return (
    <header className="top">
      <Link href="/" className="me">{ME.name}</Link>
      <nav aria-label="Main">
        {PAGES.map((page) => <Link key={page.href} href={page.href} aria-current={path === page.href ? "page" : undefined}>{page.name}</Link>)}
      </nav>
      <a className="cv" href={ME.cv}>CV</a>
    </header>
  );
}

import Link from "next/link";

import { LogoMark } from "@/components/site/logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 text-[12.5px] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <LogoMark className="size-6" />
          <p>Frontend Blueprint: frontend system design, explained simply.</p>
        </div>
        <nav className="flex gap-5" aria-label="Footer">
          <Link className="hover:text-ink" href="/learn">
            Course
          </Link>
          <Link className="hover:text-ink" href="/cheatsheet">
            Cheatsheet
          </Link>
        </nav>
      </div>
    </footer>
  );
}

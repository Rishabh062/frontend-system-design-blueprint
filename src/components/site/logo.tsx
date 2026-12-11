import Link from "next/link";

import { cn } from "@/lib/utils";

/** Three stacked isometric tiles: the layers of a frontend system. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-7", className)} aria-hidden>
      <g stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round">
        <path d="M16 19.5 27 25 16 30.5 5 25Z" fill="var(--violet)" />
        <path d="M16 12.5 27 18 16 23.5 5 18Z" fill="var(--orange)" />
        <path d="M16 5.5 27 11 16 16.5 5 11Z" fill="var(--green)" />
      </g>
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group flex items-center gap-2.5 rounded-lg outline-offset-4", className)}>
      <LogoMark className="transition-transform duration-500 ease-pop group-hover:-rotate-6 group-hover:scale-110" />
      <span className="text-[15px] font-extrabold tracking-tight">
        Frontend <span className="bg-[linear-gradient(transparent_58%,var(--green)_58%)] px-0.5">Blueprint</span>
      </span>
    </Link>
  );
}

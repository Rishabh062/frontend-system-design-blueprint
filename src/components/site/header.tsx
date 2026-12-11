"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CommandMenu } from "@/components/site/command-menu";
import { CourseNav } from "@/components/site/course-nav";
import { Logo } from "@/components/site/logo";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { ProgressSummary } from "@/components/site/progress-summary";
import { cn } from "@/lib/utils";

const links = [
  { href: "/learn", label: "Course" },
  { href: "/cheatsheet", label: "Cheatsheet" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="paper" size="icon" aria-label="Open course menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <div className="border-b border-line px-5 pb-4 pt-5">
              <SheetTitle>Course map</SheetTitle>
              <SheetDescription>Every module and lesson, with your progress.</SheetDescription>
              <ProgressSummary className="mt-4" />
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-5">
              <CourseNav onNavigate={() => setOpen(false)} />
            </div>
          </SheetContent>
        </Sheet>

        <Logo />

        <nav className="ml-6 hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-md px-3 py-1.5 text-[13px] font-semibold text-muted transition-colors hover:text-ink",
                  active && "text-ink underline decoration-green-strong decoration-2 underline-offset-[6px]",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <CommandMenu />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

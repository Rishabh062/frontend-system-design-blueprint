"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, FileText, House, Search } from "lucide-react";

import { allLessons, moduleNumber, modules } from "@/content/course";
import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Kbd } from "@/components/ui/kbd";

/** Every search word must appear somewhere in the item (simple and predictable). */
const matchAllWords = (value: string, search: string) => {
  const haystack = value.toLowerCase();
  return search
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word))
    ? 1
    : 0;
};

const pages = [
  { label: "Home", href: "/", icon: House },
  { label: "Course syllabus", href: "/learn", icon: BookOpen },
  { label: "RADIO cheatsheet", href: "/cheatsheet", icon: FileText },
];

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <>
      <Button
        variant="paper"
        onClick={() => setOpen(true)}
        className="h-9 w-9 px-0 sm:w-56 sm:justify-between sm:px-3"
        aria-label="Search lessons"
      >
        <span className="flex items-center gap-2 font-medium text-muted">
          <Search className="text-ink" />
          <span className="hidden sm:inline">Search lessons…</span>
        </span>
        <span className="hidden items-center gap-1 sm:flex">
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </span>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen} title="Search the course" filter={matchAllWords}>
        <CommandInput placeholder="Try “caching”, “XSS” or “feed”…" />
        <CommandList>
          <CommandEmpty>No lessons found.</CommandEmpty>
          <CommandGroup heading="Pages">
            {pages.map((page) => (
              <CommandItem key={page.href} onSelect={() => go(page.href)}>
                <page.icon />
                {page.label}
              </CommandItem>
            ))}
          </CommandGroup>
          {modules.map((module, mi) => (
            <CommandGroup key={module.slug} heading={`${moduleNumber(mi)} · ${module.title}`}>
              {allLessons
                .filter((ref) => ref.module.slug === module.slug)
                .map((ref) => (
                  <CommandItem
                    key={ref.href}
                    value={`${ref.lesson.title} ${ref.lesson.summary} ${module.title} ${ref.lesson.steps.map((s) => s.title).join(" ")}`}
                    onSelect={() => go(ref.href)}
                  >
                    <Icon name={module.icon} className="text-muted" />
                    <span className="truncate">{ref.lesson.title}</span>
                    <span className="ml-auto shrink-0 text-[11px] text-muted-2">{ref.lesson.minutes} min</span>
                  </CommandItem>
                ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
}

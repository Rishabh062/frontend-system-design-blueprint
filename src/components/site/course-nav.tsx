"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check } from "lucide-react";

import { lessonKey, moduleNumber, modules } from "@/content/course";
import { Icon } from "@/components/icon";
import { useProgress } from "@/lib/progress-store";
import { toneBg } from "@/lib/tones";
import { cn } from "@/lib/utils";

/** The full syllabus as a navigation tree, with progress ticks. */
export function CourseNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const completed = useProgress((s) => s.completed);
  const hydrated = useProgress((s) => s.hydrated);

  return (
    <nav aria-label="Course lessons" className="flex flex-col gap-5">
      {modules.map((module, mi) => (
        <section key={module.slug}>
          <h3 className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted">
            <span
              className={cn(
                "grid size-6 place-items-center rounded-md border-[0.8px] border-ink shadow-pop-sm",
                toneBg[module.tone],
              )}
            >
              <Icon name={module.icon} className="size-3.5 text-ink" />
            </span>
            {moduleNumber(mi)} · {module.title}
          </h3>
          <ul className="flex flex-col gap-0.5 border-l border-line pl-3 ml-3">
            {module.lessons.map((lesson) => {
              const href = `/learn/${module.slug}/${lesson.slug}`;
              const active = pathname === href;
              const done = hydrated && completed[lessonKey(module.slug, lesson.slug)];
              return (
                <li key={lesson.slug}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-2 py-1.5 text-[12.5px] leading-snug text-ink-2 transition-colors duration-200 hover:bg-card-2",
                      active && "bg-green/70 font-semibold text-ink hover:bg-green/70",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-4 shrink-0 place-items-center rounded-full border border-line-strong transition-colors duration-300",
                        done && "border-ink bg-green-strong",
                      )}
                    >
                      {done && <Check className="size-2.5 text-paper" strokeWidth={3.5} />}
                    </span>
                    {lesson.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </nav>
  );
}

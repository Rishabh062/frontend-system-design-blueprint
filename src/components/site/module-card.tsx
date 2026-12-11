import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Module } from "@/content/types";
import { lessonHref, lessonKey, moduleNumber } from "@/content/course";
import { Icon } from "@/components/icon";
import { LessonStatus } from "@/components/site/lesson-status";
import { toneBg } from "@/lib/tones";
import { cn } from "@/lib/utils";

export function ModuleCard({ module, index }: { module: Module; index: number }) {
  const minutes = module.lessons.reduce((sum, l) => sum + l.minutes, 0);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-sheet shadow-card transition-[transform,box-shadow] duration-300 ease-soft hover:-translate-y-1 hover:shadow-[inset_0_1px_0_var(--highlight),0_18px_30px_-20px_#503c2380]">
      <header className={cn("flex items-start gap-3 border-b-[0.8px] border-ink p-4", toneBg[module.tone])}>
        <span className="grid size-10 shrink-0 place-items-center rounded-lg border-[0.8px] border-ink bg-sheet shadow-pop-sm">
          <Icon name={module.icon} className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="text-[10.5px] font-bold uppercase tracking-wider text-ink-2">
            Module {moduleNumber(index)} · {minutes} min
          </p>
          <h3 className="text-[16px] font-extrabold leading-tight tracking-tight">{module.title}</h3>
        </div>
      </header>
      <p className="px-4 pt-3 text-[12.5px] leading-relaxed text-muted">{module.description}</p>
      <ul className="flex flex-1 flex-col gap-0.5 p-2.5">
        {module.lessons.map((lesson) => (
          <li key={lesson.slug}>
            <Link
              href={lessonHref(module.slug, lesson.slug)}
              className="group flex items-center gap-2.5 rounded-lg px-2 py-2 text-[12.5px] font-medium transition-colors hover:bg-card-2"
            >
              <LessonStatus lessonId={lessonKey(module.slug, lesson.slug)} />
              <span className="flex-1 leading-snug">{lesson.title}</span>
              <ArrowUpRight className="size-3.5 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}

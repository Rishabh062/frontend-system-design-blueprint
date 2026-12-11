import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, Clock } from "lucide-react";

import { courseStats, lessonHref, lessonKey, moduleNumber, modules } from "@/content/course";
import { Icon } from "@/components/icon";
import { ContinueButton } from "@/components/landing/continue-button";
import { Footer } from "@/components/site/footer";
import { LessonStatus } from "@/components/site/lesson-status";
import { ProgressSummary } from "@/components/site/progress-summary";
import { toneBg } from "@/lib/tones";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Syllabus",
  description: "Every module and lesson in the Frontend Blueprint course.",
};

export default function SyllabusPage() {
  return (
    <>
      <div className="mx-auto max-w-5xl px-4 pb-10 pt-10 sm:px-6">
        <header className="grid gap-6 md:grid-cols-[minmax(0,1fr)_280px] md:items-end">
          <div className="animate-fresh-in">
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted">The syllabus</p>
            <h1 className="mt-2 text-[32px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[40px]">
              From first request to final interview
            </h1>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-muted">
              {courseStats.lessons} lessons in {courseStats.modules} modules, about {courseStats.hours} hours in total.
              Each one is a short, visual walkthrough with a quiz at the end.
            </p>
          </div>
          <div className="flex animate-fresh-in flex-col gap-4 rounded-xl border border-line bg-sheet p-4 shadow-card [animation-delay:80ms]">
            <ProgressSummary />
            <ContinueButton size="default" />
          </div>
        </header>

        <div className="mt-12 flex flex-col gap-10">
          {modules.map((module, mi) => (
            <section key={module.slug} aria-labelledby={`module-${module.slug}`} className="animate-fresh-in">
              <div className="mb-4 flex items-center gap-3">
                <span
                  className={cn(
                    "grid size-11 shrink-0 place-items-center rounded-lg border-[0.8px] border-ink shadow-pop",
                    toneBg[module.tone],
                  )}
                >
                  <Icon name={module.icon} className="size-5" />
                </span>
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-wider text-muted">
                    Module {moduleNumber(mi)}
                  </p>
                  <h2 id={`module-${module.slug}`} className="text-[20px] font-extrabold tracking-tight">
                    {module.title}
                  </h2>
                </div>
              </div>
              <p className="mb-4 max-w-2xl text-[13px] leading-relaxed text-muted">{module.description}</p>

              <ol className="overflow-hidden rounded-xl border border-line bg-sheet shadow-card">
                {module.lessons.map((lesson, li) => (
                  <li key={lesson.slug} className="border-b border-line last:border-b-0">
                    <Link
                      href={lessonHref(module.slug, lesson.slug)}
                      className="group flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-card"
                    >
                      <span className="w-7 shrink-0 text-[13px] font-bold text-muted-2">
                        {moduleNumber(mi)}.{li + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[14px] font-bold leading-snug group-hover:underline group-hover:decoration-green-strong group-hover:decoration-2 group-hover:underline-offset-4">
                          {lesson.title}
                        </h3>
                        <p className="mt-0.5 line-clamp-2 text-[12.5px] leading-relaxed text-muted">{lesson.summary}</p>
                      </div>
                      <div className="hidden shrink-0 items-center gap-4 text-[11.5px] text-muted sm:flex">
                        <span className="flex items-center gap-1">
                          <Clock className="size-3.5" aria-hidden /> {lesson.minutes} min
                        </span>
                        <span className="flex w-24 items-center gap-1">
                          <BarChart3 className="size-3.5" aria-hidden /> {lesson.level}
                        </span>
                      </div>
                      <LessonStatus lessonId={lessonKey(module.slug, lesson.slug)} />
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}

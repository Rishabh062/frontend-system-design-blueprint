import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BarChart3, Clock, ListOrdered } from "lucide-react";

import { allLessons, getLesson, lessonKey, moduleNumber } from "@/content/course";
import { LessonPlayer } from "@/components/lesson/lesson-player";
import { RichText } from "@/components/rich-text";
import { Badge } from "@/components/ui/badge";
import { highlight } from "@/lib/highlight";

export function generateStaticParams() {
  return allLessons.map((ref) => ({ module: ref.module.slug, lesson: ref.lesson.slug }));
}

export async function generateMetadata({ params }: PageProps<"/learn/[module]/[lesson]">): Promise<Metadata> {
  const { module, lesson } = await params;
  const found = getLesson(module, lesson);
  if (!found) return {};
  return { title: found.current.lesson.title, description: found.current.lesson.summary };
}

export default async function LessonPage({ params }: PageProps<"/learn/[module]/[lesson]">) {
  const { module: moduleSlug, lesson: lessonSlug } = await params;
  const found = getLesson(moduleSlug, lessonSlug);
  if (!found) notFound();

  const { current, next } = found;
  const { lesson, module } = current;
  const codeHtml = await Promise.all(lesson.steps.map((s) => (s.code ? highlight(s.code) : null)));

  return (
    <div className="mx-auto max-w-7xl px-4 pb-28 pt-8 sm:px-6">
      <header className="mb-7 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-7">
        <div className="animate-fresh-in">
          <nav aria-label="Breadcrumb" className="mb-3 text-[12.5px] text-muted">
            <Link href="/learn" className="hover:text-ink">
              {moduleNumber(current.moduleIndex)}. {module.title}
            </Link>
            <span className="mx-2">/</span>
            <span>
              Lesson {current.lessonIndex + 1} of {module.lessons.length}
            </span>
          </nav>
          <h1 className="text-[28px] font-extrabold leading-[1.1] tracking-[-0.015em] sm:text-[34px]">
            {lesson.title}
          </h1>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge tone="orange">
              <Clock /> {lesson.minutes} min
            </Badge>
            <Badge tone="green">
              <BarChart3 /> {lesson.level}
            </Badge>
            <Badge tone="violet">
              <ListOrdered /> {lesson.steps.length} steps
            </Badge>
          </div>
          <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-muted">{lesson.summary}</p>
        </div>

        <div className="hidden animate-fresh-in rounded-xl border border-dashed border-line-strong p-4 [animation-delay:80ms] lg:block">
          <p className="mb-2 text-[10.5px] font-bold uppercase tracking-wider text-muted">You’ll learn</p>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-1.5">
            {lesson.outcomes.map((o) => (
              <li key={o} className="flex gap-2 text-[12.5px] leading-snug text-ink-2">
                <span className="mt-[6px] size-1.5 shrink-0 rotate-45 bg-green-strong" aria-hidden />
                <RichText text={o} />
              </li>
            ))}
          </ul>
        </div>
      </header>

      <LessonPlayer
        key={lessonKey(module.slug, lesson.slug)}
        lesson={lesson}
        lessonId={lessonKey(module.slug, lesson.slug)}
        href={current.href}
        next={next ? { href: next.href, title: next.lesson.title } : null}
        codeHtml={codeHtml}
      />
    </div>
  );
}

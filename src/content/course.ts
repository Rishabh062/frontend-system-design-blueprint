import type { Lesson, Module } from "./types";
import { foundations } from "./modules/01-foundations";
import { rendering } from "./modules/02-rendering";
import { data } from "./modules/03-data";
import { performance } from "./modules/04-performance";
import { quality } from "./modules/05-quality";
import { scale } from "./modules/06-scale";
import { caseStudies } from "./modules/07-case-studies";

export const modules: Module[] = [foundations, rendering, data, performance, quality, scale, caseStudies];

/** A lesson together with where it sits in the course. */
export type LessonRef = {
  lesson: Lesson;
  module: Module;
  moduleIndex: number;
  lessonIndex: number;
  /** Position across the whole course, starting at 0. */
  globalIndex: number;
  href: string;
};

export const lessonHref = (moduleSlug: string, lessonSlug: string) => `/learn/${moduleSlug}/${lessonSlug}`;

export const lessonKey = (moduleSlug: string, lessonSlug: string) => `${moduleSlug}/${lessonSlug}`;

/** Every lesson in order, computed once. */
export const allLessons: LessonRef[] = modules
  .flatMap((module, moduleIndex) =>
    module.lessons.map((lesson, lessonIndex) => ({
      lesson,
      module,
      moduleIndex,
      lessonIndex,
      globalIndex: 0,
      href: lessonHref(module.slug, lesson.slug),
    })),
  )
  .map((ref, globalIndex) => ({ ...ref, globalIndex }));

export function getLesson(moduleSlug: string, lessonSlug: string) {
  const index = allLessons.findIndex((r) => r.module.slug === moduleSlug && r.lesson.slug === lessonSlug);
  if (index === -1) return null;
  return {
    current: allLessons[index],
    prev: allLessons[index - 1] ?? null,
    next: allLessons[index + 1] ?? null,
  };
}

export const courseStats = {
  modules: modules.length,
  lessons: allLessons.length,
  steps: allLessons.reduce((sum, r) => sum + r.lesson.steps.length, 0),
  questions: allLessons.reduce((sum, r) => sum + r.lesson.quiz.length, 0),
  hours: Math.round(allLessons.reduce((sum, r) => sum + r.lesson.minutes, 0) / 6) / 10,
};

/** Two-digit module number, e.g. "03". */
export const moduleNumber = (index: number) => String(index + 1).padStart(2, "0");

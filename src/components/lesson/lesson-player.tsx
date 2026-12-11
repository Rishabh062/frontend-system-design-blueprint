"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, ListChecks } from "lucide-react";

import type { Lesson } from "@/content/types";
import { FlowDiagram } from "@/components/lesson/flow-diagram";
import { Quiz } from "@/components/lesson/quiz";
import { StepContent } from "@/components/lesson/step-content";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useProgress } from "@/lib/progress-store";
import { cn } from "@/lib/utils";

type LinkInfo = { href: string; title: string } | null;

type Props = {
  lesson: Lesson;
  lessonId: string;
  href: string;
  next: LinkInfo;
  /** Server-highlighted HTML for each step's code sample (or null). */
  codeHtml: (string | null)[];
};

const ease = [0.2, 0.7, 0.2, 1] as const;

export function LessonPlayer({ lesson, lessonId, href, next, codeHtml }: Props) {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const markComplete = useProgress((s) => s.markComplete);
  const setLastHref = useProgress((s) => s.setLastHref);
  const isComplete = useProgress((s) => s.hydrated && Boolean(s.completed[lessonId]));

  // Steps are 0..n-1; index n is the quiz.
  const [index, setIndex] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const total = lesson.steps.length;
  const onQuiz = index === total;
  const step = onQuiz ? null : lesson.steps[index];

  useEffect(() => {
    setLastHref(href);
  }, [href, setLastHref]);

  const goTo = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(total, target));
      setIndex(clamped);
      // If the reader has scrolled past the top of the player, bring it back into view.
      requestAnimationFrame(() => {
        const top = rootRef.current?.getBoundingClientRect().top ?? 0;
        if (top < 0) rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    },
    [total],
  );

  const finish = () => {
    markComplete(lessonId);
    router.push(next?.href ?? "/learn");
  };

  // Arrow keys move between steps (ignored while typing).
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, [contenteditable=true], [role=dialog]")) return;
      if (event.key === "ArrowRight") goTo(index + 1);
      if (event.key === "ArrowLeft") goTo(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo, index]);

  const nextLabel = onQuiz
    ? next
      ? `Finish · Next: ${next.title}`
      : "Finish course"
    : index === total - 1
      ? "Check yourself"
      : `Next: ${lesson.steps[index + 1].title}`;

  return (
    <>
      <div ref={rootRef} className="grid scroll-mt-24 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-7">
        {/* Diagram + step list: first on mobile, sticky on the right on desktop */}
        <div className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-24 lg:order-2 lg:self-start">
          <Card className="p-2.5">
            <FlowDiagram
              diagram={lesson.diagram}
              focus={step?.focus ?? { nodes: lesson.diagram.nodes.map((n) => n.id) }}
              stepKey={`${lessonId}-${index}`}
            />
          </Card>

          <Card className="hidden p-3 lg:block">
            <p className="px-2 pb-2 pt-1 text-[10.5px] font-bold uppercase tracking-wider text-muted">In this lesson</p>
            <ol className="flex flex-col gap-0.5">
              {lesson.steps.map((s, i) => (
                <StepLink key={i} active={i === index} done={i < index} onClick={() => goTo(i)} number={i + 1}>
                  {s.title}
                </StepLink>
              ))}
              <StepLink
                active={onQuiz}
                done={quizDone}
                onClick={() => goTo(total)}
                number={<ListChecks className="size-3" />}
              >
                Quick quiz
              </StepLink>
            </ol>
          </Card>
        </div>

        {/* The step itself */}
        <Card className="min-h-[420px] min-w-0 p-5 sm:p-7 lg:order-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.32, ease }}
            >
              {step ? (
                <StepContent step={step} index={index} total={total} codeHtml={codeHtml[index] ?? null} />
              ) : (
                <Quiz questions={lesson.quiz} onAnsweredAll={setQuizDone} />
              )}
            </motion.div>
          </AnimatePresence>
        </Card>
      </div>

      {/* Bottom navigation bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
          <Button variant="paper" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Previous step">
            <ArrowLeft />
            <span className="hidden sm:inline">Back</span>
          </Button>

          <div className="hidden flex-1 items-center justify-center gap-1.5 md:flex" aria-hidden>
            {Array.from({ length: total + 1 }, (_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1.5 rounded-full border-[0.8px] border-ink transition-all duration-500 ease-soft",
                  i === index ? "w-6 bg-green-strong" : i < index ? "w-1.5 bg-ink" : "w-1.5 bg-sheet",
                )}
              />
            ))}
          </div>

          <Button
            className="ml-auto min-w-0 max-w-[75%] justify-between sm:max-w-md md:ml-0"
            onClick={onQuiz ? finish : () => goTo(index + 1)}
          >
            <span className="truncate">{nextLabel}</span>
            {onQuiz && isComplete ? <Check /> : <ArrowRight />}
          </Button>
        </div>
      </div>
    </>
  );
}

function StepLink({
  active,
  done,
  onClick,
  number,
  children,
}: {
  active: boolean;
  done: boolean;
  onClick: () => void;
  number: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <li className="relative">
      {active && (
        <motion.span
          layoutId="active-step"
          className="absolute inset-0 rounded-lg border-[0.8px] border-ink bg-green shadow-pop-sm"
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
        />
      )}
      <button
        type="button"
        onClick={onClick}
        aria-current={active ? "step" : undefined}
        className={cn(
          "relative flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-[12.5px] transition-colors",
          active ? "font-semibold" : "text-ink-2 hover:bg-card-2",
        )}
      >
        <span
          className={cn(
            "grid size-5 shrink-0 place-items-center rounded-full border-[0.8px] text-[10.5px] font-bold transition-colors duration-300",
            active ? "border-ink bg-sheet" : done ? "border-ink bg-ink text-paper" : "border-line-strong",
          )}
        >
          {done && !active ? <Check className="size-3" strokeWidth={3} /> : number}
        </span>
        <span className="truncate">{children}</span>
      </button>
    </li>
  );
}

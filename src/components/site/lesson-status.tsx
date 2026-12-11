"use client";

import { Check } from "lucide-react";

import { useProgress } from "@/lib/progress-store";
import { cn } from "@/lib/utils";

/** A small tick that fills in once a lesson is complete. */
export function LessonStatus({ lessonId, className }: { lessonId: string; className?: string }) {
  const done = useProgress((s) => s.hydrated && Boolean(s.completed[lessonId]));

  return (
    <span
      className={cn(
        "grid size-5 shrink-0 place-items-center rounded-full border border-line-strong transition-colors duration-300",
        done && "border-ink bg-green-strong",
        className,
      )}
      aria-label={done ? "Completed" : "Not completed"}
      role="img"
    >
      {done && <Check className="size-3 text-paper" strokeWidth={3.5} />}
    </span>
  );
}

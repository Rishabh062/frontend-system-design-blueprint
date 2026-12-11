"use client";

import { allLessons } from "@/content/course";
import { Progress } from "@/components/ui/progress";
import { useProgress } from "@/lib/progress-store";
import { cn } from "@/lib/utils";

export function ProgressSummary({ className }: { className?: string }) {
  const completed = useProgress((s) => s.completed);
  const hydrated = useProgress((s) => s.hydrated);
  const done = hydrated ? allLessons.filter((r) => completed[`${r.module.slug}/${r.lesson.slug}`]).length : 0;
  const percent = Math.round((done / allLessons.length) * 100);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-baseline justify-between text-[12px]">
        <span className="font-semibold">Your progress</span>
        <span className="text-muted">
          {done} / {allLessons.length} lessons
        </span>
      </div>
      <Progress value={percent} aria-label="Course progress" />
    </div>
  );
}

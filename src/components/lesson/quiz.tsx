"use client";

import { useState } from "react";
import { CircleCheck, CircleX, RotateCcw } from "lucide-react";
import { motion } from "motion/react";

import type { QuizQuestion } from "@/content/types";
import { Button } from "@/components/ui/button";
import { RichText } from "@/components/rich-text";
import { cn } from "@/lib/utils";

type Props = {
  questions: QuizQuestion[];
  /** Called with true once every question has been answered. */
  onAnsweredAll: (done: boolean) => void;
};

export function Quiz({ questions, onAnsweredAll }: Props) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));

  const answeredCount = answers.filter((a) => a !== null).length;
  const score = answers.filter((a, i) => a === questions[i].answer).length;
  const finished = answeredCount === questions.length;

  const choose = (qi: number, oi: number) => {
    if (answers[qi] !== null) return;
    const next = answers.map((a, i) => (i === qi ? oi : a));
    setAnswers(next);
    if (next.every((a) => a !== null)) onAnsweredAll(true);
  };

  const retry = () => {
    setAnswers(questions.map(() => null));
    onAnsweredAll(false);
  };

  return (
    <section className="flex flex-col gap-6" aria-label="Lesson quiz">
      <div>
        <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-muted">Check yourself</p>
        <h2 className="text-[21px] font-extrabold tracking-tight">Quick quiz</h2>
        <p className="mt-1 text-[13px] text-muted">Pick an answer to see why it’s right or wrong.</p>
      </div>

      {questions.map((q, qi) => {
        const picked = answers[qi];
        return (
          <fieldset key={qi} className="flex flex-col gap-2.5">
            <legend className="mb-2.5 text-[14px] font-bold leading-snug">
              {qi + 1}. <RichText text={q.question} />
            </legend>
            {q.options.map((option, oi) => {
              const isAnswer = oi === q.answer;
              const isPicked = picked === oi;
              const revealed = picked !== null;
              return (
                <button
                  key={oi}
                  type="button"
                  onClick={() => choose(qi, oi)}
                  disabled={revealed}
                  aria-pressed={isPicked}
                  className={cn(
                    "flex items-center gap-3 rounded-lg border-[0.8px] border-line-strong bg-sheet px-3.5 py-2.5 text-left text-[13px] transition-[transform,background-color,border-color,box-shadow] duration-200 ease-soft enabled:cursor-pointer enabled:hover:-translate-y-px enabled:hover:border-ink enabled:hover:shadow-pop-sm",
                    revealed && isAnswer && "border-ink bg-green shadow-pop-sm",
                    revealed && isPicked && !isAnswer && "border-ink bg-rose",
                    revealed && !isPicked && !isAnswer && "opacity-55",
                  )}
                >
                  <span className="grid size-5 shrink-0 place-items-center rounded-full border border-current text-[10.5px] font-bold">
                    {String.fromCharCode(65 + oi)}
                  </span>
                  <span className="flex-1">
                    <RichText text={option} />
                  </span>
                  {revealed && isAnswer && <CircleCheck className="size-4 shrink-0" aria-label="Correct answer" />}
                  {revealed && isPicked && !isAnswer && (
                    <CircleX className="size-4 shrink-0" aria-label="Your answer" />
                  )}
                </button>
              );
            })}
            {picked !== null && (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                className="rounded-md bg-card-2 px-3 py-2 text-[12.5px] leading-relaxed text-ink-2"
                role="status"
              >
                <strong>{picked === q.answer ? "Correct. " : "Not quite. "}</strong>
                <RichText text={q.why} />
              </motion.p>
            )}
          </fieldset>
        );
      })}

      {finished && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
          className="flex flex-wrap items-center justify-between gap-3 rounded-lg border-[0.8px] border-ink bg-violet p-4 shadow-pop"
        >
          <p className="text-[14px] font-bold">
            You scored {score} / {questions.length}
            <span className="ml-2 font-normal text-ink-2">
              {score === questions.length ? "Perfect!" : "Nice work. Review the steps any time."}
            </span>
          </p>
          <Button variant="paper" size="sm" onClick={retry}>
            <RotateCcw /> Try again
          </Button>
        </motion.div>
      )}
    </section>
  );
}

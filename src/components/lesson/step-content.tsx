import { Lightbulb } from "lucide-react";

import type { Step, StepKind } from "@/content/types";
import { RichText } from "@/components/rich-text";
import { CodeBlock } from "@/components/lesson/code-block";
import { Badge } from "@/components/ui/badge";

const kindLabel: Record<StepKind, { label: string; tone: "rose" | "green" | "orange" | "violet" | "sky" | "mint" }> = {
  problem: { label: "Problem", tone: "rose" },
  concept: { label: "Concept", tone: "green" },
  example: { label: "Example", tone: "orange" },
  tradeoff: { label: "Trade-off", tone: "violet" },
  practice: { label: "Design step", tone: "sky" },
  summary: { label: "Wrap-up", tone: "mint" },
};

export function StepContent({
  step,
  index,
  total,
  codeHtml,
}: {
  step: Step;
  index: number;
  total: number;
  codeHtml: string | null;
}) {
  const kind = kindLabel[step.kind];

  return (
    <article className="flex flex-col gap-4">
      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted">
        <span>
          Step {index + 1} / {total}
        </span>
        <Badge tone={kind.tone} className="uppercase tracking-wider text-[10px]">
          {kind.label}
        </Badge>
      </div>

      <h2 className="text-[19px] font-extrabold leading-tight tracking-tight sm:text-[21px]">{step.title}</h2>

      {step.body.map((paragraph, i) => (
        <p key={i} className="text-[13.5px] leading-[1.75] text-ink-2">
          <RichText text={paragraph} />
        </p>
      ))}

      {step.list && (
        <ul className="flex flex-col gap-1.5">
          {step.list.map((item, i) => (
            <li key={i} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-2">
              <span className="mt-[7px] size-1.5 shrink-0 rotate-45 bg-green-strong" aria-hidden />
              <RichText text={item} />
            </li>
          ))}
        </ul>
      )}

      {step.table && (
        <div className="overflow-x-auto rounded-lg border border-line">
          <table className="w-full min-w-[420px] border-collapse text-left text-[12.5px]">
            <thead>
              <tr className="bg-card-2">
                {step.table.headers.map((h, i) => (
                  <th key={i} scope="col" className="border-b border-line px-3 py-2 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {step.table.rows.map((row, ri) => (
                <tr key={ri} className="even:bg-card/60">
                  {row.map((cell, ci) => (
                    <td key={ci} className={ci === 0 ? "px-3 py-2 font-semibold text-ink" : "px-3 py-2 text-ink-2"}>
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {step.code && <CodeBlock code={step.code} html={codeHtml} />}

      {step.keyIdea && (
        <aside className="flex gap-3 rounded-lg border-[0.8px] border-ink bg-green/55 p-3.5 shadow-pop-sm">
          <Lightbulb className="mt-0.5 size-4 shrink-0" aria-hidden />
          <div>
            <p className="mb-1 text-[10.5px] font-bold uppercase tracking-wider text-ink-2">Key idea</p>
            <p className="text-[13px] leading-relaxed">
              <RichText text={step.keyIdea} />
            </p>
          </div>
        </aside>
      )}
    </article>
  );
}

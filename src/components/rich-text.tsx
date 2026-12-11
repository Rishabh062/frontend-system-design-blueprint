import { Fragment } from "react";

import { cn } from "@/lib/utils";

/**
 * Renders the two inline formats used in lesson text:
 *   **bold**  and  `code`
 * Everything else is plain text, so React escapes it safely.
 */
export function RichText({ text, className }: { text: string; className?: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);

  return (
    <span className={className}>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="font-bold text-ink">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code
              key={i}
              className={cn("rounded-[5px] border border-line bg-card-2 px-1 py-px text-[0.92em] font-medium text-ink")}
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </span>
  );
}

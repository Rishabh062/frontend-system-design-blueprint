"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

import type { CodeSample } from "@/content/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const langLabel: Record<CodeSample["lang"], string> = {
  tsx: "TSX",
  ts: "TypeScript",
  js: "JavaScript",
  html: "HTML",
  css: "CSS",
  json: "JSON",
  http: "HTTP",
  bash: "Files",
  graphql: "GraphQL",
};

/** Shows code that was highlighted on the server (trusted, build-time HTML from our own content). */
export function CodeBlock({ code, html, className }: { code: CodeSample; html: string | null; className?: string }) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  const copyCode = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("The Clipboard API is not available in this browser context.");
      }

      await navigator.clipboard.writeText(code.source);
      setCopyStatus("copied");
    } catch (error) {
      console.error("Unable to copy the code sample.", error);
      setCopyStatus("error");
    }
  };

  return (
    <figure className={cn("overflow-hidden rounded-lg border-[0.8px] border-ink bg-sheet shadow-pop-sm", className)}>
      <div className="flex items-center gap-2 border-b border-line bg-card-2 px-3 py-1.5">
        <span className="flex gap-1" aria-hidden>
          <span className="size-2 rounded-full bg-rose" />
          <span className="size-2 rounded-full bg-orange" />
          <span className="size-2 rounded-full bg-green" />
        </span>
        <span className="text-[10.5px] font-bold uppercase tracking-wider text-muted">{langLabel[code.lang]}</span>
        <span
          className={cn(
            "ml-auto text-right text-[10.5px]",
            copyStatus === "error" ? "text-rust" : "text-muted",
          )}
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {copyStatus === "copied"
            ? "Copied"
            : copyStatus === "error"
              ? "Copy failed. Select the code and use Ctrl+C or Command+C."
              : ""}
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-label={copyStatus === "copied" ? "Copy code again" : "Copy code"}
          onClick={copyCode}
        >
          {copyStatus === "copied" ? <Check aria-hidden /> : <Copy aria-hidden />}
          <span>{copyStatus === "copied" ? "Copied" : "Copy code"}</span>
        </Button>
      </div>
      {html ? (
        <div
          className="overflow-x-auto px-4 py-3 text-[12px] leading-[1.7] [&_pre]:!bg-transparent"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <pre className="overflow-x-auto px-4 py-3 text-[12px] leading-[1.7]">
          <code>{code.source}</code>
        </pre>
      )}
      {code.caption && (
        <figcaption className="border-t border-line px-3 py-1.5 text-[11.5px] text-muted">{code.caption}</figcaption>
      )}
    </figure>
  );
}

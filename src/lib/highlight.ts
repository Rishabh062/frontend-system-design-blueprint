import "server-only";

import { createHighlighter, type Highlighter } from "shiki";

import type { CodeSample } from "@/content/types";

const langs: CodeSample["lang"][] = ["tsx", "ts", "js", "html", "css", "json", "http", "bash", "graphql"];

let highlighter: Promise<Highlighter> | undefined;

function getHighlighter() {
  highlighter ??= createHighlighter({ themes: ["vitesse-light", "vitesse-dark"], langs });
  return highlighter;
}

/**
 * Highlights code on the server at build time, so no highlighter ships to the browser.
 * Both themes are emitted as CSS variables and globals.css picks one per theme.
 * "use cache" lets Next.js prerender lesson pages that use it (the result never changes).
 */
export async function highlight(code: CodeSample): Promise<string> {
  "use cache";
  const h = await getHighlighter();
  return h.codeToHtml(code.source, {
    lang: code.lang,
    themes: { light: "vitesse-light", dark: "vitesse-dark" },
    defaultColor: false,
  });
}

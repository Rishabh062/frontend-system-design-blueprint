import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";

import { radio } from "@/content/radio";
import { Footer } from "@/components/site/footer";
import { toneBg } from "@/lib/tones";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "RADIO cheatsheet",
  description: "The whole course on one page: the RADIO framework and a checklist of frontend design topics.",
};

const topics: { title: string; tone: keyof typeof toneBg; items: string[] }[] = [
  {
    title: "Performance",
    tone: "mint",
    items: [
      "LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1",
      "Server-render the first view",
      "Split code by route, lazy-load heavy parts",
      "next/image + next/font",
      "Virtualize long lists",
    ],
  },
  {
    title: "Network & data",
    tone: "orange",
    items: [
      "REST / GraphQL for loading data",
      "SSE for server push, WebSocket for two-way",
      "Cursor pagination for feeds",
      "Stale-while-revalidate caching",
      "Debounce input, cancel stale requests",
    ],
  },
  {
    title: "State",
    tone: "violet",
    items: [
      "Server state → TanStack Query / RSC",
      "Shareable state → URL",
      "Shared UI state → small store",
      "Everything else → local state",
      "Normalize repeated entities",
    ],
  },
  {
    title: "User experience",
    tone: "green",
    items: [
      "Skeletons, not spinners, for layout",
      "Optimistic updates with rollback",
      "Don’t move content under the user",
      "Clear empty, error and offline states",
    ],
  },
  {
    title: "Accessibility & i18n",
    tone: "sky",
    items: [
      "Semantic HTML first, ARIA second",
      "Everything works with a keyboard",
      "Visible focus, 4.5 : 1 contrast",
      "Intl for dates, numbers, currency",
      "Logical CSS for right-to-left",
    ],
  },
  {
    title: "Security & reliability",
    tone: "rose",
    items: [
      "Escape output, sanitize HTML",
      "CSP + frame-ancestors",
      "HttpOnly, Secure, SameSite cookies",
      "Error boundaries per section",
      "Monitoring + feature flags",
    ],
  },
];

const sources = [
  {
    title: "GreatFrontEnd: Front End System Design Playbook",
    href: "https://www.greatfrontend.com/front-end-system-design-playbook",
    note: "The original RADIO framework and many solved questions.",
  },
  {
    title: "Educative: Grokking the Frontend System Design Interview",
    href: "https://www.educative.io/courses/grokking-frontend-system-design-interview",
    note: "Structured interview course with newsfeed, streaming and chat designs.",
  },
  {
    title: "NamasteDev: Namaste Frontend System Design",
    href: "https://namastedev.com/learn/namaste-frontend-system-design",
    note: "Deep dives on networking, security, caching, performance and testing.",
  },
  {
    title: "Next.js documentation",
    href: "https://nextjs.org/docs",
    note: "Server Components, caching, streaming and everything used to build this site.",
  },
  {
    title: "web.dev: Core Web Vitals",
    href: "https://web.dev/articles/vitals",
    note: "Google’s guide to LCP, INP and CLS.",
  },
];

export default function CheatsheetPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6">
        <header className="max-w-2xl animate-fresh-in">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">Cheatsheet</p>
          <h1 className="mt-2 text-[32px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[40px]">
            The whole course on one page
          </h1>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            Use RADIO to structure your answer, then use the topic checklist to find things worth optimizing.
          </p>
        </header>

        <section className="mt-10" aria-labelledby="radio-heading">
          <h2 id="radio-heading" className="mb-4 text-[18px] font-extrabold tracking-tight">
            RADIO, step by step
          </h2>
          <ol className="grid gap-3">
            {radio.map((r) => (
              <li
                key={r.letter}
                className="grid gap-4 rounded-xl border border-line bg-sheet p-4 shadow-card sm:grid-cols-[64px_minmax(0,1fr)_minmax(0,1fr)] sm:items-center"
              >
                <span
                  className={cn(
                    "grid size-14 place-items-center rounded-lg border-[0.8px] border-ink text-[28px] font-extrabold shadow-pop",
                    toneBg[r.tone],
                  )}
                >
                  {r.letter}
                </span>
                <div>
                  <h3 className="text-[15px] font-extrabold">
                    {r.word} <span className="ml-1 text-[12px] font-semibold text-muted">~{r.share}% of time</span>
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-ink-2">{r.summary}</p>
                </div>
                <div className="rounded-lg bg-card-2 px-3 py-2.5 text-[12px] leading-relaxed">
                  <span className="font-bold">You end with: </span>
                  {r.output}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14" aria-labelledby="topics-heading">
          <h2 id="topics-heading" className="mb-4 text-[18px] font-extrabold tracking-tight">
            Topic checklist for the “O” step
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((t) => (
              <div key={t.title} className="overflow-hidden rounded-xl border border-line bg-sheet shadow-card">
                <h3
                  className={cn("border-b-[0.8px] border-ink px-4 py-2.5 text-[14px] font-extrabold", toneBg[t.tone])}
                >
                  {t.title}
                </h3>
                <ul className="flex flex-col gap-1.5 p-4">
                  {t.items.map((item) => (
                    <li key={item} className="flex gap-2 text-[12.5px] leading-relaxed text-ink-2">
                      <span className="mt-[7px] size-1.5 shrink-0 rotate-45 bg-ink" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14" aria-labelledby="sources-heading">
          <h2 id="sources-heading" className="mb-1 text-[18px] font-extrabold tracking-tight">
            Go deeper
          </h2>
          <p className="mb-4 text-[13px] text-muted">
            This course’s structure draws on the most popular frontend system design courses. These are worth your time
            next.
          </p>
          <ul className="grid gap-3 md:grid-cols-2">
            {sources.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full items-start justify-between gap-4 rounded-xl border border-line bg-sheet p-4 shadow-card transition-transform duration-300 ease-soft hover:-translate-y-0.5"
                >
                  <span>
                    <span className="block text-[13.5px] font-bold group-hover:underline group-hover:underline-offset-4">
                      {s.title}
                    </span>
                    <span className="mt-1 block text-[12.5px] text-muted">{s.note}</span>
                  </span>
                  <ExternalLink className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <Footer />
    </>
  );
}

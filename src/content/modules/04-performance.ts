import type { Module } from "../types";

export const performance: Module = {
  slug: "performance",
  title: "Performance",
  description: "Measure what users feel with Core Web Vitals, ship less code, and keep big screens smooth.",
  tone: "mint",
  icon: "gauge",
  lessons: [
    {
      slug: "core-web-vitals",
      title: "Core Web Vitals",
      summary: "The three numbers Google uses to measure how a page feels: LCP, INP and CLS.",
      minutes: 9,
      level: "Beginner",
      outcomes: [
        "What LCP, INP and CLS measure",
        "The “good” targets for each",
        "Lab data vs field data",
        "Common fixes for each metric",
      ],
      diagram: {
        nodes: [
          { id: "user", label: "Real users", sub: "field data", icon: "users", x: 20, y: 45, tone: "orange" },
          { id: "lcp", label: "LCP", sub: "≤ 2.5 s", icon: "image", x: 80, y: 14, tone: "green" },
          { id: "inp", label: "INP", sub: "≤ 200 ms", icon: "zap", x: 80, y: 45, tone: "violet" },
          { id: "cls", label: "CLS", sub: "≤ 0.1", icon: "layers", x: 80, y: 76, tone: "rose" },
          { id: "report", label: "Dashboard", sub: "p75 score", icon: "chart", x: 140, y: 45, tone: "sky" },
        ],
        edges: [
          { from: "user", to: "lcp" },
          { from: "user", to: "inp" },
          { from: "user", to: "cls" },
          { from: "lcp", to: "report" },
          { from: "inp", to: "report" },
          { from: "cls", to: "report" },
        ],
      },
      steps: [
        {
          title: "“Fast” means different things",
          kind: "problem",
          body: [
            "Is a page fast if the server answers quickly but the main image takes 6 seconds? What if it loads fast but freezes when you tap a button?",
            "**Core Web Vitals** split “fast” into three things users actually feel: loading, responding and staying still.",
          ],
          focus: { nodes: ["user"] },
        },
        {
          title: "LCP: when the main thing appears",
          kind: "concept",
          body: [
            "**Largest Contentful Paint** is the time until the biggest image or text block shows up. Aim for **2.5 seconds or less**.",
            "Common fixes: serve the hero image in a modern format at the right size, load it with high priority, and render on the server so the HTML already contains it.",
          ],
          code: {
            lang: "tsx",
            source: `import Image from "next/image";

<Image src="/hero.jpg" alt="Shoes" width={1200} height={600} priority />`,
            caption: "priority preloads the LCP image",
          },
          focus: { nodes: ["lcp"], flow: [["user", "lcp"]] },
        },
        {
          title: "INP: how quickly it responds",
          kind: "concept",
          body: [
            "**Interaction to Next Paint** measures the delay between a tap or keypress and the screen updating. Aim for **200 ms or less**. It replaced the older FID metric in 2024.",
            "Slow INP usually means the main thread is busy running JavaScript. Fix it by doing less work, splitting long tasks, and using `useTransition` for non-urgent updates.",
          ],
          code: {
            lang: "tsx",
            source: `const [isPending, startTransition] = useTransition();

function onSearch(text: string) {
  setQuery(text);                       // urgent: update input
  startTransition(() => setFilter(text)); // can wait: filter list
}`,
          },
          focus: { nodes: ["inp"], flow: [["user", "inp"]] },
        },
        {
          title: "CLS: does the page jump around?",
          kind: "concept",
          body: [
            "**Cumulative Layout Shift** measures how much things move unexpectedly, like when an ad loads and pushes the button you were about to tap. Aim for **0.1 or less**.",
            "Fixes: always give images and videos a width and height, reserve space for ads and embeds, and use `next/font` so text doesn’t jump when the font loads.",
          ],
          keyIdea: "Reserve space before content arrives, and nothing has to move.",
          focus: { nodes: ["cls"], flow: [["user", "cls"]] },
        },
        {
          title: "Lab data vs field data",
          kind: "tradeoff",
          body: [
            "**Lab tools** like Lighthouse test one page on one machine. They’re great for debugging. **Field data** comes from real users on real phones, and that’s what counts.",
            "Scores are judged at the **75th percentile**: 3 out of 4 visits must meet the target. Collect field data with `useReportWebVitals` in Next.js or the `web-vitals` library.",
          ],
          table: {
            headers: ["Metric", "Good", "Poor"],
            rows: [
              ["LCP", "≤ 2.5 s", "> 4 s"],
              ["INP", "≤ 200 ms", "> 500 ms"],
              ["CLS", "≤ 0.1", "> 0.25"],
            ],
          },
          focus: {
            nodes: ["lcp", "inp", "cls", "report"],
            flow: [
              ["lcp", "report"],
              ["inp", "report"],
              ["cls", "report"],
            ],
          },
        },
      ],
      quiz: [
        {
          question: "A button feels laggy when tapped. Which metric shows this?",
          options: ["LCP", "INP", "CLS", "TTFB"],
          answer: 1,
          why: "INP measures the time from an interaction to the next screen update.",
        },
        {
          question: "What is the best way to prevent layout shift from images?",
          options: [
            "Lazy-load every image",
            "Set width and height so space is reserved",
            "Use only SVGs",
            "Load images with JavaScript",
          ],
          answer: 1,
          why: "With known dimensions, the browser reserves the space before the image loads, so nothing moves.",
        },
      ],
    },
    {
      slug: "ship-less-load-smarter",
      title: "Ship Less, Load Smarter",
      summary: "Code splitting, lazy loading, images, fonts and prefetching: the everyday tools for a fast app.",
      minutes: 10,
      level: "Intermediate",
      outcomes: [
        "Why JavaScript is the most expensive byte",
        "Code splitting and lazy loading",
        "Optimizing images and fonts",
        "Preload, prefetch and preconnect",
      ],
      diagram: {
        nodes: [
          { id: "bundle", label: "Big bundle", sub: "800 KB", icon: "package", x: 20, y: 45, tone: "rose" },
          { id: "route", label: "Per-route", sub: "chunks", icon: "file", x: 70, y: 16, tone: "green" },
          { id: "lazy", label: "Lazy parts", sub: "on demand", icon: "timer", x: 70, y: 45, tone: "violet" },
          { id: "media", label: "Images/fonts", sub: "optimized", icon: "image", x: 70, y: 74, tone: "orange" },
          { id: "browser", label: "Browser", sub: "loads less", icon: "browser", x: 138, y: 45, tone: "sky" },
        ],
        edges: [
          { from: "bundle", to: "route" },
          { from: "bundle", to: "lazy" },
          { from: "bundle", to: "media" },
          { from: "route", to: "browser" },
          { from: "lazy", to: "browser", dashed: true },
          { from: "media", to: "browser" },
        ],
      },
      steps: [
        {
          title: "JavaScript is the most expensive byte",
          kind: "problem",
          body: [
            "A 200 KB image just needs decoding. 200 KB of JavaScript has to be downloaded, parsed, compiled and run, all on the main thread. On a cheap phone that can take seconds.",
            "So the best performance trick is simple: **send less JavaScript**.",
          ],
          focus: { nodes: ["bundle"], note: "One big file blocks everything" },
        },
        {
          title: "Split code by route",
          kind: "concept",
          body: [
            "**Code splitting** breaks one big bundle into smaller chunks. Next.js does this per route automatically, so the home page doesn’t download the settings page code.",
            "Server Components help even more, because their code never ships at all.",
          ],
          focus: {
            nodes: ["route", "browser"],
            flow: [
              ["bundle", "route"],
              ["route", "browser"],
            ],
          },
        },
        {
          title: "Lazy-load heavy parts",
          kind: "concept",
          body: [
            "Charts, editors, maps and 3D scenes are heavy. Load them only when they’re needed, for example when a modal opens or the section scrolls into view.",
          ],
          code: {
            lang: "tsx",
            source: `"use client";
import dynamic from "next/dynamic";

const Chart = dynamic(() => import("./chart"), {
  ssr: false,
  loading: () => <ChartSkeleton />,
});`,
            caption: "This course loads its Three.js hero exactly like this",
          },
          focus: {
            nodes: ["lazy", "browser"],
            flow: [
              ["bundle", "lazy"],
              ["lazy", "browser"],
            ],
          },
        },
        {
          title: "Images and fonts",
          kind: "concept",
          body: [
            "Images are often the biggest files on a page. `next/image` resizes them, converts them to AVIF/WebP, lazy-loads anything below the fold, and reserves space to prevent layout shift.",
            "`next/font` downloads fonts at build time and hosts them yourself, so there’s no extra trip to Google and no jumping text.",
          ],
          code: {
            lang: "tsx",
            source: `import { JetBrains_Mono } from "next/font/google";

const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap" });`,
          },
          focus: {
            nodes: ["media", "browser"],
            flow: [
              ["bundle", "media"],
              ["media", "browser"],
            ],
          },
        },
        {
          title: "Load the next thing early",
          kind: "summary",
          body: [
            "**Preload** says “I need this file very soon on this page”. **Prefetch** says “the user will probably go here next”. **Preconnect** warms up a connection to another domain.",
            "Next.js `<Link>` prefetches routes when links scroll into view, which is why navigation feels instant.",
          ],
          list: [
            "Split by route (automatic in Next.js)",
            "Lazy-load heavy widgets",
            "Use next/image and next/font",
            "Prefetch likely next pages",
          ],
          focus: {
            nodes: ["route", "lazy", "media", "browser"],
            flow: [
              ["route", "browser"],
              ["lazy", "browser"],
              ["media", "browser"],
            ],
          },
        },
      ],
      quiz: [
        {
          question: "Why is 200 KB of JavaScript slower than a 200 KB image?",
          options: [
            "JavaScript downloads more slowly",
            "JS must also be parsed, compiled and executed on the main thread",
            "Images are always cached",
            "It isn’t; they cost the same",
          ],
          answer: 1,
          why: "Download is only part of the cost. Running JS blocks the main thread, so the page can’t respond.",
        },
        {
          question: "When should you lazy-load a component?",
          options: [
            "Always, for every component",
            "When it is heavy and not needed for the first view",
            "Only for text",
            "Never with Next.js",
          ],
          answer: 1,
          why: "Lazy-loading heavy, non-critical parts keeps the first load small.",
        },
      ],
    },
    {
      slug: "big-lists-busy-uis",
      title: "Big Lists & Busy UIs",
      summary:
        "Pagination, infinite scroll, virtualization, debouncing and web workers, for screens with lots going on.",
      minutes: 10,
      level: "Intermediate",
      outcomes: [
        "Pagination vs infinite scroll",
        "Virtualizing long lists",
        "Debounce vs throttle",
        "Moving heavy work off the main thread",
      ],
      diagram: {
        nodes: [
          { id: "data", label: "10,000 rows", sub: "data", icon: "list", x: 20, y: 45, tone: "rose" },
          { id: "window", label: "Visible window", sub: "~20 rows", icon: "eye", x: 76, y: 22, tone: "green" },
          { id: "worker", label: "Web Worker", sub: "heavy work", icon: "cpu", x: 76, y: 70, tone: "violet" },
          { id: "dom", label: "DOM", sub: "small & fast", icon: "browser", x: 136, y: 45, tone: "sky" },
        ],
        edges: [
          { from: "data", to: "window", label: "slice" },
          { from: "data", to: "worker" },
          { from: "worker", to: "dom", label: "result" },
          { from: "window", to: "dom" },
        ],
      },
      steps: [
        {
          title: "10,000 rows freeze the page",
          kind: "problem",
          body: [
            "Rendering 10,000 list items creates 10,000+ DOM nodes. The browser has to lay out and paint all of them, even the ones you can’t see. Scrolling stutters and memory climbs.",
          ],
          focus: { nodes: ["data"], note: "Too many DOM nodes" },
        },
        {
          title: "Pagination or infinite scroll?",
          kind: "tradeoff",
          body: [
            "**Pagination** (pages 1, 2, 3) is good when users need to find their place again, like search results or admin tables. **Infinite scroll** suits feeds where people browse.",
            "For infinite scroll, use an `IntersectionObserver` on a sentinel element near the bottom to load the next page.",
          ],
          table: {
            headers: ["", "Pagination", "Infinite scroll"],
            rows: [
              ["Find your place again", "Easy", "Hard"],
              ["Reach the footer", "Yes", "Often never"],
              ["Feels effortless", "Less", "More"],
            ],
          },
          focus: { nodes: ["data", "window"] },
        },
        {
          title: "Virtualization: only draw what you see",
          kind: "concept",
          body: [
            "**Virtualization** (or windowing) renders only the rows on screen, plus a few extra. As you scroll, it reuses the same small set of DOM nodes with new data.",
            "Libraries like **TanStack Virtual** handle the maths. Ten thousand rows then feel like twenty.",
          ],
          keyIdea: "The DOM should only contain what the user can see.",
          focus: {
            nodes: ["window", "dom"],
            flow: [
              ["data", "window"],
              ["window", "dom"],
            ],
          },
        },
        {
          title: "Debounce and throttle",
          kind: "concept",
          body: [
            "Typing in a search box fires an event on every key. **Debounce** waits until the user stops typing (say 300 ms) and then runs once. That’s perfect for search requests.",
            "**Throttle** runs at most once every N ms, which suits scroll or resize handlers.",
          ],
          code: {
            lang: "ts",
            source: `function debounce<T extends unknown[]>(fn: (...args: T) => void, ms: number) {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: T) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

const search = debounce((q: string) => fetchResults(q), 300);`,
          },
          focus: { nodes: ["window"] },
        },
        {
          title: "Move heavy work off the main thread",
          kind: "summary",
          body: [
            "Sorting a huge list, parsing a big file or processing an image blocks the main thread, and the page freezes. A **Web Worker** runs that code on a separate thread and posts the result back.",
          ],
          list: [
            "Paginate or infinite-scroll with cursors",
            "Virtualize long lists",
            "Debounce input, throttle scroll",
            "Use Web Workers for heavy maths",
          ],
          focus: {
            nodes: ["data", "worker", "dom"],
            flow: [
              ["data", "worker"],
              ["worker", "dom"],
            ],
          },
        },
      ],
      quiz: [
        {
          question: "You want to call a search API only after the user stops typing. Use…",
          options: ["Throttle", "Debounce", "setInterval", "A Web Worker"],
          answer: 1,
          why: "Debounce waits for a pause in events and then runs once.",
        },
        {
          question: "What does list virtualization do?",
          options: [
            "Loads data from a virtual server",
            "Renders only the items visible on screen",
            "Compresses the list",
            "Moves the list into a Web Worker",
          ],
          answer: 1,
          why: "By only rendering visible rows, the DOM stays small no matter how big the data is.",
        },
      ],
    },
  ],
};

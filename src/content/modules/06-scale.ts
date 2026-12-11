import type { Module } from "../types";

export const scale: Module = {
  slug: "scaling-up",
  title: "Scaling Up",
  description: "Apps that work offline, update in real time, and grow across many teams.",
  tone: "sky",
  icon: "cloud",
  lessons: [
    {
      slug: "offline-and-pwa",
      title: "Offline-First & PWAs",
      summary: "Keep working on a train with no signal: service workers, IndexedDB and optimistic updates.",
      minutes: 10,
      level: "Advanced",
      outcomes: [
        "What makes an app a PWA",
        "Service worker caching strategies",
        "Storing data with IndexedDB",
        "Optimistic UI and sync queues",
      ],
      diagram: {
        nodes: [
          { id: "ui", label: "UI", sub: "instant updates", icon: "browser", x: 20, y: 45, tone: "orange" },
          { id: "idb", label: "IndexedDB", sub: "local data", icon: "hardDrive", x: 68, y: 18, tone: "green" },
          { id: "queue", label: "Sync queue", sub: "pending changes", icon: "list", x: 68, y: 72, tone: "violet" },
          { id: "sw", label: "Service worker", sub: "network proxy", icon: "shield", x: 108, y: 45, tone: "sky" },
          { id: "server", label: "Server", icon: "server", x: 146, y: 45, tone: "mint" },
        ],
        edges: [
          { from: "ui", to: "idb" },
          { from: "ui", to: "queue" },
          { from: "queue", to: "sw" },
          { from: "idb", to: "sw", dashed: true },
          { from: "sw", to: "server" },
        ],
      },
      steps: [
        {
          title: "The network is not always there",
          kind: "problem",
          body: [
            "Lifts, trains, flaky Wi-Fi. If every action waits on the network, the app feels broken whenever the signal drops.",
            "**Offline-first** flips the idea: read and write locally first, and sync with the server when you can.",
          ],
          focus: { nodes: ["ui", "server"], note: "Connection lost" },
        },
        {
          title: "Service workers",
          kind: "concept",
          body: [
            "A **service worker** sits between your app and the network, like a tiny programmable proxy. It decides whether to answer from cache or from the network.",
          ],
          table: {
            headers: ["Strategy", "How it works", "Good for"],
            rows: [
              ["Cache first", "Use cache, fall back to network", "Fonts, icons, app shell"],
              ["Network first", "Try network, fall back to cache", "Articles, feeds"],
              ["Stale-while-revalidate", "Cache now, update in background", "Avatars, non-critical data"],
            ],
          },
          focus: {
            nodes: ["sw"],
            flow: [
              ["sw", "server"],
              ["server", "sw"],
            ],
          },
        },
        {
          title: "Store data on the device",
          kind: "concept",
          body: [
            "`localStorage` is small and blocks the main thread. For real app data, use **IndexedDB**: a database in the browser that can hold large amounts of structured data. The `idb` library makes its API pleasant.",
          ],
          focus: {
            nodes: ["ui", "idb"],
            flow: [
              ["ui", "idb"],
              ["idb", "ui"],
            ],
          },
        },
        {
          title: "Optimistic updates",
          kind: "concept",
          body: [
            "When the user taps “like”, show the like **immediately**, as if the server already said yes. Send the request in the background. If it fails, roll back and show a message.",
            "React 19’s `useOptimistic` hook is built for this.",
          ],
          code: {
            lang: "tsx",
            source: `const [optimisticLikes, addLike] = useOptimistic(
  likes,
  (current, _: void) => current + 1,
);

async function onLike() {
  addLike();            // UI updates now
  await likePost(id);   // server catches up
}`,
          },
          keyIdea: "Most requests succeed. Design for the common case, and handle the rare failure.",
          focus: { nodes: ["ui", "queue"], flow: [["ui", "queue"]] },
        },
        {
          title: "Sync when you’re back",
          kind: "summary",
          body: [
            "Changes made offline go into a **sync queue**. When the connection returns, the queue sends them in order. If the server has newer data, you need a rule to resolve the conflict, which is the topic of the next lesson.",
            "Add a web app manifest and the app can also be installed to the home screen. That makes it a **Progressive Web App**.",
          ],
          focus: {
            nodes: ["queue", "sw", "server"],
            flow: [
              ["queue", "sw"],
              ["sw", "server"],
            ],
          },
        },
      ],
      quiz: [
        {
          question: "Which storage is best for large structured app data in the browser?",
          options: ["Cookies", "localStorage", "IndexedDB", "sessionStorage"],
          answer: 2,
          why: "IndexedDB is asynchronous, large and structured. It’s built for real app data.",
        },
        {
          question: "What is an optimistic update?",
          options: [
            "Waiting for the server before updating the UI",
            "Updating the UI immediately and rolling back if the request fails",
            "Retrying requests forever",
            "Caching HTML at build time",
          ],
          answer: 1,
          why: "It assumes success to make the app feel instant, with a rollback for the rare failure.",
        },
      ],
    },
    {
      slug: "real-time-collaboration",
      title: "Real-Time & Collaboration",
      summary: "Presence, live cursors and what happens when two people edit the same thing at once.",
      minutes: 11,
      level: "Advanced",
      outcomes: [
        "Presence and live cursors",
        "Handling reconnects",
        "Last-write-wins vs OT vs CRDTs",
        "When to use a library",
      ],
      diagram: {
        nodes: [
          { id: "alice", label: "Alice", sub: "editing", icon: "user", x: 20, y: 18, tone: "orange" },
          { id: "bob", label: "Bob", sub: "editing", icon: "user", x: 20, y: 72, tone: "violet" },
          { id: "hub", label: "Sync server", sub: "WebSocket", icon: "radio", x: 82, y: 45, tone: "green" },
          { id: "doc", label: "Shared doc", sub: "CRDT", icon: "file", x: 140, y: 45, tone: "sky" },
        ],
        edges: [
          { from: "alice", to: "hub" },
          { from: "bob", to: "hub" },
          { from: "hub", to: "doc" },
        ],
      },
      steps: [
        {
          title: "Two people, one document",
          kind: "problem",
          body: [
            "Alice and Bob edit the same sentence at the same moment. Whose change wins? Does anyone’s work disappear? This is the core problem of apps like Google Docs, Figma and Notion.",
          ],
          focus: {
            nodes: ["alice", "bob"],
            flow: [
              ["alice", "hub"],
              ["bob", "hub"],
            ],
          },
        },
        {
          title: "Presence: who is here?",
          kind: "concept",
          body: [
            "**Presence** shows who is online, where their cursor is, and what they’ve selected. It’s sent over a WebSocket many times per second, so throttle it (e.g. every 50 ms) and never store it in the database.",
          ],
          focus: {
            nodes: ["alice", "bob", "hub"],
            flow: [
              ["alice", "hub"],
              ["hub", "bob"],
            ],
          },
        },
        {
          title: "Three ways to merge changes",
          kind: "tradeoff",
          body: [
            "**Last write wins** is simple: the later change replaces the earlier one. It’s fine for a settings toggle, but terrible for text.",
            "**Operational Transformation (OT)** adjusts each edit based on edits that happened at the same time. Google Docs uses it, and it needs a central server. **CRDTs** are data types designed so that edits always merge to the same result, in any order. They also work offline and peer-to-peer.",
          ],
          table: {
            headers: ["Method", "Complexity", "Offline", "Example"],
            rows: [
              ["Last write wins", "Low", "Loses data", "Settings"],
              ["OT", "High", "Limited", "Google Docs"],
              ["CRDT", "Medium (with a library)", "Great", "Figma-style, Yjs apps"],
            ],
          },
          focus: { nodes: ["hub", "doc"], flow: [["hub", "doc"]] },
        },
        {
          title: "Reconnects happen all the time",
          kind: "concept",
          body: [
            "Laptops sleep and phones switch networks. Reconnect automatically with **exponential backoff** (wait 1 s, 2 s, 4 s… plus some randomness), then fetch anything you missed since the last message ID.",
          ],
          code: {
            lang: "ts",
            source: `function backoff(attempt: number) {
  const base = Math.min(30_000, 1000 * 2 ** attempt);
  return base / 2 + Math.random() * (base / 2); // add jitter
}`,
          },
          focus: {
            nodes: ["alice", "hub"],
            flow: [
              ["alice", "hub"],
              ["hub", "alice"],
            ],
          },
        },
        {
          title: "Use a library",
          kind: "summary",
          body: [
            "Don’t write a CRDT from scratch for a product. Libraries like **Yjs** and **Automerge**, or hosted services like **Liveblocks**, give you shared documents, presence and offline support out of the box.",
          ],
          keyIdea: "In an interview, explain the trade-off. In production, pick a proven library.",
          focus: {
            nodes: ["alice", "bob", "hub", "doc"],
            flow: [
              ["alice", "hub"],
              ["bob", "hub"],
              ["hub", "doc"],
            ],
          },
        },
      ],
      quiz: [
        {
          question: "Why do CRDTs suit offline collaboration?",
          options: [
            "They need a central server for every edit",
            "Edits merge to the same result in any order",
            "They use last-write-wins",
            "They store data in cookies",
          ],
          answer: 1,
          why: "CRDT merges are order-independent, so devices can sync later and still agree.",
        },
        {
          question: "How should a client reconnect after the socket drops?",
          options: [
            "Retry every 10 ms forever",
            "Never reconnect",
            "Exponential backoff with jitter",
            "Reload the page",
          ],
          answer: 2,
          why: "Backoff avoids hammering the server, and jitter spreads out reconnects from many clients.",
        },
      ],
    },
    {
      slug: "scaling-teams",
      title: "Monorepos & Micro-Frontends",
      summary: "How big companies split one frontend across many teams, and when not to.",
      minutes: 10,
      level: "Advanced",
      outcomes: [
        "Monorepos and shared packages",
        "What micro-frontends are",
        "Module Federation and multi-zones",
        "The real cost of splitting",
      ],
      diagram: {
        nodes: [
          { id: "shell", label: "App shell", sub: "nav, auth", icon: "layers", x: 80, y: 16, tone: "green" },
          { id: "search", label: "Search team", sub: "/search", icon: "search", x: 26, y: 70, tone: "orange" },
          { id: "cart", label: "Cart team", sub: "/cart", icon: "cart", x: 80, y: 70, tone: "violet" },
          { id: "account", label: "Account team", sub: "/account", icon: "user", x: 134, y: 70, tone: "sky" },
          { id: "ds", label: "Design system", sub: "shared pkg", icon: "palette", x: 140, y: 16, tone: "rose" },
        ],
        edges: [
          { from: "shell", to: "search" },
          { from: "shell", to: "cart" },
          { from: "shell", to: "account" },
          { from: "ds", to: "shell", dashed: true },
        ],
      },
      steps: [
        {
          title: "200 engineers, one codebase",
          kind: "problem",
          body: [
            "At a certain size, one team’s change breaks another team’s page, builds take 20 minutes, and every release needs ten approvals. Teams want to move **independently**.",
          ],
          focus: { nodes: ["search", "cart", "account"] },
        },
        {
          title: "Monorepo first",
          kind: "concept",
          body: [
            "A **monorepo** keeps many apps and packages in one Git repository, with tools like **Turborepo** or **Nx** to build only what changed. Shared code, like the design system, lives in a package everyone imports.",
            "This solves most scaling pain without splitting the app at runtime.",
          ],
          code: {
            lang: "bash",
            source: `apps/
  web/            # Next.js app
  admin/
packages/
  ui/             # design system
  config/         # eslint, tsconfig`,
          },
          focus: { nodes: ["ds", "shell"], flow: [["ds", "shell"]] },
        },
        {
          title: "Micro-frontends",
          kind: "concept",
          body: [
            "**Micro-frontends** split the UI into parts that different teams build and **deploy separately**. An app shell stitches them together at runtime.",
            "Ways to do it: separate routes per team (Next.js **multi-zones**), runtime loading with **Module Federation**, or Web Components.",
          ],
          focus: {
            nodes: ["shell", "search", "cart", "account"],
            flow: [
              ["shell", "search"],
              ["shell", "cart"],
              ["shell", "account"],
            ],
          },
        },
        {
          title: "The cost of splitting",
          kind: "tradeoff",
          body: [
            "Micro-frontends bring real problems: duplicate React copies, mismatched designs, harder shared state, and slower pages if you’re not careful.",
          ],
          table: {
            headers: ["", "Monorepo", "Micro-frontends"],
            rows: [
              ["Independent deploys", "Partly", "Yes"],
              ["Performance", "Best", "Needs care"],
              ["Consistency", "Easy", "Harder"],
              ["Good for", "Most companies", "Very large orgs"],
            ],
          },
          keyIdea: "Split by team **only** when team coordination costs more than the technical overhead.",
          focus: { nodes: ["search", "cart", "account"] },
        },
        {
          title: "Rules that keep it sane",
          kind: "summary",
          body: ["Whatever you choose, a few rules keep a big frontend healthy."],
          list: [
            "One shared design system package",
            "Clear ownership: each folder or zone has a team",
            "Communicate through URLs and events, not shared globals",
            "Performance budgets checked in CI",
          ],
          focus: {
            nodes: ["shell", "search", "cart", "account", "ds"],
            flow: [
              ["ds", "shell"],
              ["shell", "search"],
              ["shell", "cart"],
              ["shell", "account"],
            ],
          },
        },
      ],
      quiz: [
        {
          question: "What is the main benefit of micro-frontends?",
          options: [
            "Smaller bundles automatically",
            "Teams can build and deploy parts independently",
            "No need for a design system",
            "Better SEO",
          ],
          answer: 1,
          why: "Independent deploys are the main reason. It’s an organisational benefit, not a performance one.",
        },
        {
          question: "A 15-person startup wants micro-frontends. Good idea?",
          options: [
            "Yes, always",
            "Usually not; a single app or monorepo is simpler and faster",
            "Only with GraphQL",
            "Only if they use Web Components",
          ],
          answer: 1,
          why: "The overhead only pays off when coordinating many teams is the bigger problem.",
        },
      ],
    },
  ],
};

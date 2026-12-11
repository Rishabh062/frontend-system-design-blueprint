import type { Module } from "../types";

export const data: Module = {
  slug: "data-and-state",
  title: "Data & State",
  description:
    "How the frontend talks to servers, where each piece of state should live, and how caching keeps it all fast.",
  tone: "orange",
  icon: "database",
  lessons: [
    {
      slug: "talking-to-servers",
      title: "Talking to Servers",
      summary:
        "REST, GraphQL, polling, Server-Sent Events and WebSockets, explained with one simple question: who speaks first?",
      minutes: 11,
      level: "Beginner",
      outcomes: [
        "REST vs GraphQL in plain words",
        "Pagination with offsets vs cursors",
        "Polling, SSE and WebSockets",
        "Picking the right tool for real-time",
      ],
      diagram: {
        nodes: [
          { id: "client", label: "Client", sub: "your app", icon: "browser", x: 20, y: 45, tone: "orange" },
          { id: "rest", label: "REST", sub: "many URLs", icon: "list", x: 80, y: 14, tone: "green" },
          { id: "gql", label: "GraphQL", sub: "one URL", icon: "git", x: 80, y: 38, tone: "violet" },
          { id: "sse", label: "SSE", sub: "server → client", icon: "radio", x: 80, y: 62, tone: "sky" },
          { id: "ws", label: "WebSocket", sub: "both ways", icon: "zap", x: 80, y: 84, tone: "rose" },
          { id: "server", label: "Server", icon: "server", x: 140, y: 45, tone: "mint" },
        ],
        edges: [
          { from: "client", to: "rest" },
          { from: "client", to: "gql" },
          { from: "client", to: "sse" },
          { from: "client", to: "ws" },
          { from: "rest", to: "server" },
          { from: "gql", to: "server" },
          { from: "sse", to: "server" },
          { from: "ws", to: "server" },
        ],
      },
      steps: [
        {
          title: "The client asks, the server answers",
          kind: "problem",
          body: [
            "Most web traffic is **request → response**: the client asks and the server answers. But a chat app needs the server to speak first when a new message arrives.",
            "So the first question is always: **who needs to start the conversation?**",
          ],
          focus: { nodes: ["client", "server"] },
        },
        {
          title: "REST: one URL per thing",
          kind: "concept",
          body: [
            "**REST** uses URLs for resources and HTTP verbs for actions: `GET /posts`, `POST /posts`, `DELETE /posts/42`. It is simple, works with HTTP caching, and is the most common choice.",
            "The downside: a screen may need three requests, or get back more fields than it needs.",
          ],
          code: {
            lang: "http",
            source: `GET /api/feed?cursor=abc123&limit=10

{
  "items": [{ "id": "p1", "text": "Hello" }],
  "nextCursor": "def456"
}`,
            caption: "Cursor pagination: “give me 10 after this one”",
          },
          focus: {
            nodes: ["client", "rest", "server"],
            flow: [
              ["client", "rest"],
              ["rest", "server"],
              ["server", "rest"],
              ["rest", "client"],
            ],
          },
        },
        {
          title: "GraphQL: ask for exactly what you need",
          kind: "concept",
          body: [
            "With **GraphQL** there is one endpoint. The client sends a query describing the exact shape it wants, and gets exactly that back, often in one trip.",
            "It’s great when many screens need different slices of the same data. The cost is more setup, and HTTP caching is harder.",
          ],
          code: {
            lang: "graphql",
            source: `query Feed {
  feed(first: 10) {
    id
    text
    author { name avatarUrl }
  }
}`,
          },
          focus: {
            nodes: ["client", "gql", "server"],
            flow: [
              ["client", "gql"],
              ["gql", "server"],
              ["server", "gql"],
              ["gql", "client"],
            ],
          },
        },
        {
          title: "When the server speaks first",
          kind: "concept",
          body: [
            "**Polling** asks “anything new?” every few seconds. It’s simple but wasteful. **Server-Sent Events (SSE)** keep one HTTP connection open, and the server pushes updates down it. That’s ideal for notifications, live scores and AI text streaming.",
            "**WebSockets** open a two-way channel. Use them when both sides talk often, as in chat, multiplayer games or collaborative editing.",
          ],
          focus: {
            nodes: ["sse", "ws", "server"],
            flow: [
              ["server", "sse"],
              ["sse", "client"],
              ["client", "ws"],
              ["ws", "server"],
              ["server", "ws"],
              ["ws", "client"],
            ],
          },
        },
        {
          title: "Choosing quickly",
          kind: "tradeoff",
          body: ["Start simple. Only reach for real-time tools when the product truly needs them."],
          table: {
            headers: ["Need", "Use"],
            rows: [
              ["Load data for a page", "REST or GraphQL"],
              ["Updates every minute is fine", "Polling"],
              ["Server pushes updates", "SSE"],
              ["Both sides talk a lot", "WebSocket"],
            ],
          },
          keyIdea: "Use **cursor** pagination for feeds. Offsets break when new items are added at the top.",
          focus: { nodes: ["rest", "gql", "sse", "ws"] },
        },
      ],
      quiz: [
        {
          question: "Live sports scores update often, but only the server sends data. Best fit?",
          options: ["WebSocket", "Server-Sent Events", "GraphQL mutation", "Reload the page"],
          answer: 1,
          why: "SSE is a simple one-way push from server to client over plain HTTP.",
        },
        {
          question: "Why are cursors better than offsets for an infinite feed?",
          options: [
            "They are shorter strings",
            "New posts at the top don’t shift your position, so you don’t see duplicates",
            "They work without a server",
            "Offsets are not allowed in REST",
          ],
          answer: 1,
          why: "An offset counts from the top. If new items arrive, everything shifts. A cursor points to a specific item.",
        },
      ],
    },
    {
      slug: "state-management",
      title: "Where Should State Live?",
      summary: "A simple map for local state, shared state, server state, URL state and form state.",
      minutes: 10,
      level: "Intermediate",
      outcomes: [
        "The five kinds of state",
        "Why server state needs its own tool",
        "When to put state in the URL",
        "Avoiding needless re-renders",
      ],
      diagram: {
        nodes: [
          { id: "local", label: "Local", sub: "useState", icon: "box", x: 22, y: 18, tone: "green" },
          { id: "url", label: "URL", sub: "?q=shoes", icon: "globe", x: 22, y: 72, tone: "sky" },
          { id: "ui", label: "Component", sub: "renders", icon: "palette", x: 80, y: 45, tone: "orange" },
          { id: "global", label: "Shared", sub: "Zustand / Context", icon: "layers", x: 138, y: 18, tone: "violet" },
          { id: "server", label: "Server state", sub: "TanStack Query", icon: "database", x: 138, y: 72, tone: "mint" },
        ],
        edges: [
          { from: "local", to: "ui" },
          { from: "url", to: "ui" },
          { from: "global", to: "ui" },
          { from: "server", to: "ui" },
        ],
      },
      steps: [
        {
          title: "One giant store is a trap",
          kind: "problem",
          body: [
            "Older apps often put everything in one global store: form inputs, API data, modal flags. Every change re-renders lots of components, and the store becomes a junk drawer.",
            "A better approach: put each piece of state **as close as possible** to where it’s used, in the right kind of home.",
          ],
          focus: { nodes: ["ui"] },
        },
        {
          title: "Local and shared state",
          kind: "concept",
          body: [
            "**Local state** (`useState`) is for one component: is this dropdown open? Start here every time.",
            "**Shared state** is for things many parts need: the logged-in user, the theme, the cart. Use React Context for rarely-changing values, or a small store like **Zustand** for values that change often.",
          ],
          code: {
            lang: "ts",
            source: `import { create } from "zustand";

type CartState = { count: number; add: () => void };

export const useCart = create<CartState>((set) => ({
  count: 0,
  add: () => set((s) => ({ count: s.count + 1 })),
}));`,
          },
          focus: {
            nodes: ["local", "global", "ui"],
            flow: [
              ["local", "ui"],
              ["global", "ui"],
            ],
          },
        },
        {
          title: "Server state is different",
          kind: "concept",
          body: [
            "Data from an API isn’t really yours. It’s a **copy** that can go stale. It needs loading states, errors, retries, caching and refetching.",
            "Tools like **TanStack Query** or **SWR** handle all of that. In Next.js, Server Components can often fetch the data directly, so you need less client-side state.",
          ],
          code: {
            lang: "tsx",
            source: `const { data, isPending, error } = useQuery({
  queryKey: ["feed", userId],
  queryFn: () => fetchFeed(userId),
  staleTime: 30_000, // fresh for 30s
});`,
          },
          keyIdea: "Don’t copy API data into a global store. Let a server-state library own it.",
          focus: { nodes: ["server", "ui"], flow: [["server", "ui"]] },
        },
        {
          title: "Put shareable state in the URL",
          kind: "concept",
          body: [
            "Search terms, filters, tabs and page numbers belong in the **URL**. Users can then bookmark, share and refresh without losing their place, and the back button just works.",
          ],
          code: {
            lang: "tsx",
            source: `// /shop?category=shoes&sort=price
const params = useSearchParams();
const category = params.get("category") ?? "all";`,
          },
          focus: { nodes: ["url", "ui"], flow: [["url", "ui"]] },
        },
        {
          title: "A quick decision map",
          kind: "summary",
          body: ["Ask these questions in order, and stop at the first “yes”."],
          table: {
            headers: ["Question", "Put it in"],
            rows: [
              ["Does it come from the server?", "Server state (Query / RSC)"],
              ["Should a shared link keep it?", "URL"],
              ["Do many distant parts need it?", "Shared store"],
              ["Otherwise", "Local state"],
            ],
          },
          focus: {
            nodes: ["local", "url", "global", "server", "ui"],
            flow: [
              ["server", "ui"],
              ["url", "ui"],
              ["global", "ui"],
              ["local", "ui"],
            ],
          },
        },
      ],
      quiz: [
        {
          question: "Where should the active filters on a product list live?",
          options: ["In a global store only", "In the URL", "In localStorage", "In a CSS variable"],
          answer: 1,
          why: "Filters in the URL survive refreshes, can be shared, and work with the back button.",
        },
        {
          question: "What makes server state different from UI state?",
          options: [
            "It is always a string",
            "It’s a copy of remote data that can go stale and needs caching and refetching",
            "It cannot be shown in components",
            "It lives in cookies",
          ],
          answer: 1,
          why: "The server owns the truth. Your app holds a cached snapshot that needs managing.",
        },
      ],
    },
    {
      slug: "caching",
      title: "Caching, Layer by Layer",
      summary:
        "The browser cache, the CDN, service workers and in-memory caches, plus the one pattern that ties them together.",
      minutes: 10,
      level: "Intermediate",
      outcomes: [
        "The caching layers between user and server",
        "Cache-Control headers in plain words",
        "Stale-while-revalidate",
        "How to bust a cache safely",
      ],
      diagram: {
        nodes: [
          { id: "app", label: "App memory", sub: "Query cache", icon: "cpu", x: 18, y: 45, tone: "orange" },
          { id: "sw", label: "Service worker", sub: "offline cache", icon: "shield", x: 50, y: 18, tone: "violet" },
          { id: "http", label: "HTTP cache", sub: "browser disk", icon: "hardDrive", x: 50, y: 72, tone: "green" },
          { id: "cdn", label: "CDN", sub: "edge", icon: "cloud", x: 98, y: 45, tone: "sky" },
          { id: "origin", label: "Origin", sub: "server", icon: "server", x: 142, y: 45, tone: "mint" },
        ],
        edges: [
          { from: "app", to: "sw" },
          { from: "app", to: "http" },
          { from: "sw", to: "cdn" },
          { from: "http", to: "cdn" },
          { from: "cdn", to: "origin" },
        ],
      },
      steps: [
        {
          title: "Why ask twice?",
          kind: "problem",
          body: [
            "If the logo hasn’t changed, downloading it again on every page is wasted time and money. A **cache** keeps a copy so the next request is instant.",
            "There are caches at every step between the user and the server. Each one can answer before the request goes further.",
          ],
          focus: { nodes: ["app", "sw", "http", "cdn", "origin"] },
        },
        {
          title: "HTTP caching with headers",
          kind: "concept",
          body: [
            "The server tells caches what to do with the `Cache-Control` header. `max-age` says how long a copy is fresh. `public` lets CDNs keep it. `no-store` means never cache (use it for private data).",
            "For files with a hash in the name, like `app.3f9a1.js`, cache them forever. A new version gets a new name.",
          ],
          code: {
            lang: "http",
            source: `# Hashed JS/CSS: cache for a year
Cache-Control: public, max-age=31536000, immutable

# HTML: always check for a newer version
Cache-Control: no-cache

# Bank balance: never store
Cache-Control: no-store`,
          },
          focus: {
            nodes: ["http", "cdn"],
            flow: [
              ["app", "http"],
              ["http", "cdn"],
            ],
          },
        },
        {
          title: "Stale-while-revalidate",
          kind: "concept",
          body: [
            "This is the most useful caching idea on the frontend: **show the cached copy right away, then fetch a fresh one in the background** and update the screen.",
            "Users see something instantly, and it fixes itself a moment later. TanStack Query, SWR, CDNs and Next.js caching all use this idea.",
          ],
          code: {
            lang: "http",
            source: `Cache-Control: max-age=60, stale-while-revalidate=300`,
            caption: "Fresh for 60s, then stale-but-usable for 5 more minutes while it refreshes",
          },
          keyIdea: "Fast now, correct soon. That’s stale-while-revalidate.",
          focus: {
            nodes: ["app", "cdn", "origin"],
            flow: [
              ["cdn", "app"],
              ["cdn", "origin"],
              ["origin", "cdn"],
            ],
          },
        },
        {
          title: "Service workers and app memory",
          kind: "concept",
          body: [
            "A **service worker** is a script that sits between your app and the network. It can serve files from its own cache, even offline. You’ll use it in the offline lesson.",
            "The **in-memory cache** in libraries like TanStack Query stops the same request firing twice when two components need the same data.",
          ],
          focus: {
            nodes: ["sw", "app"],
            flow: [
              ["app", "sw"],
              ["sw", "app"],
            ],
          },
        },
        {
          title: "The hardest part: invalidation",
          kind: "tradeoff",
          body: [
            "Caching is easy. Knowing **when to throw a copy away** is hard. After a user edits their profile, every cached copy of that profile is now wrong.",
            "Common fixes: hashed file names, short `max-age` on HTML, tag-based revalidation in Next.js (`revalidateTag`), and invalidating query keys after a mutation.",
          ],
          code: {
            lang: "ts",
            source: `// After saving, tell the cache that "profile" data changed
await saveProfile(data);
queryClient.invalidateQueries({ queryKey: ["profile", userId] });`,
          },
          focus: {
            nodes: ["app", "sw", "http", "cdn", "origin"],
            flow: [
              ["origin", "cdn"],
              ["cdn", "http"],
              ["http", "app"],
            ],
          },
        },
      ],
      quiz: [
        {
          question: "Which header is right for a hashed file like app.3f9a1.js?",
          options: ["no-store", "no-cache", "public, max-age=31536000, immutable", "private, max-age=0"],
          answer: 2,
          why: "The file name changes when the content changes, so the old copy can be cached forever safely.",
        },
        {
          question: "What does stale-while-revalidate do?",
          options: [
            "Blocks the page until fresh data arrives",
            "Shows cached data immediately and refreshes it in the background",
            "Deletes the cache every minute",
            "Only works offline",
          ],
          answer: 1,
          why: "It trades a tiny bit of freshness for a big gain in speed.",
        },
      ],
    },
  ],
};

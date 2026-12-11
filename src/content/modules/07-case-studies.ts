import type { Module } from "../types";

export const caseStudies: Module = {
  slug: "case-studies",
  title: "Interview Case Studies",
  description: "Put it all together. Design three classic products step by step with the RADIO framework.",
  tone: "paper",
  icon: "message",
  lessons: [
    {
      slug: "design-autocomplete",
      title: "Design an Autocomplete",
      summary: "The classic UI-component question: a search box that suggests results as you type.",
      minutes: 12,
      level: "Intermediate",
      outcomes: [
        "Applying RADIO to a component",
        "A flexible component API",
        "Debouncing, caching and race conditions",
        "Keyboard and screen-reader support",
      ],
      diagram: {
        nodes: [
          { id: "input", label: "Input", sub: "user types", icon: "search", x: 18, y: 45, tone: "orange" },
          { id: "ctrl", label: "Controller", sub: "debounce", icon: "timer", x: 60, y: 45, tone: "green" },
          { id: "cache", label: "Cache", sub: "query → results", icon: "hardDrive", x: 100, y: 16, tone: "violet" },
          { id: "api", label: "Search API", sub: "/search?q=", icon: "server", x: 142, y: 45, tone: "mint" },
          { id: "list", label: "Results list", sub: "role=listbox", icon: "list", x: 100, y: 76, tone: "sky" },
        ],
        edges: [
          { from: "input", to: "ctrl" },
          { from: "ctrl", to: "cache" },
          { from: "ctrl", to: "api", label: "fetch" },
          { from: "ctrl", to: "list" },
        ],
      },
      steps: [
        {
          title: "R · Requirements",
          kind: "practice",
          body: [
            "Start by asking questions. What kind of results (text, images, people)? How many? Should it work on mobile? Is it reused across many products?",
            "Let’s agree: a reusable component, text results from an API, keyboard support, and fast on slow networks.",
          ],
          list: [
            "Show suggestions as the user types",
            "Keyboard: ↑ ↓ Enter Esc",
            "Works on mobile and with screen readers",
            "Customisable result rendering",
          ],
          focus: { nodes: ["input"] },
        },
        {
          title: "A · Architecture",
          kind: "practice",
          body: [
            "Split it into an **Input**, a **Results list**, a **Controller** that holds the state and logic, and a **Cache** for past queries. The server is a black box with a search endpoint.",
          ],
          focus: {
            nodes: ["input", "ctrl", "cache", "list", "api"],
            flow: [
              ["input", "ctrl"],
              ["ctrl", "api"],
              ["api", "ctrl"],
              ["ctrl", "list"],
            ],
          },
        },
        {
          title: "D · Data model and I · Interface",
          kind: "practice",
          body: [
            "The controller holds: the query, the results, the highlighted index, loading and error states. Expose a small, flexible API, and let the parent decide how a result looks.",
          ],
          code: {
            lang: "tsx",
            source: `type AutocompleteProps<T> = {
  fetchResults: (query: string, signal: AbortSignal) => Promise<T[]>;
  renderItem: (item: T, active: boolean) => React.ReactNode;
  onSelect: (item: T) => void;
  debounceMs?: number;   // default 300
  minChars?: number;     // default 2
};`,
          },
          focus: { nodes: ["ctrl", "cache"] },
        },
        {
          title: "O · Network optimisations",
          kind: "practice",
          body: [
            "**Debounce** so you don’t call the API on every key. **Cache** results by query, so backspacing is instant. **Cancel stale requests** with `AbortController`, otherwise a slow old response can overwrite a newer one. This bug is called a **race condition**.",
          ],
          code: {
            lang: "ts",
            source: `let controller: AbortController | undefined;

async function search(q: string) {
  if (cache.has(q)) return cache.get(q);
  controller?.abort();                 // cancel the old request
  controller = new AbortController();
  const results = await fetchResults(q, controller.signal);
  cache.set(q, results);
  return results;
}`,
          },
          keyIdea: "Only the latest query is allowed to update the list.",
          focus: {
            nodes: ["ctrl", "cache", "api"],
            flow: [
              ["ctrl", "cache"],
              ["ctrl", "api"],
              ["api", "ctrl"],
            ],
          },
        },
        {
          title: "O · Accessibility & UX",
          kind: "practice",
          body: [
            'Use the **ARIA combobox** pattern: the input has `role="combobox"` and `aria-expanded`, the list has `role="listbox"`, and `aria-activedescendant` points at the highlighted option.',
            "Highlight the matching text, show loading and “no results” states, and keep the list small on mobile.",
          ],
          focus: { nodes: ["list", "input"], flow: [["ctrl", "list"]] },
        },
      ],
      quiz: [
        {
          question: "A slow response for “re” arrives after the response for “react”. What prevents wrong results?",
          options: ["Throttling", "Aborting or ignoring stale requests", "Bigger cache", "Server-side rendering"],
          answer: 1,
          why: "Cancel the old request, or check it matches the latest query before updating the list.",
        },
        {
          question: "Which ARIA role belongs on the results list?",
          options: ["menu", "listbox", "grid", "dialog"],
          answer: 1,
          why: "The combobox pattern pairs an input (combobox) with a listbox of options.",
        },
      ],
    },
    {
      slug: "design-news-feed",
      title: "Design a News Feed",
      summary: "The most asked frontend design question: an infinite, interactive feed like Facebook or X.",
      minutes: 14,
      level: "Advanced",
      outcomes: [
        "Scoping a large product",
        "Feed architecture and normalized data",
        "Cursor pagination and virtualization",
        "Optimistic likes and new-post banners",
      ],
      diagram: {
        nodes: [
          { id: "feed", label: "Feed UI", sub: "virtualized", icon: "list", x: 18, y: 45, tone: "orange" },
          { id: "composer", label: "Composer", sub: "new post", icon: "message", x: 58, y: 16, tone: "rose" },
          { id: "store", label: "Store", sub: "normalized", icon: "box", x: 58, y: 74, tone: "violet" },
          { id: "dal", label: "Data layer", sub: "cache + retry", icon: "layers", x: 102, y: 45, tone: "green" },
          { id: "api", label: "Feed API", sub: "cursor", icon: "server", x: 144, y: 45, tone: "mint" },
        ],
        edges: [
          { from: "composer", to: "store" },
          { from: "store", to: "feed" },
          { from: "store", to: "dal" },
          { from: "dal", to: "api" },
          { from: "composer", to: "dal", dashed: true, curve: 4 },
        ],
      },
      steps: [
        {
          title: "R · Requirements",
          kind: "practice",
          body: [
            "Scope it down. Core: browse an endless feed, create a post, like and comment. Out of scope: friends, notifications, ads.",
            "Non-functional: fast first load, smooth scrolling on phones, accessible, works on slow networks.",
          ],
          focus: { nodes: ["feed", "composer"] },
        },
        {
          title: "A · Architecture",
          kind: "practice",
          body: [
            "**Server-render** the first page of the feed for a fast LCP. Then the client takes over: a virtualized **Feed** list, a **Composer**, a **Store** for shared data, and a **Data layer** that fetches, caches and retries.",
          ],
          focus: {
            nodes: ["feed", "composer", "store", "dal", "api"],
            flow: [
              ["api", "dal"],
              ["dal", "store"],
              ["store", "feed"],
            ],
          },
        },
        {
          title: "D · Normalize the data",
          kind: "practice",
          body: [
            "The same user appears in many posts. If you store them nested, updating one avatar means finding every copy. Instead, **normalize**: store each thing once by ID, and reference it.",
          ],
          code: {
            lang: "ts",
            source: `type FeedState = {
  postIds: string[];                 // order of the feed
  posts: Record<string, Post>;      // post.authorId → users
  users: Record<string, User>;
  nextCursor: string | null;
};`,
          },
          focus: { nodes: ["store"] },
        },
        {
          title: "I · The API",
          kind: "practice",
          body: [
            "Use **cursor pagination** so new posts don’t cause duplicates. Return just enough data for each post card.",
          ],
          code: {
            lang: "http",
            source: `GET  /feed?cursor=<id>&limit=10   → { posts, users, nextCursor }
POST /posts      { text, media[] }  → Post
POST /posts/:id/like                 → { likes }`,
          },
          focus: {
            nodes: ["dal", "api"],
            flow: [
              ["dal", "api"],
              ["api", "dal"],
            ],
          },
        },
        {
          title: "O · Scrolling and loading",
          kind: "practice",
          body: [
            "Fetch the next page with an `IntersectionObserver` before the user hits the bottom. **Virtualize** the list so only visible posts are in the DOM. Lazy-load images with fixed sizes to avoid layout shift, and show skeletons while loading.",
          ],
          focus: {
            nodes: ["feed", "dal"],
            flow: [
              ["feed", "dal"],
              ["dal", "api"],
              ["api", "dal"],
              ["dal", "feed"],
            ],
          },
        },
        {
          title: "O · Interactions that feel instant",
          kind: "practice",
          body: [
            "Likes are **optimistic**: update now, roll back on error. New posts from others don’t jump into the list. Show a “New posts ↑” banner instead, so the user doesn’t lose their place.",
            "Finally: keyboard navigation between posts, `<article>` elements with headings, and timestamps formatted with `Intl.RelativeTimeFormat`.",
          ],
          keyIdea: "Never move content under the user’s finger.",
          focus: {
            nodes: ["composer", "store", "feed"],
            flow: [
              ["composer", "store"],
              ["store", "feed"],
            ],
          },
        },
      ],
      quiz: [
        {
          question: "Why normalize feed data?",
          options: [
            "To make API responses bigger",
            "So each entity is stored once and updates show up everywhere",
            "Because React requires it",
            "To improve SEO",
          ],
          answer: 1,
          why: "Storing each user or post once by ID avoids stale copies and makes updates simple.",
        },
        {
          question: "New posts arrive while the user is scrolling. Best UX?",
          options: [
            "Insert them at the top immediately",
            "Reload the page",
            "Show a “New posts” banner they can tap",
            "Ignore them until next visit",
          ],
          answer: 2,
          why: "A banner lets the user choose when to see them, without shifting the content they’re reading.",
        },
      ],
    },
    {
      slug: "design-chat-app",
      title: "Design a Chat App",
      summary: "Real-time messaging like WhatsApp Web or Slack: sockets, message states and offline sending.",
      minutes: 13,
      level: "Advanced",
      outcomes: [
        "Real-time architecture with WebSockets",
        "Message lifecycle: sending → sent → read",
        "Ordering, de-duplication and history",
        "Offline queue and reconnects",
      ],
      diagram: {
        nodes: [
          { id: "list", label: "Chat list", sub: "unread counts", icon: "list", x: 18, y: 18, tone: "sky" },
          { id: "thread", label: "Thread", sub: "messages", icon: "message", x: 18, y: 72, tone: "orange" },
          { id: "store", label: "Store", sub: "by conversation", icon: "box", x: 70, y: 45, tone: "violet" },
          { id: "socket", label: "Socket client", sub: "reconnect", icon: "zap", x: 112, y: 22, tone: "green" },
          { id: "outbox", label: "Outbox", sub: "IndexedDB", icon: "hardDrive", x: 112, y: 72, tone: "rose" },
          { id: "server", label: "Chat server", icon: "server", x: 148, y: 45, tone: "mint" },
        ],
        edges: [
          { from: "store", to: "list" },
          { from: "store", to: "thread" },
          { from: "socket", to: "store" },
          { from: "store", to: "outbox" },
          { from: "outbox", to: "socket", dashed: true },
          { from: "socket", to: "server" },
        ],
      },
      steps: [
        {
          title: "R · Requirements",
          kind: "practice",
          body: [
            "Core: one-to-one and group chats, send and receive messages in real time, see sent/read status, load old messages. Nice to have: typing indicators, images.",
            "Non-functional: messages must never be lost, the order must be right, and it must work on flaky networks.",
          ],
          focus: { nodes: ["list", "thread"] },
        },
        {
          title: "A · Architecture",
          kind: "practice",
          body: [
            "A **WebSocket** client receives new messages and pushes them into a **Store** keyed by conversation. The **Chat list** and **Thread** read from the store. Outgoing messages go through an **Outbox** saved in IndexedDB, so nothing is lost if the tab closes.",
          ],
          focus: {
            nodes: ["list", "thread", "store", "socket", "outbox", "server"],
            flow: [
              ["server", "socket"],
              ["socket", "store"],
              ["store", "thread"],
              ["store", "list"],
            ],
          },
        },
        {
          title: "D · The message model",
          kind: "practice",
          body: [
            "The client creates a temporary **clientId** for each message, so it can show it right away and match the server’s reply later. The server adds the real ID and a timestamp used for ordering.",
          ],
          code: {
            lang: "ts",
            source: `type Message = {
  clientId: string;         // made on the device
  id?: string;              // given by the server
  conversationId: string;
  text: string;
  sentAt?: number;          // server time, used for order
  status: "sending" | "sent" | "delivered" | "read" | "failed";
};`,
          },
          focus: { nodes: ["store"] },
        },
        {
          title: "I · Socket events",
          kind: "practice",
          body: [
            "Use **WebSocket events** for live traffic and plain **REST** for history. Fetching old messages with a cursor is just pagination, scrolling upwards.",
          ],
          code: {
            lang: "json",
            source: `// client → server
{ "type": "message.send", "clientId": "c-91", "conversationId": "g7", "text": "Hi!" }

// server → client
{ "type": "message.ack",  "clientId": "c-91", "id": "m-5531", "sentAt": 1763622000 }
{ "type": "message.new",  "message": { "id": "m-5532", "text": "Hey 👋" } }
{ "type": "typing",       "conversationId": "g7", "userId": "u2" }`,
          },
          focus: {
            nodes: ["socket", "server"],
            flow: [
              ["socket", "server"],
              ["server", "socket"],
            ],
          },
        },
        {
          title: "O · Never lose a message",
          kind: "practice",
          body: [
            "Show the message instantly as **sending**. Save it in the outbox. When the server **acks** it, mark it **sent** and remove it from the outbox. If offline, keep it queued and retry after reconnecting.",
            "Messages can arrive twice after a reconnect, so **de-duplicate** by ID. Sort by the server’s `sentAt`, not the device clock.",
          ],
          keyIdea: "Optimistic UI + a durable outbox + idempotent IDs = no lost or doubled messages.",
          focus: {
            nodes: ["store", "outbox", "socket"],
            flow: [
              ["store", "outbox"],
              ["outbox", "socket"],
              ["socket", "server"],
            ],
          },
        },
        {
          title: "O · Polish",
          kind: "practice",
          body: [
            'Virtualize long threads, starting from the bottom. Throttle typing events. Use `aria-live="polite"` so screen readers announce new messages, and show unread counts in the tab title.',
          ],
          list: [
            "Virtualized thread",
            "Throttled typing indicator",
            "aria-live announcements",
            "Reconnect with backoff + fetch missed messages",
          ],
          focus: { nodes: ["list", "thread", "store", "socket", "outbox", "server"] },
        },
      ],
      quiz: [
        {
          question: "Why does the client create its own clientId for each message?",
          options: [
            "To encrypt the message",
            "To show it instantly and match it with the server’s ack later",
            "To replace the server ID",
            "To sort messages by device time",
          ],
          answer: 1,
          why: "The clientId links the optimistic message to the server’s confirmation, and helps de-duplicate.",
        },
        {
          question: "Which timestamp should decide message order?",
          options: [
            "The sender’s device clock",
            "The receiver’s device clock",
            "The server’s timestamp",
            "Alphabetical order",
          ],
          answer: 2,
          why: "Device clocks can be wrong. The server provides one consistent order for everyone.",
        },
      ],
    },
  ],
};

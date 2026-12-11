import type { Module } from "../types";

export const rendering: Module = {
  slug: "rendering-and-architecture",
  title: "Rendering & Architecture",
  description:
    "Where your HTML gets built, how Next.js mixes server and client code, and how to organise components that scale.",
  tone: "violet",
  icon: "cpu",
  lessons: [
    {
      slug: "rendering-strategies",
      title: "CSR, SSR, SSG and ISR",
      summary: "Compare when pages are rendered, what users see while they wait, and how each approach stays fresh.",
      minutes: 40,
      level: "Beginner",
      outcomes: [
        "Trace the CSR and SSR request paths from data source to browser",
        "Explain the first-paint, TTFB and hydration trade-offs of SSR",
        "Choose SSG or ISR for shared content based on freshness and build scale",
        "Distinguish rendering strategy from hydration, streaming and component boundaries",
      ],
      diagram: {
        nodes: [
          { id: "build", label: "Build", sub: "pre-render", icon: "package", x: 18, y: 18, tone: "violet" },
          { id: "cdn", label: "CDN", sub: "static + cached HTML", icon: "cloud", x: 67, y: 18, tone: "sky" },
          { id: "server", label: "Server", sub: "request / refresh", icon: "server", x: 67, y: 72, tone: "green" },
          { id: "browser", label: "Browser", sub: "paints + hydrates", icon: "browser", x: 130, y: 45, tone: "orange" },
          { id: "api", label: "Data source", sub: "CMS / API", icon: "database", x: 18, y: 72, tone: "mint" },
        ],
        edges: [
          { from: "build", to: "cdn", label: "HTML" },
          { from: "cdn", to: "browser", label: "HTML / app" },
          { from: "server", to: "browser", label: "HTML" },
          { from: "api", to: "server", label: "data" },
          { from: "api", to: "browser", curve: 14, dashed: true, label: "JSON" },
          { from: "api", to: "build", dashed: true },
          { from: "server", to: "cdn", dashed: true, label: "refresh" },
        ],
      },
      steps: [
        {
          title: "Start with a support queue",
          kind: "problem",
          body: [
            "Imagine an agent opening an inbox. Its ticket list is private and can change every minute. A public help article has different needs: anyone can read it, and its content may stay useful all day.",
            "Before choosing a technique, trace the first visit: where is the page assembled, where does its data come from, and what can be reused on the next visit?",
          ],
          focus: {
            nodes: ["build", "cdn", "server", "browser", "api"],
            note: "Where is the first useful page assembled?",
          },
        },
        {
          title: "Pure CSR starts with an app shell",
          kind: "concept",
          body: [
            "With **Client-Side Rendering (CSR)**, the host sends a small HTML shell and JavaScript. The browser runs the app code and creates the page UI; the initial HTML does not contain the ticket list.",
            "This is the classic single-page-app setup. Once it is running, moving between app screens can update the page without fetching a new HTML document.",
          ],
          code: {
            lang: "html",
            source: `<!-- A small entry page for a React SPA -->
<div id="root"></div>
<script type="module" src="/src/main.tsx"></script>`,
            caption: "The browser app fills the root after its JavaScript loads",
          },
          focus: {
            nodes: ["cdn", "browser"],
            flow: [["cdn", "browser"]],
            note: "The shell and app code arrive first",
          },
        },
        {
          title: "Fetch the queue after the app starts",
          kind: "example",
          body: [
            "The mounted app requests the open tickets, then renders a clear loading, error, empty or success state. Cancelling the request on unmount prevents an old screen from updating after the user has left.",
            "This describes client-owned data fetching in a React SPA. In Next.js, `use client` alone does **not** make a page pure CSR: Client Components can still be prerendered into HTML and hydrated.",
          ],
          code: {
            lang: "tsx",
            source: `import { useEffect, useState } from "react";

type Ticket = { id: string; subject: string };

export function TicketQueue() {
  const [tickets, setTickets] = useState<Ticket[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadTickets() {
      try {
        const response = await fetch("/api/tickets?status=open", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(\`Request failed: \${response.status}\`);
        setTickets((await response.json()) as Ticket[]);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setFailed(true);
      }
    }

    void loadTickets();
    return () => controller.abort();
  }, []);

  if (failed) return <p role="alert">Could not load tickets. Try again.</p>;
  if (tickets === null) return <p role="status">Loading tickets...</p>;
  if (tickets.length === 0) return <p>No open tickets.</p>;

  return (
    <ul>
      {tickets.map((ticket) => <li key={ticket.id}>{ticket.subject}</li>)}
    </ul>
  );
}`,
            caption: "A compact client-fetch pattern; validate API data at the boundary in production",
          },
          focus: {
            nodes: ["browser", "api"],
            flow: [
              ["browser", "api"],
              ["api", "browser"],
            ],
            note: "Request first, ticket UI after the response",
          },
        },
        {
          title: "Understand the first-load cost",
          kind: "tradeoff",
          body: [
            "On a cold visit, the browser may need to download and execute JavaScript **before** it can request data and draw the queue. Network round trips, a large bundle and a slower phone all add delay.",
            "A loading message makes the wait understandable, but it is not the ticket content. Also configure the host to send direct links (such as `/inbox/urgent`) to the SPA entry file.",
          ],
          list: [
            "Keep the first JavaScript bundle small; split code by route.",
            "Avoid a chain of requests where each one must finish before the next can start.",
            "Measure the first meaningful content on a slow device and network, not only on a developer laptop.",
          ],
          focus: {
            nodes: ["cdn", "browser", "api"],
            flow: [
              ["cdn", "browser"],
              ["browser", "api"],
              ["api", "browser"],
            ],
            note: "Download, execute, fetch, then render",
          },
        },
        {
          title: "SSR puts request-specific HTML on the response path",
          kind: "concept",
          body: [
            "For a personalized inbox, the server can resolve the current agent, fetch the critical tickets and return HTML for that request. The browser can paint the ticket content before the client JavaScript has loaded.",
            "In Next.js 16, Cache Components can keep the shared shell static and place request-specific work behind `<Suspense>`. That part renders on the server and can stream into the response; the server and its data sources are still on its critical path.",
          ],
          code: {
            lang: "tsx",
            source: `import { Suspense } from "react";

export default function InboxPage() {
  return (
    <main>
      <h1>Support inbox</h1>
      <Suspense fallback={<p role="status">Loading your tickets...</p>}>
        <PersonalInbox />
      </Suspense>
    </main>
  );
}

async function PersonalInbox() {
  const session = await getSession();
  const tickets = await getOpenTicketsFor(session.agentId);
  return <TicketList tickets={tickets} />;
}`,
            caption: "Request-specific server work can render inside a boundary; the shell and fallback can be prerendered",
          },
          focus: {
            nodes: ["server", "api", "browser"],
            flow: [
              ["api", "server"],
              ["server", "browser"],
            ],
            note: "The server sends HTML before client JavaScript hydrates it",
          },
        },
        {
          title: "SSR moves work; it does not erase it",
          kind: "tradeoff",
          body: [
            "Putting useful content in the first HTML can improve first contentful and largest contentful paint, and helps crawlers and link previews read the page. It does not guarantee a search ranking or make every route faster.",
            "The trade is timing: data fetching and rendering can raise **TTFB**, while hydration still has to run before many controls respond. A page may look ready while its buttons are still waiting for JavaScript.",
          ],
          table: {
            headers: ["Signal", "Typical SSR effect", "What to watch"],
            rows: [
              ["TTFB", "Can rise", "Critical data and server render happen before the response"],
              ["FCP / LCP", "Can improve", "Useful HTML and image URLs arrive before app JavaScript"],
              ["Interactivity / INP", "Not fixed by SSR alone", "Hydration and a large bundle can delay input"],
              ["Origin load", "Increases without reuse", "Each uncached request can use server and API capacity"],
            ],
          },
          list: [
            "Start independent critical data requests together; await them together.",
            "Keep optional or slow sections out of the first blocking render, or stream them behind a fallback.",
            "Cache only content that is safe to share; never put one user's private HTML in a shared cache.",
            "Measure TTFB, LCP and interaction responsiveness on real devices.",
          ],
          focus: {
            nodes: ["server", "api", "browser"],
            flow: [
              ["api", "server"],
              ["server", "browser"],
            ],
            note: "Earlier content can still mean a later first byte",
          },
        },
        {
          title: "SSG renders shared pages before a visit",
          kind: "concept",
          body: [
            "**Static Site Generation (SSG)** renders reusable pages ahead of traffic, usually during a build. A public help article can then be served as a file from a nearby CDN instead of calling the render server for every reader.",
            "In Next.js, `generateStaticParams` selects dynamic URLs to pre-render; their shared data must also be available during prerendering or cached. Static describes when the HTML is produced, not whether the page can later hydrate a search box or other interactive controls.",
          ],
          code: {
            lang: "tsx",
            source: `// app/help/[slug]/page.tsx
export async function generateStaticParams() {
  const slugs = await listArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}`,
            caption: "Next.js uses these slugs to pre-render known URLs; cache shared data for Cache Components",
          },
          list: [
            "Good fit: public docs, help articles and stable marketing pages that are the same for many visitors.",
            "Build cost grows with the number of pages, so large catalogs often pre-render the popular pages and handle the long tail on demand.",
            "A build creates a snapshot; edits do not appear in that HTML until a new build or a revalidation policy updates it.",
          ],
          focus: {
            nodes: ["build", "cdn", "browser"],
            flow: [
              ["api", "build"],
              ["build", "cdn"],
              ["cdn", "browser"],
            ],
            note: "Render once, then let the edge serve many visits",
          },
        },
        {
          title: "ISR refreshes cached output as content changes",
          kind: "concept",
          body: [
            "**Incremental Static Regeneration (ISR)** keeps the speed of reusable HTML without requiring every edit to wait for a full site rebuild. After a cache entry becomes due for revalidation, a request can receive the previous version while the server refreshes that entry; later requests can use the updated result.",
            "In Next.js 16, `cacheLife` sets the freshness policy and `cacheTag` labels cached work. For an editor publish, a verified CMS handler can call `revalidateTag(tag, \"max\")` to mark matching content stale; the next request triggers the refresh. A quiet page is not refreshed just because time passes.",
          ],
          code: {
            lang: "tsx",
            source: `import { cacheLife, cacheTag } from "next/cache";

async function getArticle(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("article:" + slug);
  return cms.getArticle(slug);
}`,
            caption: "The hours profile revalidates on roughly an hourly cadence; tags allow targeted invalidation",
          },
          list: [
            "Choose a freshness window the content owner can accept; it is not an exact publish-time guarantee.",
            "Keep time-based revalidation as a safety net even when a CMS webhook triggers on-demand invalidation.",
            "Use `updateTag` in a Server Action when that action must immediately read its own write; use stale-while-revalidate when a brief stale response is acceptable.",
          ],
          focus: {
            nodes: ["cdn", "server", "api", "browser"],
            flow: [
              ["cdn", "browser"],
              ["api", "server"],
              ["server", "cdn"],
            ],
            note: "Serve the cached copy; refresh it for the next visit",
          },
        },
        {
          title: "Rendering, streaming and hydration are different choices",
          kind: "concept",
          body: [
            "CSR, SSR, SSG and ISR describe **where or when output is rendered and reused**. Hydration describes when browser JavaScript connects interactions to existing HTML; streaming describes sending ready parts before slower parts.",
            "These are not competing switches. A Next.js 16 route can have a pre-rendered shell, cached public details, a request-time personalized section and a small hydrated control. The next lessons unpack Server/Client Components and streaming separately.",
          ],
          list: [
            "Rendering: browser at runtime (CSR), server for a request (SSR), build time (SSG), or refreshed cache (ISR).",
            "Hydration: client JavaScript attaches state and event handlers to server-rendered markup.",
            "Streaming: the server sends the shell or ready sections while slower work continues.",
            "Component boundary: Server and Client Components decide where component logic runs, not by themselves whether the route is SSG or SSR.",
          ],
          focus: {
            nodes: ["build", "cdn", "server", "browser", "api"],
            note: "One route can combine several rendering paths",
          },
        },
        {
          title: "Choose by user journey and freshness budget",
          kind: "tradeoff",
          body: [
            "For each route or section, ask: is the first view important, is the output shared or personalized, how fresh must it be, and how much server or build work is affordable?",
            "In an interview, state the user need, name the rendering path, then call out its cost and how you would measure it. Real products often use more than one path.",
          ],
          table: {
            headers: ["Approach", "Choose when", "Cost / risk to name"],
            rows: [
              ["CSR", "A private, highly interactive tool can wait for its app shell", "Cold-load JavaScript and data delay content"],
              ["SSR", "The first view needs current or visitor-specific HTML", "Request latency, server capacity and hydration"],
              ["SSG", "Many visitors share stable public content", "Build time and content freshness until update"],
              ["ISR / cached", "Shared content changes occasionally", "A stale window, invalidation and cache coordination"],
            ],
          },
          keyIdea: "Render shared content early, render personal content for the right visitor, and be explicit about how stale cached data may be.",
          focus: {
            nodes: ["build", "cdn", "server", "browser", "api"],
            flow: [
              ["browser", "api"],
              ["api", "server"],
              ["api", "build"],
              ["server", "browser"],
              ["build", "cdn"],
              ["cdn", "browser"],
            ],
            note: "Pick a path for the content and the person who needs it",
          },
        },
      ],
      quiz: [
        {
          question: "In a pure CSR app, what usually has to happen before the ticket content appears?",
          options: [
            "The browser loads and runs the app, then fetches the ticket data",
            "The CDN rebuilds the page for every visitor",
            "The server sends HTML for every in-app click",
            "The browser waits for the next production build",
          ],
          answer: 0,
          why: "The browser must start the app and request the data before it can create the ticket list.",
        },
        {
          question: "What is the main trade-off when SSR renders a personalized inbox?",
          options: [
            "The server can return useful HTML before hydration, but request-time work can increase TTFB and origin cost",
            "It removes the need to ship JavaScript for interactive controls",
            "It makes every response safe to cache publicly",
            "It can only render pages during a production build",
          ],
          answer: 0,
          why: "SSR can put content in the first HTML, but the server must fetch and render request-specific data. Hydration still costs client work.",
        },
        {
          question: "Which page is the clearest SSG candidate?",
          options: [
            "An agent's private inbox",
            "A public help article shared by all visitors and updated occasionally",
            "A live account balance that changes on each request",
            "A real-time collaboration cursor",
          ],
          answer: 1,
          why: "The article is shared and relatively stable, so generating it before visits avoids repeating the same render for every reader.",
        },
        {
          question: "A cached page's time-based revalidation window has passed. What can happen on the next visit?",
          options: [
            "Every page on the site must be rebuilt before it can respond",
            "The visitor can receive the cached version while that entry is refreshed for later visits",
            "The CDN immediately knows about every content edit without invalidation",
            "The page becomes permanently uncacheable",
          ],
          answer: 1,
          why: "With stale-while-revalidate behavior, the request can be served from the current cache while a refresh runs; the precise policy depends on the framework and cache profile.",
        },
        {
          question: "Which statement correctly separates rendering strategy from hydration?",
          options: [
            "Hydration decides whether HTML is generated at build time",
            "SSG means the page can never include interactive controls",
            "Rendering decides where or when output is produced; hydration connects client behavior to existing HTML",
            "Streaming and ISR are two names for the same cache policy",
          ],
          answer: 2,
          why: "A static or server-rendered page can still hydrate interactive parts, and streaming is a way to deliver output progressively.",
        },
      ],
    },
    {
      slug: "server-components-and-streaming",
      title: "Server & Client Components",
      summary: "Choose where components run, keep data work on the server, and add browser behavior only where it is needed.",
      minutes: 15,
      level: "Intermediate",
      outcomes: [
        "Explain what a Server Component does and what reaches the browser",
        "Use the RSC payload and hydration to describe a first page load",
        "Keep the “use client” module boundary close to interactive UI",
        "Pass small, serializable props between server-rendered content and client controls",
      ],
      diagram: {
        nodes: [
          { id: "data", label: "Data source", sub: "DB / API", icon: "database", x: 18, y: 45, tone: "mint" },
          { id: "server", label: "Server", sub: "RSC render", icon: "server", x: 60, y: 20, tone: "green" },
          { id: "client", label: "Client", sub: "interactive UI", icon: "zap", x: 60, y: 72, tone: "orange" },
          { id: "payload", label: "RSC payload", sub: "tree + props", icon: "layers", x: 104, y: 45, tone: "violet" },
          { id: "browser", label: "Browser", sub: "HTML + hydrate", icon: "browser", x: 145, y: 45, tone: "sky" },
        ],
        edges: [
          { from: "data", to: "server", label: "query" },
          { from: "server", to: "client", label: "props" },
          { from: "server", to: "payload", label: "RSC" },
          { from: "client", to: "payload", label: "reference" },
          { from: "payload", to: "browser", label: "HTML + data" },
          { from: "client", to: "browser", label: "JavaScript" },
        ],
      },
      steps: [
        {
          title: "A product page has two kinds of work",
          kind: "problem",
          body: [
            "A product page needs to show its name and description, but its Add to cart button also needs state and click handling. These are different jobs, so they do not need to use the same kind of component.",
            "In the Next.js App Router, pages and layouts are Server Components by default. Choose a Client Component only for the parts that need browser behavior.",
          ],
          focus: {
            nodes: ["server", "client", "browser"],
            note: "Keep data display and interaction in the right place",
          },
        },
        {
          title: "Server Components do data work near its source",
          kind: "concept",
          body: [
            "A Server Component can be `async`, read from a database or private service, and render the result without sending that component's implementation to the browser. It often avoids an extra browser-to-API round trip.",
            'A Server Component is the default in the App Router; there is no `"use server"` directive needed to make one. That directive is for Server Functions. Its output may still be prerendered, cached or produced for a request, as the rendering lesson explained.',
          ],
          code: {
            lang: "tsx",
            source: `// app/products/page.tsx
export default async function ProductDetails() {
  const product = await db.product.findUniqueOrThrow({
    where: { id: "shoe-42" },
  });

  return (
    <article>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
    </article>
  );
}`,
            caption: "This database query and component execute on the server",
          },
          focus: {
            nodes: ["data", "server"],
            flow: [["data", "server"]],
            note: "Read private data without bundling the query for browsers",
          },
        },
        {
          title: "The browser receives output, not the Server Component code",
          kind: "concept",
          body: [
            "On the first load, Next.js renders Server Components into the **React Server Component (RSC) payload**. It uses that payload together with Client Component references to produce HTML, so the browser can show a preview before interactive JavaScript is ready.",
            "The payload describes the rendered server tree, where Client Components belong, and the props passed to them. It is not the same thing as the final HTML and it is not the original server component source code.",
            "On first load, the browser uses HTML to paint, then uses the RSC payload and JavaScript to hydrate Client Components. On later client navigations, Next.js can prefetch the payload and update the page without downloading a whole new HTML document.",
          ],
          list: [
            "HTML: lets the browser paint the initial page.",
            "RSC payload: lets React reconcile the server and client trees.",
            "Client JavaScript: hydrates Client Components so their controls respond.",
          ],
          focus: {
            nodes: ["server", "payload", "browser"],
            flow: [
              ["server", "payload"],
              ["payload", "browser"],
            ],
            note: "Server output becomes a payload and an HTML preview",
          },
        },
        {
          title: "A Client Component brings browser behavior",
          kind: "concept",
          body: [
            'Use a Client Component when a feature needs state, event handlers, effects, browser APIs or a client-only hook. The `"use client"` directive marks the entry file for a client module graph; its imports are included in the client bundle too.',
            "Next.js can still prerender Client Components into the first HTML and hydrate them later. The directive marks where browser capabilities are allowed, not a command to make the entire route pure CSR.",
          ],
          code: {
            lang: "tsx",
            source: `"use client";
import { useState } from "react";

export function AddToCartButton({ productId }: { productId: string }) {
  const [added, setAdded] = useState(false);

  return (
    <button data-product-id={productId} onClick={() => setAdded(true)}>
      {added ? "Added" : "Add to cart"}
    </button>
  );
}`,
            caption: "The product ID is a small, serializable prop; event state stays in the browser",
          },
          focus: {
            nodes: ["client", "browser"],
            flow: [["client", "browser"]],
            note: "Only the interactive module needs client JavaScript",
          },
        },
        {
          title: "Compose a server page with a small client control",
          kind: "concept",
          body: [
            "The page can fetch and render product details on the server, then pass only the product ID to the cart button. Props crossing from Server to Client Components must be serializable by React, so do not pass database connections, functions or secrets.",
            "Keep client props narrow. If a button needs an ID and a count, passing the full database record needlessly enlarges the data sent to the browser.",
          ],
          code: {
            lang: "tsx",
            source: `// app/products/[id]/page.tsx
import { AddToCartButton } from "./add-to-cart-button";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <article>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <AddToCartButton productId={product.id} />
    </article>
  );
}`,
            caption: "Server-render the content and pass only the control's required data",
          },
          focus: {
            nodes: ["data", "server", "client", "browser"],
            flow: [
              ["data", "server"],
              ["server", "client"],
              ["client", "browser"],
            ],
            note: "Fetch on the server; hydrate the small control",
          },
        },
        {
          title: "A Client wrapper can still contain server-rendered children",
          kind: "example",
          body: [
            "A Server Component can pass already-rendered UI into a Client Component as `children`. For example, a client-side dialog can show or hide a server-rendered order summary without importing the summary's server code into the client bundle.",
            "The direction matters: a Client Component should not import a Server Component directly. Let a Server Component create both and pass the server-rendered piece through a slot such as `children`.",
          ],
          code: {
            lang: "tsx",
            source: `// In a Server Component
export default async function OrderPage() {
  const order = await getOrder();

  return (
    <Disclosure>
      <OrderSummary order={order} />
    </Disclosure>
  );
}`,
            caption: "Disclosure is a Client Component; OrderSummary is rendered by the server",
          },
          focus: {
            nodes: ["server", "client", "payload", "browser"],
            flow: [
              ["server", "client"],
              ["server", "payload"],
              ["payload", "browser"],
            ],
          },
        },
        {
          title: "Keep the boundary small and choose by capability",
          kind: "tradeoff",
          body: [
            'Server Components are a strong default for data access, secrets and UI that does not need browser state. Client Components are for interaction; moving a whole page behind `"use client"` can pull its imports and dependencies into the client bundle.',
            "A useful interview answer is: keep the page and data-heavy sections on the server, place a client boundary around the smallest interactive feature, and pass only the data that feature needs.",
          ],
          table: {
            headers: ["Server Component", "Client Component"],
            rows: [
              ["Database/API access and private secrets", "State, event handlers and effects"],
              ["Code stays off the browser bundle", "Uses browser APIs and client hooks"],
              ["Can be async and render data", "Hydrates in the browser after prerendering"],
            ],
          },
          keyIdea: "Component type decides where code can run; rendering and caching decide when its output is produced.",
          focus: {
            nodes: ["server", "client", "payload", "browser"],
            flow: [
              ["server", "payload"],
              ["client", "browser"],
              ["payload", "browser"],
            ],
            note: "Send server output and only the client code that earns its cost",
          },
        },
      ],
      quiz: [
        {
          question: "Which part of a product page needs to be a Client Component?",
          options: ["The product description", "A button with local click state", "The page title", "A static price label"],
          answer: 1,
          why: "State and event handlers need the browser, so the interactive button belongs behind a Client Component boundary.",
        },
        {
          question: "What does the RSC payload help React do on the first load?",
          options: [
            "Replace all HTML with a client-side API response",
            "Reconcile the server and client component trees, including client references and props",
            "Bundle the Server Component source for the browser",
            "Turn every Client Component into a Server Component",
          ],
          answer: 1,
          why: "The payload carries rendered server output plus the references and props needed to connect Client Components.",
        },
        {
          question: 'What does `"use client"` mark in Next.js?',
          options: [
            "A request-time rendering mode for the whole route",
            "A boundary in the module graph whose imports become part of the client bundle",
            "A way to fetch data from a database in the browser",
            "A signal to disable server prerendering",
          ],
          answer: 1,
          why: "The directive marks a client module boundary. It does not by itself disable the initial HTML prerender.",
        },
      ],
    },
    {
      slug: "streaming-with-suspense",
      title: "Streaming with Suspense",
      summary: "Show a useful page frame first, then reveal independent server-rendered sections as they are ready.",
      minutes: 18,
      level: "Intermediate",
      outcomes: [
        "Explain how the initial HTML response can arrive progressively",
        "Place Suspense boundaries so independent sections can reveal separately",
        "Choose useful route-level and local loading fallbacks",
        "Distinguish suspended work, client Effect fetching, and errors",
        "Check whether streaming improves the experience in production",
      ],
      diagram: {
        nodes: [
          { id: "server", label: "Server", sub: "render + stream", icon: "server", x: 60, y: 45, tone: "violet" },
          { id: "fast", label: "Revenue query", sub: "quick", icon: "chart", x: 18, y: 18, tone: "mint" },
          { id: "slow", label: "Orders query", sub: "slower", icon: "timer", x: 18, y: 72, tone: "orange" },
          { id: "revenue", label: "Revenue card", sub: "boundary A", icon: "box", x: 103, y: 18, tone: "green" },
          { id: "orders", label: "Orders list", sub: "boundary B", icon: "box", x: 103, y: 72, tone: "sky" },
          { id: "browser", label: "Browser", sub: "shell + sections", icon: "browser", x: 145, y: 45, tone: "paper" },
        ],
        edges: [
          { from: "server", to: "browser", label: "shell" },
          { from: "fast", to: "server", label: "data" },
          { from: "slow", to: "server", label: "data" },
          { from: "server", to: "revenue", label: "ready" },
          { from: "server", to: "orders", label: "ready" },
          { from: "revenue", to: "browser", label: "chunk" },
          { from: "orders", to: "browser", label: "chunk" },
        ],
      },
      steps: [
        {
          title: "A dashboard has fast and slow sections",
          kind: "problem",
          body: [
            "Imagine an operations dashboard with a heading, revenue totals and recent orders. The heading is ready immediately, revenue is quick, and the orders service takes longer.",
            "If the whole page waits for the slowest section, useful content stays hidden. We want the page frame to appear while each section waits only for its own data.",
          ],
          focus: {
            nodes: ["server", "fast", "slow", "browser"],
            note: "One page can contain work with different wait times",
          },
        },
        {
          title: "Send the page frame while sections wait",
          kind: "concept",
          body: [
            "On an initial page load, the server can send the ready page frame and Suspense fallbacks as HTML while slower work continues. As each boundary becomes ready, its HTML can arrive and replace its fallback without holding back the other sections.",
            "The browser can display this server-rendered HTML before client JavaScript hydrates. Streaming changes when content arrives; it does not make a slow query faster.",
          ],
          focus: {
            nodes: ["server", "browser"],
            flow: [["server", "browser"]],
            note: "The shell and fallbacks arrive before all section HTML",
          },
        },
        {
          title: "A Suspense boundary controls one waiting region",
          kind: "concept",
          body: [
            "A `<Suspense>` boundary is not a fetch API. It gives React a place to show a fallback when content inside suspends during rendering, such as an async Server Component waiting for data.",
            "When that content is ready, it can replace the fallback inside its own boundary while the rest of the page stays visible. Put the boundary around the part that may wait, not around useful content that should appear immediately.",
          ],
          focus: {
            nodes: ["server", "revenue", "orders", "browser"],
            note: "Only the pending region is replaced by its fallback",
          },
        },
        {
          title: "Give independent sections sibling boundaries",
          kind: "example",
          body: [
            "Keep the heading outside the waits, then give revenue and recent orders their own boundaries. If revenue finishes first, its card can appear while the orders fallback remains in place.",
            "Sibling boundaries can resolve independently, but they do not promise a fixed order or exact timing. Each service and request determines when its section is ready.",
          ],
          code: {
            lang: "tsx",
            source: `import { Suspense } from "react";
import { Revenue } from "./revenue";
import { RecentOrders } from "./recent-orders";

export default function DashboardPage() {
  return (
    <main>
      <h1>Operations</h1>
      <div className="dashboard-grid">
        <Suspense fallback={<RevenueSkeleton />}>
          <Revenue />
        </Suspense>
        <Suspense fallback={<OrdersSkeleton />}>
          <RecentOrders />
        </Suspense>
      </div>
    </main>
  );
}`,
            caption: "Each async Server Component has its own boundary and can reveal independently",
          },
          focus: {
            nodes: ["server", "fast", "slow", "revenue", "orders", "browser"],
            flow: [
              ["fast", "server"],
              ["server", "revenue"],
              ["revenue", "browser"],
            ],
            note: "The fast revenue section can arrive while orders is still waiting",
          },
        },
        {
          title: "Keep slow data work inside its section",
          kind: "concept",
          body: [
            "Let the orders component do its own async work beneath the Orders boundary. While it waits, the parent page has already returned its heading and both boundaries, so the browser can see the shell and the revenue section.",
            "If the parent page awaits every query before returning JSX, it has not reached the boundaries yet and has nothing useful to stream. Keep real dependencies in order, but do not make unrelated sections wait for each other.",
          ],
          code: {
            lang: "tsx",
            source: `export async function RecentOrders() {
  const orders = await getRecentOrders();

  return (
    <ul>
      {orders.map((order) => (
        <li key={order.id}>
          {order.number}: {order.status}
        </li>
      ))}
    </ul>
  );
}`,
            caption: "The data helper runs in the async Server Component inside the Orders boundary",
          },
          focus: {
            nodes: ["server", "fast", "slow", "revenue", "orders", "browser"],
            flow: [
              ["slow", "server"],
              ["server", "orders"],
              ["orders", "browser"],
            ],
            note: "Orders streams when its own slower query is ready",
          },
        },
        {
          title: "Choose a fallback at the right size",
          kind: "concept",
          body: [
            "In Next.js, `loading.tsx` provides a fallback for a route segment while its page content loads. Use a local `<Suspense>` boundary when just one card, table or personalized section should wait.",
            "Make the fallback understandable and close to the final content's size. A useful message or skeleton helps people keep their place and reduces layout shifts when the section appears.",
          ],
          code: {
            lang: "tsx",
            source: `// app/dashboard/loading.tsx
export default function LoadingDashboard() {
  return (
    <section aria-busy="true">
      <p role="status">Loading dashboard...</p>
      <div aria-hidden="true" className="dashboard-skeleton" />
    </section>
  );
}`,
            caption: "Next.js uses loading.tsx as the route segment's Suspense fallback",
          },
          focus: {
            nodes: ["server", "revenue", "orders", "browser"],
            flow: [["server", "browser"]],
            note: "A useful fallback keeps the rest of the page understandable",
          },
        },
        {
          title: "Suspense handles waiting, not failure",
          kind: "concept",
          body: [
            "`<Suspense>` shows a fallback for supported work that suspends during rendering. It does not catch a rejected request as an error state, and a fetch started inside `useEffect` does not activate it.",
            "Use an Error Boundary for failures; in Next.js, an `error.tsx` file handles errors for a route segment. A Client Component fetching in an Effect needs to manage its own loading, success and error states.",
          ],
          code: {
            lang: "tsx",
            source: `"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section role="alert">
      <p>We could not load this section.</p>
      <button onClick={reset}>Try again</button>
    </section>
  );
}`,
            caption: "An error boundary handles failure; Suspense handles the waiting state",
          },
          focus: {
            nodes: ["revenue", "orders", "browser"],
            note: "Show recovery UI for failures, not a loading fallback",
          },
        },
        {
          title: "Measure what reaches the user",
          kind: "tradeoff",
          body: [
            "Streaming helps when the first frame is useful and sections can arrive independently. It cannot speed up the data source, and a proxy, CDN, compression layer or browser may buffer the response before users see the chunks.",
            "Check the real deployment in browser developer tools. Measure when important content becomes visible, Largest Contentful Paint (LCP) and Cumulative Layout Shift (CLS)—not only Time to First Byte (TTFB). The initial page response streams HTML; a client-side navigation typically streams the component payload instead.",
          ],
          table: {
            headers: ["Question", "What to check"],
            rows: [
              ["Does the shell help?", "Keep useful headings, navigation or actions visible"],
              ["Can sections finish separately?", "Give each independent section its own boundary"],
              ["Is the wait clear?", "Match the fallback to the final content and reserve space"],
              ["Does streaming reach users?", "Inspect the response through the actual deployment path"],
              ["Did the experience improve?", "Measure useful-content timing, LCP and layout shifts"],
            ],
          },
          keyIdea: "Stream useful, independent sections—and verify that users actually receive them progressively.",
          focus: {
            nodes: ["server", "fast", "slow", "revenue", "orders", "browser"],
            note: "A faster first byte matters only if useful content follows",
          },
        },
      ],
      quiz: [
        {
          question: "Revenue finishes before recent orders. What can separate sibling boundaries show?",
          options: [
            "Revenue content while the orders fallback stays visible",
            "Neither section until both queries finish",
            "The entire route switches to client-side rendering",
            "Revenue content inside the orders fallback",
          ],
          answer: 0,
          why: "Each boundary has its own fallback, so a ready section can appear while a slower sibling keeps waiting.",
        },
        {
          question: "Which pattern can prevent the page shell and fallbacks from rendering early?",
          options: [
            "Keep each query in its own async section",
            "Await both queries in the parent page before returning JSX",
            "Use a separate fallback for each section",
            "Keep the heading outside the Suspense boundaries",
          ],
          answer: 1,
          why: "If the parent waits for every query before returning JSX, React cannot render the shell and its boundaries yet.",
        },
        {
          question: "Will Suspense automatically show its fallback for a fetch started inside useEffect?",
          options: [
            "Yes, every network request activates Suspense",
            "No; Effect-based fetching needs its own loading and error state",
            "Yes, but only after hydration",
            "No; useEffect only runs in Server Components",
          ],
          answer: 1,
          why: "Suspense does not observe requests started in Effects. Use a Suspense-enabled data source or manage those states explicitly.",
        },
        {
          question: "What is the main purpose of a Suspense fallback?",
          options: [
            "To cache the section at build time",
            "To render a useful placeholder while the boundary's content is pending",
            "To handle every runtime error",
            "To prevent Client Components from hydrating",
          ],
          answer: 1,
          why: "A fallback is the visible waiting state for pending content; errors need an Error Boundary.",
        },
      ],
    },
    {
      slug: "component-architecture",
      title: "Component Architecture & Design Systems",
      summary: "Turn shared design decisions into accessible components, product features, and maintainable team workflows.",
      minutes: 22,
      level: "Intermediate",
      outcomes: [
        "Explain what a design system includes beyond its components",
        "Trace tokens through primitives, patterns, features, and pages",
        "Choose component boundaries and compose flexible APIs",
        "Place state and reusable behavior at the right level",
        "Use accessibility, stories, and tests to keep shared components dependable",
        "Organize shared and feature-specific code without premature abstraction",
      ],
      diagram: {
        nodes: [
          { id: "tokens", label: "Tokens", sub: "named decisions", icon: "palette", x: 18, y: 45, tone: "rose" },
          { id: "primitives", label: "Primitives", sub: "Button, Input", icon: "box", x: 54, y: 45, tone: "violet" },
          { id: "patterns", label: "Patterns", sub: "Card, Dialog", icon: "layers", x: 92, y: 18, tone: "green" },
          { id: "features", label: "Features", sub: "Cart, Feed", icon: "puzzle", x: 92, y: 68, tone: "orange" },
          { id: "pages", label: "Pages", sub: "routes", icon: "file", x: 140, y: 40, tone: "sky" },
          { id: "stories", label: "Stories", sub: "states + checks", icon: "check", x: 140, y: 80, tone: "mint" },
        ],
        edges: [
          { from: "tokens", to: "primitives", label: "style" },
          { from: "primitives", to: "patterns", label: "compose" },
          { from: "primitives", to: "features", label: "reuse" },
          { from: "patterns", to: "features", label: "combine" },
          { from: "patterns", to: "pages", label: "layout" },
          { from: "features", to: "pages", label: "compose" },
          { from: "primitives", to: "stories", label: "states" },
          { from: "patterns", to: "stories", label: "states" },
        ],
      },
      steps: [
        {
          title: "One product, many inconsistent parts",
          kind: "problem",
          body: [
            "Imagine product, checkout and account teams each building their own buttons, cards and spacing. The app starts to feel inconsistent, and the same accessibility or bug fix has to be repeated.",
            "A design system helps teams make consistent changes safely. It is not just a folder of shared components: it also needs clear design decisions, usage guidance and a way to check important states.",
          ],
          focus: {
            nodes: ["features", "pages"],
            note: "Different teams still need one coherent product",
          },
        },
        {
          title: "A design system is more than reusable code",
          kind: "concept",
          body: [
            "A useful system combines named design choices, reusable components, patterns for common tasks, and guidance that shows teams how to use them. Tokens give designers and developers a shared vocabulary for values such as color, spacing and type.",
            "Document real component states and usage too. A `Button` without focus, disabled and loading guidance is only part of the system, not the whole system.",
          ],
          list: [
            "Tokens: named design values, such as `color.action.primary` and `space.control.gap`.",
            "Components and patterns: tested building blocks such as `Button`, `Input` and a composed `SearchForm`.",
            "Guidance and examples: when to use a component, which states it supports, and how to combine it.",
            "Ownership and checks: how changes are reviewed and how regressions are caught.",
          ],
          focus: {
            nodes: ["tokens", "primitives", "patterns", "stories"],
            note: "Reusable code needs shared rules and examples",
          },
        },
        {
          title: "Trace a decision from token to page",
          kind: "concept",
          body: [
            "Tokens hold design decisions; primitives like buttons and inputs use them. Patterns combine primitives for common jobs, features add product-specific behavior, and pages assemble the features people use.",
            "Treat this as a helpful map, not a law that every project needs five folders. Keep dependencies understandable, and add a layer only when it gives teams a useful boundary.",
          ],
          table: {
            headers: ["Layer", "Example", "Owns"],
            rows: [
              ["Token", "`color.action.primary`", "A named visual decision"],
              ["Primitive", "`Button`", "A reusable, accessible control"],
              ["Pattern", "`SearchForm`", "A common arrangement of controls"],
              ["Feature", "`ProductSearch`", "Product behavior and domain rules"],
              ["Page", "`/products`", "Composition for a route or screen"],
            ],
          },
          focus: {
            nodes: ["tokens", "primitives", "patterns", "features", "pages"],
            flow: [
              ["tokens", "primitives"],
              ["primitives", "patterns"],
              ["patterns", "features"],
              ["features", "pages"],
            ],
            note: "Design choices become controls, patterns, features, then screens",
          },
        },
        {
          title: "Choose boundaries by responsibility",
          kind: "concept",
          body: [
            "Start with the screen and its user states, then group UI that has a clear job or needs to change independently. A product row, filter bar and results list are useful boundaries because each has a different responsibility.",
            "Do not turn every `div` into a component. Extracting a component should improve reuse, clarity, testing or ownership—not just increase the component count.",
          ],
          list: [
            "A good boundary has a name that describes its job.",
            "Keep one-off product rules close to the feature that owns them.",
            "Promote a piece to shared UI when its API and repeated use are genuinely understood.",
          ],
          focus: {
            nodes: ["patterns", "features", "pages"],
            note: "Split where responsibility or change naturally separates",
          },
        },
        {
          title: "Compose small pieces instead of adding switches",
          kind: "example",
          body: [
            "A generic `Card` should not collect product-specific props such as `showPrice`, `addToCart` and `footerText`. Let the product feature arrange the shared surface and the content it needs.",
            "Use props for data or behavior, and `children` or named slots for flexible content. Add a configuration prop when the option is common and has a clear meaning.",
          ],
          code: {
            lang: "tsx",
            source: `import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

type Product = { name: string; description: string };

function Card({ children }: { children: ReactNode }) {
  return <article className="card">{children}</article>;
}

function ProductCard({
  product,
  onAdd,
}: {
  product: Product;
  onAdd: () => void;
}) {
  return (
    <Card>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <Button onClick={onAdd}>Add to cart</Button>
    </Card>
  );
}`,
            caption: "The shared Card owns its surface; ProductCard owns product-specific content",
          },
          keyIdea: "Small parts that fit together are easier to extend than one component with a switch for every caller.",
          focus: {
            nodes: ["primitives", "patterns", "features"],
            flow: [
              ["primitives", "patterns"],
              ["patterns", "features"],
            ],
            note: "Shared surfaces are composed into feature-specific UI",
          },
        },
        {
          title: "Put state where it is needed; derive the rest",
          kind: "concept",
          body: [
            "Props are inputs; state is information that changes through interaction. Keep state in the closest common component that needs to read or update it.",
            "Calculate values such as a cart total from the items instead of storing a second copy that can get out of sync. Use a pure function for a calculation; extract a custom Hook when you need to reuse stateful React behavior, not just to move code elsewhere.",
          ],
          code: {
            lang: "tsx",
            source: `type CartItem = { price: number; quantity: number };

function getCartTotal(items: CartItem[]) {
  return items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
}

function CartSummary({ items }: { items: CartItem[] }) {
  const total = getCartTotal(items);
  return <p>{items.length} items · Total: {total}</p>;
}`,
            caption: "The total is derived from the cart items rather than stored separately",
          },
          focus: {
            nodes: ["features", "pages"],
            note: "Keep source state clear and compute values from it",
          },
        },
        {
          title: "Give components accessible, predictable APIs",
          kind: "concept",
          body: [
            "A shared control needs a small, explicit contract: meaningful variants, clear disabled behavior and a label users can understand. Prefer native elements—an HTML `<button>` already supports keyboard activation and button semantics.",
            "Use a link for navigation, a button for an action, and give icon-only controls an accessible name. Central tokens should also preserve readable contrast and a visible focus style across themes.",
          ],
          code: {
            lang: "tsx",
            source: `import type { MouseEventHandler, ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary";
  type?: "button" | "submit";
  disabled?: boolean;
  "aria-label"?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

function Button({
  children,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  const className =
    variant === "primary" ? "button button--primary" : "button button--secondary";

  return (
    <button
      type={type}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}`,
            caption: "Use a native button and a small set of intentional variants",
          },
          focus: {
            nodes: ["tokens", "primitives", "stories"],
            note: "Good shared APIs include keyboard and focus behavior",
          },
        },
        {
          title: "Document and test meaningful states",
          kind: "concept",
          body: [
            "A component is not ready just because its default state looks right. Show how it behaves when disabled, loading, empty, focused, or given long text—and test the interactions that matter.",
            "Tools such as Storybook let a team view these states as living examples; stories can also be used as component test cases. Keep examples close to the component so changes reveal visual or behavior regressions early.",
          ],
          list: [
            "Button stories: primary, secondary, disabled, loading and icon-only with an accessible name.",
            "Search stories: empty query, results, no matches and keyboard focus.",
            "Test the user behavior and important edge states, not every implementation detail.",
          ],
          focus: {
            nodes: ["primitives", "patterns", "stories"],
            flow: [
              ["primitives", "stories"],
              ["patterns", "stories"],
            ],
            note: "Examples make component states visible and testable",
          },
        },
        {
          title: "Organize around product work and evolve carefully",
          kind: "summary",
          body: [
            "Keep shared primitives in a shared UI area and group product-specific components, hooks, calculations and tests by feature. A route can then compose features without becoming the home for every implementation detail.",
            "Do not move every repeated line into a global system immediately. Promote a pattern when teams share a stable need; document its owner and change process as adoption grows.",
          ],
          code: {
            lang: "bash",
            source: `src/
  components/
    ui/                 # shared Button, Input, Card
  features/
    cart/
      components/
      hooks/
      lib/
      tests/
    product-search/
      components/
      tests/
  app/                  # routes compose features`,
            caption: "Keep shared building blocks separate from product-owned behavior",
          },
          table: {
            headers: ["Question", "Design check"],
            rows: [
              ["Is the component used by more than one feature?", "Share it when the API has a clear purpose"],
              ["Does it contain product-specific rules?", "Keep it with the feature that owns those rules"],
              ["Can teams safely change it?", "Document states, ownership and compatibility expectations"],
            ],
          },
          keyIdea: "A design system makes consistent change easier; avoid abstractions that hide the real product needs.",
          focus: {
            nodes: ["primitives", "patterns", "features", "pages", "stories"],
            flow: [["features", "pages"]],
            note: "Shared foundations support features without owning their business rules",
          },
        },
      ],
      quiz: [
        {
          question: "What belongs in a design token?",
          options: [
            "A named design decision such as a color or spacing value",
            "A product-specific checkout rule",
            "The state of an open dialog",
            "A complete page layout",
          ],
          answer: 0,
          why: "Tokens give shared visual decisions names so tools and teams can use them consistently.",
        },
        {
          question: "Why prefer composition over many props?",
          options: [
            "Every component should accept arbitrary children",
            "Small parts can be arranged without adding a switch for every caller",
            "It removes the need to define component APIs",
            "React requires all components to use children",
          ],
          answer: 1,
          why: "Composition keeps a shared component focused while the caller controls the content and layout.",
        },
        {
          question: "Where should state used by two sibling components usually live?",
          options: [
            "In both components as separate copies",
            "In the closest common owner that needs to read or update it",
            "Always in a global store",
            "In a design token",
          ],
          answer: 1,
          why: "A common owner can pass the same source of truth to both siblings; derived values can be calculated from that state.",
        },
        {
          question: "What is a useful role for a component story?",
          options: [
            "Replace all unit and integration tests",
            "Show and check a meaningful component state, such as disabled or loading",
            "Store the production API key for a component",
            "Define the folder structure for every feature",
          ],
          answer: 1,
          why: "Stories document how a component looks and behaves in important states, and can be used as component test cases.",
        },
      ],
    },
  ],
};

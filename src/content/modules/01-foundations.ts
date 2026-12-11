import type { Module } from "../types";

export const foundations: Module = {
  slug: "foundations",
  title: "Foundations",
  description: "What frontend system design means, how a page reaches you, and how the browser turns code into pixels.",
  tone: "green",
  icon: "layers",
  lessons: [
    {
      slug: "what-is-frontend-system-design",
      title: "What Is Frontend System Design?",
      summary:
        "Turn a vague product prompt into a clear frontend design: agree on scope, map the parts, define data and interfaces, then defend the most important trade-offs.",
      minutes: 12,
      level: "Beginner",
      outcomes: [
        "Explain what a frontend system design interview is assessing",
        "Use RADIO to turn an open prompt into concrete design deliverables",
        "Connect requirements to architecture, data, and API choices",
        "Budget interview time and choose useful deep dives",
        "State assumptions and trade-offs clearly",
      ],
      diagram: {
        nodes: [
          { id: "prompt", label: "Prompt", sub: "product search", icon: "message", x: 14, y: 45, tone: "orange" },
          { id: "scope", label: "Scope", sub: "users + constraints", icon: "check", x: 43, y: 45, tone: "green" },
          { id: "architecture", label: "Architecture", sub: "parts + flow", icon: "layers", x: 72, y: 18, tone: "violet" },
          { id: "data", label: "Data", sub: "shape + ownership", icon: "database", x: 72, y: 72, tone: "sky" },
          { id: "interface", label: "Interface", sub: "props + API", icon: "code", x: 108, y: 45, tone: "mint" },
          { id: "deep-dives", label: "Deep dives", sub: "risks + trade-offs", icon: "gauge", x: 146, y: 45, tone: "rose" },
        ],
        edges: [
          { from: "prompt", to: "scope" },
          { from: "scope", to: "architecture" },
          { from: "architecture", to: "data" },
          { from: "data", to: "interface" },
          { from: "interface", to: "deep-dives" },
          { from: "deep-dives", to: "scope", curve: 8, dashed: true },
        ],
      },
      steps: [
        {
          title: "A prompt is not a specification",
          kind: "problem",
          body: [
            "An interviewer might say, “Design product search for an online shop.” That leaves important questions open: how many products, what should a shopper be able to do, and what does “fast” mean?",
            "Jumping straight to React components can produce a polished widget that solves the wrong problem. The interview is about making the right decisions in a sensible order, then explaining why they fit.",
          ],
          keyIdea: "Treat the prompt as the start of a conversation, not as a complete product brief.",
          focus: { nodes: ["prompt"], note: "Start with the problem, not the component tree" },
        },
        {
          title: "R — Agree on the problem before solving it",
          kind: "practice",
          body: [
            "Ask a few questions that could change the design. For product search: are suggestions shown while typing, can shoppers use only a keyboard, and is the catalogue small or very large? Separate the must-haves from features that can wait.",
            "Clarify quality goals too: mobile support, response time, accessibility, and what should happen on a slow connection. If the interviewer leaves a gap, state a reasonable assumption and invite correction instead of spending several minutes trying to get permission.",
          ],
          list: [
            "Functional: type a query, see suggestions, choose a result.",
            "Quality: usable with a keyboard and responsive on mobile.",
            "Assumption: suggestions update as the query changes; the interviewer can adjust this.",
            "Out of scope: designing the shop’s inventory admin system.",
          ],
          keyIdea: "Ask about constraints that change the design; defer questions whose answers would not change it.",
          focus: {
            nodes: ["prompt", "scope"],
            flow: [["prompt", "scope"]],
            note: "R turns an open prompt into an agreed scope",
          },
        },
        {
          title: "A — Sketch responsibilities and data flow",
          kind: "concept",
          body: [
            "Draw only the important boxes: a search input and results view, a small controller for query and selection state, a data layer for requests and caching, and the search API. Give each box one clear job and draw arrows for the information moving between them.",
            "Keep the server as an API boundary unless the interviewer asks for backend detail. The goal is to show how the browser experience works, not to fill the board with infrastructure you do not need.",
          ],
          list: [
            "Results view: displays suggestions and reports a selection.",
            "Controller: tracks the query, highlighted item, and loading/error state.",
            "Data layer: sends the query, handles stale requests, and may reuse cached results.",
          ],
          focus: {
            nodes: ["scope", "architecture"],
            flow: [["scope", "architecture"]],
            note: "A turns scope into a simple system sketch",
          },
        },
        {
          title: "D — Name the data and where it lives",
          kind: "practice",
          body: [
            "List only the fields and state that affect a design choice. The API owns the product catalogue; the browser needs the current query, the suggestions, which suggestion is highlighted, and whether a request is loading or failed.",
            "This makes later choices concrete. For example, keyboard navigation needs an active index, and showing a useful retry state needs an error status. Do not model every field a real production product might eventually have.",
          ],
          code: {
            lang: "ts",
            source: `type Suggestion = {
  id: string;
  label: string;
  detail?: string;
};

type SearchState = {
  query: string;
  suggestions: Suggestion[];
  activeIndex: number;
  status: "idle" | "loading" | "error";
};`,
            caption: "A deliberately small client-side model for the agreed scope",
          },
          focus: {
            nodes: ["architecture", "data"],
            flow: [["architecture", "data"]],
            note: "D identifies the data each part needs",
          },
        },
        {
          title: "I — Define the contracts between parts",
          kind: "practice",
          body: [
            "An interface is an agreement about inputs and outputs. In frontend design that includes both the network API and the component props/events—not just a URL.",
            "Keep the example small enough to discuss. Name the query and result limit on the request, the fields the response returns, and the callbacks the UI needs. Mention loading, empty, and error outcomes so the contract covers more than the happy path.",
          ],
          table: {
            headers: ["Boundary", "Example contract", "Why it matters"],
            rows: [
              ["Search API", "GET /search?q=tea&limit=8 → suggestions[]", "Makes request and response shape explicit."],
              ["Search box", "value, onValueChange, onSelect", "Separates reusable UI from product-specific behavior."],
              ["Request state", "idle | loading | error + results", "Lets the UI explain what is happening."],
            ],
          },
          focus: {
            nodes: ["data", "interface"],
            flow: [["data", "interface"]],
            note: "I makes the boundaries explicit",
          },
        },
        {
          title: "O — Deep-dive on the risks that matter",
          kind: "practice",
          body: [
            "Do not spend the same amount of time on every possible improvement. Pick two or three risks that matter most for the agreed requirements, then explain the problem, your choice, and what that choice costs.",
            "For search, an older network response could arrive after a newer query; cancel or ignore stale responses. Keyboard users need predictable arrow, Enter, and Escape behavior. A short debounce can reduce requests, but too much delay makes search feel sluggish.",
          ],
          table: {
            headers: ["Risk", "Design choice", "Trade-off to say aloud"],
            rows: [
              ["Out-of-order responses", "Cancel or ignore responses for old queries.", "More request lifecycle logic; results stay relevant."],
              ["Too many requests", "Debounce briefly and cache recent queries if useful.", "Fewer calls, but suggestions wait a little longer."],
              ["Keyboard access", "Use the combobox pattern and keep focus predictable.", "Needs careful interaction and screen-reader testing."],
            ],
          },
          keyIdea: "Depth beats a long feature list: explain why a choice fits this scope and what it gives up.",
          focus: {
            nodes: ["interface", "deep-dives"],
            flow: [["interface", "deep-dives"]],
            note: "O is where you show judgement, not just vocabulary",
          },
        },
        {
          title: "Keep RADIO connected—and protect the clock",
          kind: "summary",
          body: [
            "RADIO is a checklist for your thinking, not five speeches you must deliver in order. New information can send you back to scope or architecture; if the interviewer asks about a risk early, follow that thread and return to anything important you skipped.",
            "For a 45-minute slot, introductions and closing questions may leave roughly 35–38 minutes for design. Use the split below as a starting point, not a timer you must obey. If one phase runs long, say what you are shortening so you still reach a meaningful deep dive.",
            "Close with a short recommendation: restate the scope, the main design, and the two risks you chose to handle. That gives the interviewer a clear summary of your reasoning.",
          ],
          table: {
            headers: ["Phase", "Example time in 37 design minutes", "Visible deliverable"],
            rows: [
              ["R · Requirements", "4 min", "A short scope, quality goals, and assumptions."],
              ["A · Architecture", "7 min", "A small box-and-arrow sketch."],
              ["D · Data model", "4 min", "Key entities and client/server ownership."],
              ["I · Interface", "7 min", "One request/response and the important component callbacks."],
              ["O · Optimizations", "15 min", "Two deep dives with trade-offs and a concise conclusion."],
            ],
          },
          list: [
            "Start with the user and the constraints, not a framework or library name.",
            "Move from scope to parts, data, contracts, then the highest-impact risks.",
            "Make assumptions visible and invite correction.",
            "If interrupted, adapt; use RADIO to notice what still needs coverage.",
          ],
          keyIdea:
            "A strong answer is a connected chain: the requirement creates a constraint, the constraint shapes the design, and the deep dive explains the trade-off.",
          focus: {
            nodes: ["prompt", "scope", "architecture", "data", "interface", "deep-dives"],
            flow: [
              ["prompt", "scope"],
              ["scope", "architecture"],
              ["architecture", "data"],
              ["data", "interface"],
              ["interface", "deep-dives"],
              ["deep-dives", "scope"],
            ],
            note: "Follow the chain, then revisit earlier choices when evidence changes",
          },
        },
      ],
      quiz: [
        {
          question: "The interviewer says, “Design product search.” What is the best first move?",
          options: [
            "Choose React state and start coding the input",
            "Ask which constraints could change the design, then agree on scope",
            "Draw every service the company might use",
            "List every feature a shopping site could ever need",
          ],
          answer: 1,
          why: "A few high-impact questions prevent solving the wrong problem. State a reasonable assumption when the interviewer leaves a gap.",
        },
        {
          question: "What should the data-model step accomplish?",
          options: [
            "Describe every database table in the company",
            "Name the key data and state needed to support the agreed user flows",
            "Choose a global state library before drawing the design",
            "Repeat the requirements using technical words",
          ],
          answer: 1,
          why: "Keep the model small and decision-focused: identify the important entities, fields, and where each piece of state belongs.",
        },
        {
          question: "You have about 15 minutes left and have covered scope, architecture, data, and the API. What is the best next move?",
          options: [
            "Add more boxes to make the architecture look complete",
            "Spend the remaining time on a few high-impact risks and explain trade-offs",
            "Redesign the system from the beginning",
            "Avoid discussing failure states unless asked",
          ],
          answer: 1,
          why: "The early phases establish a sound design; focused deep dives show how you reason about its hardest constraints.",
        },
        {
          question: "How should you use RADIO when the interviewer changes direction?",
          options: [
            "Insist on finishing each letter in order",
            "Treat it as a checklist, follow the useful thread, then revisit anything important you skipped",
            "Skip the data model for every question",
            "Restart the interview with a new architecture",
          ],
          answer: 1,
          why: "RADIO keeps coverage visible, but the conversation should follow the decisions and questions that matter.",
        },
      ],
    },
    {
      slug: "how-a-request-travels",
      title: "How a Request Travels",
      summary: "Follow one page load hop by hop, and find out where the time really goes.",
      minutes: 10,
      level: "Beginner",
      outcomes: [
        "What DNS does and why it is cached",
        "Why a connection costs round trips",
        "The path: browser → CDN → server → database",
        "Where page-load time actually goes",
      ],
      diagram: {
        nodes: [
          { id: "you", label: "You", sub: "shop.example", icon: "browser", x: 18, y: 45, tone: "orange" },
          { id: "dns", label: "DNS", sub: "name → IP", icon: "globe", x: 62, y: 16, tone: "violet" },
          { id: "cdn", label: "CDN", sub: "edge cache", icon: "cloud", x: 62, y: 74, tone: "sky" },
          { id: "server", label: "Server", sub: "builds HTML", icon: "server", x: 104, y: 45, tone: "green" },
          { id: "db", label: "Database", sub: "products", icon: "database", x: 144, y: 45, tone: "mint" },
        ],
        edges: [
          { from: "you", to: "dns", label: "lookup" },
          { from: "you", to: "cdn", label: "HTTPS" },
          { from: "cdn", to: "server", label: "miss" },
          { from: "server", to: "db", label: "query" },
        ],
      },
      steps: [
        {
          title: "Users say the shop feels slow",
          kind: "problem",
          body: [
            "Before you can make something faster, you need to know where the time goes. So let’s follow a single page load.",
            "You type `shop.example` and press Enter. About a fifth of a second later the page appears. A lot happens in between.",
          ],
          keyIdea: "Every web request is a conversation between machines. Each step costs time, and the costs add up.",
          focus: { nodes: ["you"], note: "You press Enter" },
        },
        {
          title: "Find the address (DNS)",
          kind: "concept",
          body: [
            "Computers find each other by IP address, like `93.184.215.14`, not by name. **DNS** is the internet’s phone book: it turns a name into an IP.",
            "The answer is cached by your browser, your OS and your router. So the first visit pays for the lookup, and later visits are almost free.",
          ],
          focus: {
            nodes: ["you", "dns"],
            flow: [
              ["you", "dns"],
              ["dns", "you"],
            ],
            note: "≈ 20–50 ms on a first visit",
          },
        },
        {
          title: "Open a safe connection",
          kind: "concept",
          body: [
            "Next the browser opens a connection. **TCP** makes sure no data is lost, and **TLS** encrypts it (that is the S in HTTPS).",
            "Each handshake is a **round trip**: a message there and a reply back. If the server is far away, every round trip is slow. That is why we bring content closer with a **CDN**.",
          ],
          list: [
            "TCP handshake: 1 round trip",
            "TLS 1.3 handshake: 1 round trip",
            "HTTP/3 (QUIC) merges them into fewer trips",
          ],
          focus: {
            nodes: ["you", "cdn"],
            flow: [
              ["you", "cdn"],
              ["cdn", "you"],
            ],
            note: "Round trips cost the most on mobile networks",
          },
        },
        {
          title: "The CDN: a copy near you",
          kind: "concept",
          body: [
            "A **CDN** (Content Delivery Network) keeps copies of files in data centres all over the world. A user in Pune gets files from Mumbai, not from Virginia.",
            "If the CDN has the file (a **cache hit**) it answers right away. If not (a **cache miss**) it asks the main server and keeps a copy for the next person.",
          ],
          keyIdea: "The fastest request is one that never travels far.",
          focus: {
            nodes: ["cdn", "server"],
            flow: [
              ["cdn", "server"],
              ["server", "cdn"],
            ],
            note: "Cache miss → ask the origin server",
          },
        },
        {
          title: "The server does the work",
          kind: "example",
          body: [
            "The server runs your code. It may read from a database, call other services and then build the HTML.",
            "A slow database query here makes every user wait. Frontend engineers can’t always fix the query, but they can **cache** the result, **stream** the page, or show a skeleton while data loads.",
          ],
          code: {
            lang: "http",
            source: `GET /products/42 HTTP/2
Host: shop.example
Accept: text/html

HTTP/2 200
Content-Type: text/html
Cache-Control: public, max-age=60`,
            caption: "A request and the start of its response",
          },
          focus: {
            nodes: ["server", "db"],
            flow: [
              ["server", "db"],
              ["db", "server"],
            ],
            note: "≈ 50–300 ms, depends on your code",
          },
        },
        {
          title: "Where the time really goes",
          kind: "summary",
          body: [
            "Add it all up and you can see the biggest wins: fewer round trips, data closer to users, and less work on the server.",
            "Then the browser still has to download and draw the page. That is the next lesson.",
          ],
          table: {
            headers: ["Step", "Typical time", "How to speed it up"],
            rows: [
              ["DNS", "0–50 ms", "Caching, preconnect"],
              ["Connect", "1–2 round trips", "CDN, HTTP/3"],
              ["Server", "50–300 ms", "Caching, faster queries"],
              ["Download", "Depends on size", "Send less, compress"],
            ],
          },
          focus: {
            nodes: ["you", "dns", "cdn", "server", "db"],
            flow: [
              ["you", "cdn"],
              ["cdn", "server"],
              ["server", "db"],
              ["db", "server"],
              ["server", "cdn"],
              ["cdn", "you"],
            ],
          },
        },
      ],
      quiz: [
        {
          question: "What does DNS do?",
          options: [
            "Encrypts the connection",
            "Turns a domain name into an IP address",
            "Stores your cookies",
            "Compresses images",
          ],
          answer: 1,
          why: "DNS is the phone book of the internet. It maps names like shop.example to IP addresses.",
        },
        {
          question: "Why does a CDN make pages faster?",
          options: [
            "It runs your React code",
            "It makes files smaller",
            "It serves copies of files from a location near the user",
            "It skips the TLS handshake",
          ],
          answer: 2,
          why: "Shorter distance means shorter round trips. A cache hit at a nearby edge avoids the trip to the main server.",
        },
      ],
    },
    {
      slug: "how-the-browser-draws",
      title: "How the Browser Draws a Page",
      summary: "From HTML text to pixels on screen: the critical rendering path, and what blocks it.",
      minutes: 9,
      level: "Beginner",
      outcomes: [
        "How HTML and CSS become the DOM and CSSOM",
        "Why CSS and scripts can block the page",
        "Layout, paint and composite",
        "Which CSS changes are cheap to animate",
      ],
      diagram: {
        nodes: [
          { id: "html", label: "HTML", sub: "→ DOM", icon: "file", x: 18, y: 22, tone: "orange" },
          { id: "css", label: "CSS", sub: "→ CSSOM", icon: "paint", x: 18, y: 68, tone: "violet" },
          { id: "js", label: "JavaScript", sub: "can change both", icon: "code", x: 58, y: 45, tone: "rose" },
          { id: "tree", label: "Render tree", sub: "what’s visible", icon: "layers", x: 98, y: 22, tone: "green" },
          { id: "layout", label: "Layout", sub: "sizes & places", icon: "box", x: 98, y: 68, tone: "sky" },
          { id: "paint", label: "Paint", sub: "+ composite", icon: "palette", x: 142, y: 45, tone: "mint" },
        ],
        edges: [
          { from: "html", to: "tree" },
          { from: "css", to: "tree", curve: 4 },
          { from: "js", to: "html", dashed: true },
          { from: "js", to: "css", dashed: true },
          { from: "tree", to: "layout" },
          { from: "layout", to: "paint" },
        ],
      },
      steps: [
        {
          title: "The browser gets plain text",
          kind: "problem",
          body: [
            "The server sends HTML as text. The browser must turn that text into something you can see and click. This process is called the **critical rendering path**.",
            "Knowing it helps you answer a common question: “Why is my page blank for so long?”",
          ],
          focus: { nodes: ["html"], note: "Bytes arrive from the network" },
        },
        {
          title: "Build the DOM and the CSSOM",
          kind: "concept",
          body: [
            "The browser reads HTML and builds the **DOM**, a tree of elements. It reads CSS and builds the **CSSOM**, a tree of styles.",
            "CSS is **render-blocking**: the browser waits for it before drawing anything, so the page doesn’t flash without styles. Keep critical CSS small.",
          ],
          focus: {
            nodes: ["html", "css", "tree"],
            flow: [
              ["html", "tree"],
              ["css", "tree"],
            ],
          },
        },
        {
          title: "Scripts can pause everything",
          kind: "concept",
          body: [
            "A normal `<script>` tag stops HTML parsing until the script downloads and runs. This is because JavaScript can change the page while it is being built.",
            "Use `defer` to run scripts after parsing, or `async` for independent scripts like analytics. Next.js handles this for you with its `<Script>` component.",
          ],
          code: {
            lang: "html",
            source: `<!-- Blocks parsing -->
<script src="/app.js"></script>

<!-- Runs after HTML is parsed, in order -->
<script src="/app.js" defer></script>

<!-- Runs whenever it is ready -->
<script src="/analytics.js" async></script>`,
          },
          focus: {
            nodes: ["js", "html", "css"],
            flow: [
              ["js", "html"],
              ["js", "css"],
            ],
            note: "Scripts can block parsing",
          },
        },
        {
          title: "Layout, paint, composite",
          kind: "concept",
          body: [
            "Next the browser works out the size and position of every box (**layout**). Then it fills in the pixels (**paint**). Finally it stacks the layers together (**composite**).",
            "Changing `width` or `top` means layout runs again, which is slow. Changing `transform` or `opacity` only needs the composite step, which is fast and smooth.",
          ],
          keyIdea:
            "To animate smoothly, animate **transform** and **opacity**. Avoid animating width, height, top or left.",
          focus: {
            nodes: ["tree", "layout", "paint"],
            flow: [
              ["tree", "layout"],
              ["layout", "paint"],
            ],
          },
        },
        {
          title: "Putting it together",
          kind: "summary",
          body: [
            "A fast first paint needs small critical CSS, scripts that don’t block, and HTML that arrives early. Server rendering and streaming, which you will meet in Module 2, help with the last one.",
          ],
          list: [
            "Inline or preload critical CSS",
            "Use defer / async for scripts",
            "Animate transform and opacity",
            "Avoid reading layout (offsetHeight) in loops",
          ],
          focus: {
            nodes: ["html", "css", "js", "tree", "layout", "paint"],
            flow: [
              ["html", "tree"],
              ["css", "tree"],
              ["tree", "layout"],
              ["layout", "paint"],
            ],
          },
        },
      ],
      quiz: [
        {
          question: "Which CSS property is cheapest to animate?",
          options: ["width", "top", "transform", "margin"],
          answer: 2,
          why: "transform (and opacity) only need the compositor. They skip layout and paint, so they stay smooth.",
        },
        {
          question: "What does the defer attribute do on a script tag?",
          options: [
            "Downloads the script only when the user scrolls",
            "Downloads in parallel and runs after HTML parsing finishes",
            "Prevents the script from running",
            "Runs the script on the server",
          ],
          answer: 1,
          why: "defer scripts download without blocking and run in order once the HTML is parsed.",
        },
      ],
    },
  ],
};

import type { Module } from "../types";

export const quality: Module = {
  slug: "security-accessibility-testing",
  title: "Safe, Inclusive & Tested",
  description: "Protect users from common attacks, build for everyone, and catch problems before (and after) users do.",
  tone: "rose",
  icon: "shield",
  lessons: [
    {
      slug: "frontend-security",
      title: "Frontend Security Basics",
      summary: "XSS, CSRF, clickjacking and where to keep tokens, in plain words with simple defences.",
      minutes: 11,
      level: "Intermediate",
      outcomes: [
        "How XSS works and how React helps",
        "Content Security Policy",
        "CSRF and SameSite cookies",
        "Where to store auth tokens",
      ],
      diagram: {
        nodes: [
          { id: "attacker", label: "Attacker", sub: "evil input", icon: "bug", x: 20, y: 18, tone: "rose" },
          { id: "app", label: "Your app", sub: "browser", icon: "browser", x: 78, y: 45, tone: "orange" },
          { id: "csp", label: "CSP", sub: "allow-list", icon: "shield", x: 20, y: 72, tone: "green" },
          { id: "cookie", label: "Cookie", sub: "HttpOnly", icon: "key", x: 136, y: 18, tone: "violet" },
          { id: "api", label: "API", sub: "checks auth", icon: "lock", x: 136, y: 72, tone: "sky" },
        ],
        edges: [
          { from: "attacker", to: "app", dashed: true, label: "script" },
          { from: "csp", to: "app", label: "blocks" },
          { from: "cookie", to: "app" },
          { from: "app", to: "api" },
        ],
      },
      steps: [
        {
          title: "Your page runs other people’s text",
          kind: "problem",
          body: [
            "Comments, names and messages come from users. If an attacker can sneak a `<script>` into that text and your page runs it, they can steal sessions or act as the user. This is called **XSS** (Cross-Site Scripting).",
          ],
          focus: { nodes: ["attacker", "app"], flow: [["attacker", "app"]], note: "Untrusted input reaches the page" },
        },
        {
          title: "Escape by default",
          kind: "concept",
          body: [
            "React escapes text automatically, so `{comment}` shows the script as text and doesn’t run it. The danger is `dangerouslySetInnerHTML`. If you must render HTML (say, from Markdown), clean it first with a sanitizer like **DOMPurify**.",
            "Also watch out for user-supplied URLs: `javascript:` links can run code.",
          ],
          code: {
            lang: "tsx",
            source: `// ✅ Safe: React escapes it
<p>{comment}</p>

// ⚠️ Only with sanitized HTML
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }} />`,
          },
          focus: { nodes: ["app"] },
        },
        {
          title: "Content Security Policy",
          kind: "concept",
          body: [
            "A **CSP** header tells the browser which sources of scripts, styles and images are allowed. Even if an attacker injects a script, the browser refuses to run it.",
            "Next.js supports nonces for CSP, so its own inline scripts are still allowed.",
          ],
          code: {
            lang: "http",
            source: `Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'nonce-r4nd0m';
  img-src 'self' https://images.example;
  frame-ancestors 'none';`,
            caption: "frame-ancestors 'none' also stops clickjacking",
          },
          keyIdea: "Escaping is the first wall. CSP is the second wall if the first one breaks.",
          focus: { nodes: ["csp", "app"], flow: [["csp", "app"]] },
        },
        {
          title: "CSRF and cookies",
          kind: "concept",
          body: [
            "**CSRF** tricks a logged-in user’s browser into sending a request they didn’t mean to, from another site, with their cookies attached.",
            "Defences: set cookies with `SameSite=Lax` (the default in modern browsers) and use CSRF tokens for sensitive actions. Next.js Server Actions also check the request’s origin.",
          ],
          focus: {
            nodes: ["cookie", "app", "api"],
            flow: [
              ["cookie", "app"],
              ["app", "api"],
            ],
          },
        },
        {
          title: "Where should tokens live?",
          kind: "tradeoff",
          body: [
            "Tokens in `localStorage` can be read by any script on the page, so one XSS bug leaks them. An `HttpOnly` cookie **can’t be read by JavaScript** at all.",
          ],
          table: {
            headers: ["Storage", "Readable by JS?", "Verdict"],
            rows: [
              ["localStorage", "Yes", "Avoid for auth tokens"],
              ["Memory (variable)", "Yes, until refresh", "OK for short-lived tokens"],
              ["HttpOnly + Secure + SameSite cookie", "No", "Best default"],
            ],
          },
          focus: {
            nodes: ["cookie", "api"],
            flow: [
              ["cookie", "app"],
              ["app", "api"],
            ],
          },
        },
      ],
      quiz: [
        {
          question: "Why are HttpOnly cookies safer for session tokens than localStorage?",
          options: [
            "They are encrypted by React",
            "JavaScript cannot read them, so XSS cannot steal them",
            "They never expire",
            "They are faster",
          ],
          answer: 1,
          why: "Injected scripts can read localStorage, but they cannot read HttpOnly cookies.",
        },
        {
          question: "What does a Content Security Policy do?",
          options: [
            "Encrypts all traffic",
            "Tells the browser which script, style and image sources are allowed",
            "Blocks all cookies",
            "Hides the source code",
          ],
          answer: 1,
          why: "CSP is an allow-list. Anything not on it, like an injected script, is blocked.",
        },
      ],
    },
    {
      slug: "accessibility-and-i18n",
      title: "Accessibility & Internationalization",
      summary: "Build for keyboards, screen readers and every language, without slowing down.",
      minutes: 10,
      level: "Beginner",
      outcomes: [
        "Semantic HTML first",
        "Keyboard support and focus",
        "When to use ARIA",
        "i18n basics: text, dates, RTL",
      ],
      diagram: {
        nodes: [
          { id: "html", label: "Semantic HTML", sub: "button, nav", icon: "code", x: 22, y: 45, tone: "green" },
          { id: "kbd", label: "Keyboard", sub: "Tab, Enter", icon: "box", x: 80, y: 14, tone: "orange" },
          {
            id: "sr",
            label: "Screen reader",
            sub: "names & roles",
            icon: "accessibility",
            x: 80,
            y: 45,
            tone: "violet",
          },
          { id: "i18n", label: "Languages", sub: "text, dates, RTL", icon: "languages", x: 80, y: 76, tone: "sky" },
          { id: "user", label: "Every user", icon: "users", x: 140, y: 45, tone: "mint" },
        ],
        edges: [
          { from: "html", to: "kbd" },
          { from: "html", to: "sr" },
          { from: "html", to: "i18n" },
          { from: "kbd", to: "user" },
          { from: "sr", to: "user" },
          { from: "i18n", to: "user" },
        ],
      },
      steps: [
        {
          title: "One in six people has a disability",
          kind: "problem",
          body: [
            "Some users can’t see the screen, some can’t use a mouse, and some zoom to 200%. Others read right-to-left. If your app only works for one kind of user, it’s broken for many others.",
            "Accessibility (a11y) is also the law in many countries, and it improves SEO.",
          ],
          focus: { nodes: ["user"] },
        },
        {
          title: "Semantic HTML does most of the work",
          kind: "concept",
          body: [
            "A real `<button>` is focusable, works with Enter and Space, and announces itself as a button. A `<div onClick>` does none of that.",
            "Use `<nav>`, `<main>`, `<h1>`–`<h3>`, `<label>` and `<ul>` for what they mean, and assistive tech understands your page for free.",
          ],
          code: {
            lang: "tsx",
            source: `// ❌ Looks like a button, isn't one
<div onClick={save}>Save</div>

// ✅ Keyboard + screen reader support built in
<button onClick={save}>Save</button>`,
          },
          keyIdea: "The first rule of ARIA: don’t use ARIA if a native HTML element can do the job.",
          focus: {
            nodes: ["html", "kbd", "sr"],
            flow: [
              ["html", "kbd"],
              ["html", "sr"],
            ],
          },
        },
        {
          title: "Keyboard and focus",
          kind: "concept",
          body: [
            "Everything clickable must work with the keyboard, and the focused element must be clearly visible. When a dialog opens, move focus into it and trap it there. When it closes, return focus to the button that opened it.",
            "Radix primitives (used by shadcn/ui) handle focus trapping for you. This course’s dialogs and menus use them.",
          ],
          focus: { nodes: ["kbd", "user"], flow: [["kbd", "user"]] },
        },
        {
          title: "Names, roles and colour",
          kind: "concept",
          body: [
            'Icon-only buttons need a name: `aria-label="Close"`. Images need `alt` text (or `alt=""` if decorative). Live updates, like “Saved!”, can use `aria-live` so screen readers announce them.',
            "Text needs enough contrast: at least **4.5 : 1** for normal text. Never use colour alone to show meaning.",
          ],
          focus: { nodes: ["sr", "user"], flow: [["sr", "user"]] },
        },
        {
          title: "Speak every language",
          kind: "summary",
          body: [
            "**Internationalization (i18n)** means preparing the app for many languages. Keep text in translation files, not in components. Format dates, numbers and money with `Intl`, and support right-to-left layouts with CSS logical properties like `margin-inline-start`.",
          ],
          code: {
            lang: "ts",
            source: `new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(149999);
// → "₹1,49,999.00"

new Intl.DateTimeFormat("de-DE").format(new Date());
// → "20.11.2026"`,
          },
          focus: {
            nodes: ["i18n", "user"],
            flow: [
              ["html", "i18n"],
              ["i18n", "user"],
            ],
          },
        },
      ],
      quiz: [
        {
          question: "What is the best way to make a clickable “Save” control accessible?",
          options: [
            "A div with onClick",
            "A span with role and tabIndex",
            "A native <button> element",
            "An image with a click handler",
          ],
          answer: 2,
          why: "Native buttons are focusable, keyboard-operable and announced correctly with no extra work.",
        },
        {
          question: "How should you format prices for different countries?",
          options: ["String concatenation", "Intl.NumberFormat", "A regex", "Always use USD"],
          answer: 1,
          why: "Intl knows each locale’s separators, symbols and grouping rules.",
        },
      ],
    },
    {
      slug: "testing-and-monitoring",
      title: "Testing & Monitoring",
      summary: "Catch bugs before release with the right mix of tests, then watch real users to catch the rest.",
      minutes: 10,
      level: "Intermediate",
      outcomes: [
        "Unit, integration and end-to-end tests",
        "The “testing trophy”",
        "Error boundaries",
        "Real User Monitoring and feature flags",
      ],
      diagram: {
        nodes: [
          { id: "unit", label: "Unit", sub: "Vitest", icon: "check", x: 20, y: 18, tone: "green" },
          {
            id: "integration",
            label: "Integration",
            sub: "Testing Library",
            icon: "puzzle",
            x: 20,
            y: 45,
            tone: "violet",
          },
          { id: "e2e", label: "End-to-end", sub: "Playwright", icon: "browser", x: 20, y: 72, tone: "orange" },
          { id: "release", label: "Release", sub: "feature flag", icon: "flag", x: 82, y: 45, tone: "sky" },
          { id: "monitor", label: "Monitoring", sub: "errors + vitals", icon: "chart", x: 140, y: 45, tone: "rose" },
        ],
        edges: [
          { from: "unit", to: "release" },
          { from: "integration", to: "release" },
          { from: "e2e", to: "release" },
          { from: "release", to: "monitor" },
          { from: "monitor", to: "release", curve: 10, dashed: true, label: "rollback" },
        ],
      },
      steps: [
        {
          title: "Bugs reach users",
          kind: "problem",
          body: [
            "No team ships bug-free code. The goal is to catch most bugs before release, and notice the rest quickly afterwards, before many users are hurt.",
          ],
          focus: { nodes: ["release", "monitor"] },
        },
        {
          title: "Three kinds of tests",
          kind: "concept",
          body: [
            "**Unit tests** check one function, like a price formatter. **Integration tests** render a component and act like a user would: type, click, see the result. **End-to-end tests** drive a real browser through a full flow, like sign-up to checkout.",
            "The popular “testing trophy” idea says to write **mostly integration tests**. They catch real bugs and are still fast.",
          ],
          code: {
            lang: "tsx",
            source: `test("adds an item to the cart", async () => {
  render(<ProductCard product={shoe} />);
  await userEvent.click(screen.getByRole("button", { name: /add to cart/i }));
  expect(screen.getByText(/1 item/i)).toBeInTheDocument();
});`,
            caption: "Testing Library: find things the way a user would",
          },
          focus: {
            nodes: ["unit", "integration", "e2e"],
            flow: [
              ["unit", "release"],
              ["integration", "release"],
              ["e2e", "release"],
            ],
          },
        },
        {
          title: "Fail gracefully",
          kind: "concept",
          body: [
            "If one widget crashes, the whole page shouldn’t go white. **Error boundaries** catch rendering errors and show a fallback. In Next.js, an `error.tsx` file next to a route does exactly this.",
          ],
          code: {
            lang: "tsx",
            source: `"use client"; // app/dashboard/error.tsx

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div>
      <p>Something went wrong.</p>
      <button onClick={reset}>Try again</button>
    </div>
  );
}`,
          },
          focus: { nodes: ["release"] },
        },
        {
          title: "Watch real users",
          kind: "concept",
          body: [
            "**Real User Monitoring (RUM)** collects errors, Web Vitals and slow interactions from real visitors. Tools like Sentry or Vercel Analytics show you which release broke what, on which device.",
          ],
          keyIdea: "Tests tell you it **should** work. Monitoring tells you it **does** work.",
          focus: { nodes: ["monitor"], flow: [["release", "monitor"]] },
        },
        {
          title: "Release safely with feature flags",
          kind: "summary",
          body: [
            "A **feature flag** lets you turn a feature on for 1% of users, watch the monitoring, then roll out to everyone, or switch it off instantly without a new deploy.",
          ],
          list: [
            "Mostly integration tests",
            "A few E2E tests for key flows",
            "Error boundaries per section",
            "RUM + gradual rollouts",
          ],
          focus: {
            nodes: ["unit", "integration", "e2e", "release", "monitor"],
            flow: [
              ["release", "monitor"],
              ["monitor", "release"],
            ],
          },
        },
      ],
      quiz: [
        {
          question: "Which test drives a real browser through a full user journey?",
          options: ["Unit test", "Snapshot test", "End-to-end test", "Type check"],
          answer: 2,
          why: "E2E tools like Playwright click through the real app, just like a user.",
        },
        {
          question: "What does a feature flag let you do?",
          options: [
            "Skip writing tests",
            "Turn a feature on or off for some users without redeploying",
            "Translate the UI",
            "Compress JavaScript",
          ],
          answer: 1,
          why: "Flags separate deploying code from releasing features, which makes rollouts and rollbacks safe.",
        },
      ],
    },
  ],
};

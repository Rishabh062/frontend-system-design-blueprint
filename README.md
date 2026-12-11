<!--
  Frontend Blueprint: free frontend system design course and interview preparation guide.
  Keywords: frontend system design, frontend interview, RADIO framework, React, Next.js,
  web performance, Core Web Vitals, rendering strategies, SSR, CSR, SSG, ISR, accessibility.
-->

<a name="top"></a>

<p align="center">
  <img src="docs/assets/hero-banner.svg" alt="Frontend Blueprint: a free, visual frontend system design course built around the RADIO framework (Requirements, Architecture, Data model, Interface, Optimizations)" width="100%" />
</p>

<h1 align="center">Frontend Blueprint</h1>

<h3 align="center">A free, visual course in frontend system design.<br/>Learn to design complete products and explain your decisions in interviews.</h3>

<p align="center">
  <img alt="Free and self-paced" src="https://img.shields.io/badge/course-free%20%26%20self--paced-E8775A?style=for-the-badge&labelColor=1F1B16" />
  <img alt="7 modules, 22 lessons" src="https://img.shields.io/badge/7%20modules-22%20lessons-E9B44C?style=for-the-badge&labelColor=1F1B16" />
  <img alt="Framework: RADIO" src="https://img.shields.io/badge/framework-RADIO-6FA88B?style=for-the-badge&labelColor=1F1B16" />
  <img alt="No account needed" src="https://img.shields.io/badge/no%20account-needed-9C7BC4?style=for-the-badge&labelColor=1F1B16" />
</p>

<p align="center">
  <img alt="Next.js App Router" src="https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS v4" src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img alt="Three.js" src="https://img.shields.io/badge/Three.js-R3F-000000?style=flat-square&logo=threedotjs&logoColor=white" />
  <img alt="Node.js 20.9 or newer" src="https://img.shields.io/badge/Node.js-%E2%89%A520.9-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white" />
</p>

<p align="center">
  <a href="#-start-learning"><b>Start learning</b></a> ·
  <a href="#-course-roadmap"><b>Course roadmap</b></a> ·
  <a href="#-the-radio-framework"><b>RADIO framework</b></a> ·
  <a href="#-run-it-locally"><b>Run it locally</b></a> ·
  <a href="#-faq"><b>FAQ</b></a>
</p>

<p align="center"><img src="docs/assets/divider.svg" alt="" width="100%" /></p>

## 🧭 What is Frontend Blueprint?

**Frontend Blueprint** is a free **frontend system design course** and **interview preparation guide** for developers who want to move past isolated components and reason about complete products.

You'll learn how to **clarify a vague prompt**, **choose an architecture**, **define data and API boundaries**, and **talk through the trade-offs** behind a reliable, accessible, and fast user experience. These are the same skills that frontend system design interviews at product companies test.

> [!TIP]
> **Short on time?** Go straight to **Module 7: Interview Case Studies**. It walks through autocomplete, a news feed, and a chat app step by step using RADIO. Then return to the foundations to fill the gaps.

### Who it's for

| If you are… | Frontend Blueprint helps you… |
| :--- | :--- |
| 🎯 **Preparing for frontend interviews** | Answer system design rounds with a repeatable structure instead of a blank whiteboard |
| 🧱 **A mid-level engineer moving to senior** | Reason about rendering, data, caching, and performance at the product level |
| 🔁 **A backend or full-stack developer** | Understand what the browser actually does and where frontend complexity lives |
| 📚 **A self-taught learner** | Learn system design in plain language, one concept at a time, with no account and no paywall |

<p align="center"><img src="docs/assets/divider.svg" alt="" width="100%" /></p>

## 🚀 Start learning

Explore the full syllabus in the [course data](src/content/course.ts), or [run the app locally](#-run-it-locally) and work through the lessons at your own pace.

The course has **7 modules and 22 lessons**. It starts with browser fundamentals and builds up to designing familiar products end to end.

<p align="center"><img src="docs/assets/divider.svg" alt="" width="100%" /></p>

## 🗺️ Course roadmap

<p align="center">
  <img src="docs/assets/course-roadmap.svg" alt="Frontend system design learning path: Foundations, Rendering and Architecture, Data and State, Performance, Safe, Inclusive and Tested, Scaling Up, and Interview Case Studies" width="100%" />
</p>

| # | Module | What you'll learn |
| :-: | :--- | :--- |
| 1 | **Foundations** | What frontend system design is, the RADIO framework, how requests travel, and how browsers render pages |
| 2 | **Rendering & Architecture** | CSR, SSR, SSG, ISR, React Server and Client Components, streaming, Suspense, and design systems |
| 3 | **Data & State** | REST vs GraphQL, state ownership, and client-side caching |
| 4 | **Performance** | Core Web Vitals, code splitting, and keeping interfaces responsive under load |
| 5 | **Safe, Inclusive & Tested** | Frontend security, accessibility (a11y), internationalization (i18n), testing, and monitoring |
| 6 | **Scaling Up** | Offline-first apps, real-time collaboration, monorepos, and micro-frontends |
| 7 | **Interview Case Studies** | Step-by-step RADIO designs for **autocomplete**, a **news feed**, and a **chat app** |

<p align="center"><img src="docs/assets/divider.svg" alt="" width="100%" /></p>

## 📻 The RADIO framework

<p align="center">
  <img src="docs/assets/frontend-system-design-flow.svg" alt="Animated RADIO framework flow: clarify requirements, shape the architecture, model data, define interfaces, and optimize a frontend system" width="100%" />
</p>

A strong interview answer is more than a box-and-arrow diagram. **RADIO** gives you a consistent structure for the whole conversation:

| Step | Stands for | The question you answer |
| :-: | :--- | :--- |
| 🟥 **R** | **Requirements** | Who is the user, what must the product do, and what are the constraints? |
| 🟨 **A** | **Architecture** | What are the main parts, and what does each one own? |
| 🟩 **D** | **Data model** | What data lives where: server, client cache, or local UI state? |
| 🟦 **I** | **Interface** | How do the browser, services, and components talk to each other? |
| 🟪 **O** | **Optimizations** | Which trade-offs matter most: performance, freshness, reliability, accessibility, or complexity? |

The lessons turn this into a repeatable habit:

1. **Clarify the user, requirements, and constraints** before you choose a solution.
2. **Sketch the architecture** and explain what each part owns.
3. **Model data and define interfaces** between the browser, services, and other parts of the system.
4. **Explore the important trade-offs**: performance, freshness, reliability, accessibility, and complexity.
5. **Communicate the design clearly** and adapt it when requirements change.

<p align="center"><img src="docs/assets/divider.svg" alt="" width="100%" /></p>

## ✨ How the learning experience works

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🎞️ Animated system diagrams</h3>
      Follow requests, data, and updates as they move between parts of an application while each lesson unfolds.
    </td>
    <td width="50%" valign="top">
      <h3>🎯 One concept at a time</h3>
      Each lesson step is linked to the exact part of the diagram it explains, so you always know where to look.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h3>💻 Practical code examples</h3>
      Code samples make abstract architecture choices concrete. Each one has a keyboard-accessible copy button.
    </td>
    <td valign="top">
      <h3>✅ Knowledge checks</h3>
      Every lesson ends with a quiz to help the ideas stick.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h3>🧠 Interview toolkit</h3>
      The RADIO explorer and cheatsheet keep the framework close at hand while you practice case studies.
    </td>
    <td valign="top">
      <h3>🔒 Progress stays on your device</h3>
      Progress is saved in your browser's <code>localStorage</code>. There's no account, no backend, and no tracking wall.
    </td>
  </tr>
  <tr>
    <td colspan="2" valign="top">
      <h3>🌗 Comfortable ways to study</h3>
      Switch themes, search lessons with <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd>, and use an interface that respects reduced-motion preferences.
    </td>
  </tr>
</table>

<p align="center"><img src="docs/assets/divider.svg" alt="" width="100%" /></p>

## 🛠️ Built with

| Layer | Technology |
| :--- | :--- |
| Framework | **Next.js App Router**, **React**, **TypeScript** |
| Styling | **Tailwind CSS v4** |
| Motion | **Motion** for interface animations |
| 3D | **Three.js / React Three Fiber** for the landing-page visual |
| Content | Typed course data, with **Shiki** syntax highlighting for code samples |
| State | **Zustand** for persisting local learning progress |

<p align="center"><img src="docs/assets/divider.svg" alt="" width="100%" /></p>

## 💻 Run it locally

**Requirements:** Node.js **20.9 or newer** and npm.

```bash
npm install
npm run dev
```

Then open **[http://localhost:3000](http://localhost:3000)** and start learning.

<details>
<summary><b>📜 Available scripts</b></summary>

<br/>

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Generate route types and run TypeScript |
| `npm run format` | Format source files with Prettier |

</details>

<details>
<summary><b>📁 Project structure</b></summary>

<br/>

```text
src/
  app/                       App Router pages and global styles
  components/
    landing/                 Landing-page visuals and RADIO explorer
    lesson/                  Lesson player, diagrams, quizzes, code blocks
    site/                    Navigation, search, progress, and theme controls
    ui/                      Shared interface primitives
  content/
    modules/                 Typed lesson content, one file per module
    course.ts                Course order, routes, lookups, and statistics
    radio.ts                 RADIO framework data
  lib/                       Highlighting, progress storage, and utilities
  fonts/                     Self-hosted JetBrains Mono font
docs/
  assets/                    README illustrations (animated SVGs)
```

</details>

<p align="center"><img src="docs/assets/divider.svg" alt="" width="100%" /></p>

## ✍️ Add or edit a lesson

Lessons are written as **typed data**, not as standalone page components:

1. Edit the right file in `src/content/modules/`.
2. Update the lesson's diagram **nodes and edges**, then write its ordered **steps** and **quiz**.
3. Use each step's `focus` data to link the explanation to diagram nodes and animated flows.
4. Keep slugs unique within their module. The course index derives lesson routes, navigation, and reading-time totals from the content.

> [!NOTE]
> See the existing modules for the complete `Lesson` shape and examples. Code samples are content strings: they're highlighted at render time and aren't compiled as application modules.

<p align="center"><img src="docs/assets/divider.svg" alt="" width="100%" /></p>

## 🎨 Design and accessibility

The interface uses a warm **paper-and-ink** palette, **JetBrains Mono** typography, thin borders, and offset shadows. Shared motion curves keep interactions consistent, and **reduced-motion preferences are respected** everywhere, including in the animated SVGs in this README.

Course controls work with the keyboard, and lesson code samples give accessible feedback when you copy them.

<p align="center"><img src="docs/assets/divider.svg" alt="" width="100%" /></p>

## ❓ FAQ

<details>
<summary><b>What is frontend system design?</b></summary>
<br/>
Frontend system design is the practice of planning a whole client-side product rather than a single component. It covers how pages render (CSR, SSR, SSG, ISR), where data and state live, how the browser talks to APIs, and how performance, accessibility, security, and reliability are handled as the product grows.
</details>

<details>
<summary><b>What is the RADIO framework?</b></summary>
<br/>
RADIO stands for <b>Requirements, Architecture, Data model, Interface, and Optimizations</b>. It's a step-by-step structure for answering frontend system design interview questions, so you cover what matters in a sensible order and can explain each decision.
</details>

<details>
<summary><b>Is this course really free? Do I need an account?</b></summary>
<br/>
Yes, it's free, and no, you don't need an account. Your progress is stored only in your browser's <code>localStorage</code>.
</details>

<details>
<summary><b>Which interview questions are covered?</b></summary>
<br/>
Module 7 walks through three classic frontend system design interview questions end to end: <b>design an autocomplete / typeahead</b>, <b>design a news feed</b>, and <b>design a chat application</b>.
</details>

<details>
<summary><b>Do I need to know React or Next.js first?</b></summary>
<br/>
Basic familiarity with HTML, CSS, JavaScript, and a component framework helps. The concepts (rendering strategies, caching, state ownership, Core Web Vitals) are explained in plain language and apply beyond any single framework.
</details>

<p align="center"><img src="docs/assets/divider.svg" alt="" width="100%" /></p>

## 📄 License and font

The self-hosted **JetBrains Mono** font is distributed under the SIL Open Font License. See [OFL-LICENSE.txt](src/fonts/OFL-LICENSE.txt) for details.

<p align="center">
  <br/>
  <b>If Frontend Blueprint helps you prepare, consider giving it a ⭐. It helps other developers find the course.</b>
  <br/><br/>
  <a href="#top">↑ Back to top</a>
</p>
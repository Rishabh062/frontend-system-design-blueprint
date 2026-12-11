# Frontend Blueprint

<p align="center">
  <strong>A free, visual course for learning frontend system design—and explaining your decisions with confidence.</strong>
</p>

<p align="center">
  <img src="docs/assets/frontend-system-design-flow.svg" alt="Animated RADIO framework flow: clarify requirements, shape the architecture, model data, define interfaces, and optimize a frontend system" width="100%" />
</p>

<p align="center">
  <a href="#start-learning">Start learning</a> ·
  <a href="#course-roadmap">Explore the course</a> ·
  <a href="#run-it-locally">Run it locally</a>
</p>

Frontend Blueprint is a **frontend system design course and interview-preparation guide** for developers who want to move beyond isolated components and reason about complete products. Learn how to clarify a prompt, choose an architecture, define data and API boundaries, and discuss the trade-offs that shape a reliable, accessible, and fast user experience.

The course is self-paced, uses plain language, and turns concepts into animated diagrams, practical examples, quizzes, and end-to-end interview case studies.

## Start learning

Use the [course data](src/content/course.ts) to explore the full syllabus, or run the learning app locally and work through lessons at your own pace. The course currently contains **7 modules and 22 lessons**, from browser fundamentals to designing familiar products such as autocomplete, a news feed, and chat.

## What you'll learn

### Course roadmap

| Module | Topics |
| --- | --- |
| **Foundations** | Frontend system design, the RADIO framework, how requests travel, and how browsers render pages |
| **Rendering & Architecture** | CSR, SSR, SSG, ISR, Server and Client Components, streaming, Suspense, and design systems |
| **Data & State** | REST and GraphQL, state ownership, and caching |
| **Performance** | Core Web Vitals, code splitting, and responsive interfaces under load |
| **Safe, Inclusive & Tested** | Frontend security, accessibility, internationalization, testing, and monitoring |
| **Scaling Up** | Offline-first apps, real-time collaboration, monorepos, and micro-frontends |
| **Interview Case Studies** | Step-by-step RADIO designs for autocomplete, a news feed, and a chat app |

### A practical way to prepare for frontend system design interviews

Strong interview answers are more than a box-and-arrow diagram. The lessons build a repeatable way to:

1. **Clarify the user, requirements, and constraints** before choosing a solution.
2. **Sketch the architecture** and explain what each part owns.
3. **Model data and define interfaces** between the browser, services, and other system parts.
4. **Explore the important trade-offs**—performance, freshness, reliability, accessibility, and complexity.
5. **Communicate the design clearly** and adapt it as requirements change.

The RADIO framework gives you a consistent structure for that conversation. The case studies help you practice applying it to realistic frontend products.

## How the learning experience works

- **Animated system diagrams:** follow requests, data, and updates between parts of an application as each lesson unfolds.
- **One concept at a time:** lesson steps connect the explanation to the part of the diagram being discussed.
- **Practical examples:** code samples make abstract frontend architecture choices concrete, with a keyboard-accessible copy action.
- **Knowledge checks:** every lesson includes a quiz to help reinforce the ideas.
- **A complete interview workflow:** the RADIO explorer and cheatsheet help you recall the framework while practicing case studies.
- **Your progress stays on your device:** lesson progress is stored in browser `localStorage`; there is no account or backend.
- **Comfortable ways to study:** switch themes, search lessons with `Ctrl/⌘ + K`, and use interfaces designed to respect reduced-motion preferences.

## Built with

This project uses the **Next.js App Router**, **React**, and **TypeScript**, with **Tailwind CSS v4** for styling. Motion powers interface animations; **Three.js / React Three Fiber** powers the landing-page visual. Course content is typed data, **Shiki** highlights lesson code samples, and **Zustand** persists local learning progress.

## Run it locally

### Requirements

- Node.js **20.9 or newer**
- npm

### Install and start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to use the app.

### Available scripts

```bash
npm run dev        # Start the local development server
npm run build      # Create a production build
npm start          # Serve the production build
npm run lint       # Run ESLint
npm run typecheck  # Generate route types and run TypeScript
npm run format     # Format source files with Prettier
```

## Project structure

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
  assets/                     README illustration
```

## Add or edit a lesson

Lessons are authored as typed data rather than as standalone page components:

1. Edit the appropriate file in `src/content/modules/`.
2. Update the lesson's diagram nodes and edges, then write its ordered steps and quiz.
3. Use each step's `focus` data to connect the explanation to diagram nodes and animated flows.
4. Keep slugs unique within their module. The course index derives lesson routes, navigation, and reading-time totals from the content.

See the existing modules for the complete `Lesson` shape and examples. Code samples are content strings; they are highlighted during rendering and are not compiled as application modules.

## Design and accessibility

The interface uses a warm paper-and-ink palette, JetBrains Mono typography, thin borders, and offset shadows. Shared motion curves keep the product's interactions cohesive, while reduced-motion preferences are respected. Course controls support keyboard interaction, and lesson code samples expose accessible copy-status feedback.

## License and font

The self-hosted JetBrains Mono font is distributed under the SIL Open Font License; see [OFL-LICENSE.txt](src/fonts/OFL-LICENSE.txt) for details.

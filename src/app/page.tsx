import Link from "next/link";
import { BookOpen, Eye, ListChecks, MessageSquareText, MousePointerClick, Sparkles, Workflow } from "lucide-react";

import { courseStats, modules } from "@/content/course";
import { ContinueButton } from "@/components/landing/continue-button";
import { HeroVisual } from "@/components/landing/hero-visual";
import { RadioExplorer } from "@/components/landing/radio-explorer";
import { Reveal } from "@/components/landing/reveal";
import { Footer } from "@/components/site/footer";
import { ModuleCard } from "@/components/site/module-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: MessageSquareText,
    tone: "bg-green",
    title: "Plain words",
    text: "No jargon walls. Every idea starts with a real problem and is explained in short, simple sentences.",
  },
  {
    icon: Workflow,
    tone: "bg-violet",
    title: "Watch it move",
    text: "Each step lights up a live diagram, so you can see requests, data and state flow between the parts.",
  },
  {
    icon: ListChecks,
    tone: "bg-orange",
    title: "Interview ready",
    text: "Learn the RADIO framework, then use it to design an autocomplete, a news feed and a chat app.",
  },
];

const lessonFlow = [
  { icon: Sparkles, title: "Meet the problem", text: "Why does this matter? A real situation comes first." },
  { icon: Eye, title: "See it flow", text: "The diagram highlights the parts involved in each step." },
  { icon: BookOpen, title: "Learn the idea", text: "Short explanations, small code samples, one key idea." },
  { icon: MousePointerClick, title: "Check yourself", text: "A quick quiz with answers explained." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:pt-16">
        <div className="flex flex-col items-start">
          <Badge tone="violet" className="animate-fresh-in">
            <Sparkles /> Free course · Next.js 16 + React 19
          </Badge>
          <h1 className="mt-5 animate-fresh-in text-[38px] font-extrabold leading-[1.05] tracking-[-0.03em] [animation-delay:60ms] sm:text-[52px]">
            Frontend system design,{" "}
            <span className="bg-[linear-gradient(transparent_62%,var(--green)_62%)]">explained simply.</span>
          </h1>
          <p className="mt-5 max-w-lg animate-fresh-in text-[15px] leading-relaxed text-muted [animation-delay:120ms]">
            Learn how real web apps are planned and built: how pages load, where data lives, how to make things fast,
            safe and accessible, and how to answer system design interviews with confidence.
          </p>
          <div className="mt-8 flex animate-fresh-in flex-wrap gap-3 [animation-delay:180ms]">
            <ContinueButton />
            <Button asChild variant="paper" size="lg">
              <Link href="/learn">See the syllabus</Link>
            </Button>
          </div>
          <dl className="mt-10 grid w-full max-w-lg animate-fresh-in grid-cols-4 gap-2 [animation-delay:240ms]">
            {[
              [courseStats.modules, "modules"],
              [courseStats.lessons, "lessons"],
              [courseStats.steps, "steps"],
              [`${courseStats.hours}h`, "to finish"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-lg border border-line bg-sheet/70 px-3 py-2.5">
                <dt className="sr-only">{label}</dt>
                <dd className="text-[20px] font-extrabold leading-none">{value}</dd>
                <dd className="mt-1 text-[11px] text-muted">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="animate-fresh-in [animation-delay:150ms]">
          <HeroVisual />
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <div className="h-full rounded-xl border border-line bg-sheet p-5 shadow-card">
                <span
                  className={`grid size-10 place-items-center rounded-lg border-[0.8px] border-ink ${f.tone} shadow-pop-sm`}
                >
                  <f.icon className="size-5" aria-hidden />
                </span>
                <h2 className="mt-4 text-[16px] font-extrabold tracking-tight">{f.title}</h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* RADIO */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow="The framework" title="Answer any design question with RADIO">
            Five steps, in a sensible order, so you never freeze in an interview. Tap a letter to explore it.
          </SectionHeading>
        </Reveal>
        <Reveal delay={0.1}>
          <RadioExplorer />
        </Reveal>
      </section>

      {/* Syllabus */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow="The syllabus" title="Seven modules, from first request to final interview">
            Start at the beginning or jump to what you need. Your progress is saved in this browser.
          </SectionHeading>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module, i) => (
            <Reveal key={module.slug} delay={(i % 3) * 0.06} className="h-full">
              <ModuleCard module={module} index={i} />
            </Reveal>
          ))}
          <Reveal delay={0.12} className="h-full">
            <Link
              href="/cheatsheet"
              className="flex h-full flex-col justify-between rounded-xl border-[0.8px] border-dashed border-ink-2 bg-paper-2 bg-grid p-5 transition-[transform] duration-300 ease-soft hover:-translate-y-1"
            >
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-wider text-muted">Bonus</p>
                <h3 className="mt-1 text-[16px] font-extrabold tracking-tight">RADIO cheatsheet</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                  Everything from the course on one page. Review it the night before an interview.
                </p>
              </div>
              <span className="mt-6 text-[13px] font-bold underline decoration-green-strong decoration-2 underline-offset-4">
                Open the cheatsheet →
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* How a lesson works */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow="How it works" title="Every lesson follows the same simple loop" />
        </Reveal>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {lessonFlow.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.07}>
              <li className="relative h-full rounded-xl border border-line bg-sheet p-5 shadow-card">
                <span className="absolute right-4 top-4 text-[28px] font-extrabold leading-none text-line-strong">
                  {i + 1}
                </span>
                <item.icon className="size-5" aria-hidden />
                <h3 className="mt-3 text-[14.5px] font-bold">{item.title}</h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{item.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border-[0.8px] border-ink bg-violet p-8 shadow-pop sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="text-[24px] font-extrabold tracking-tight sm:text-[28px]">Ready for lesson one?</h2>
              <p className="mt-2 max-w-md text-[13.5px] text-ink-2">
                It takes 8 minutes, and you’ll never look at a loading page the same way again.
              </p>
            </div>
            <ContinueButton />
          </div>
        </Reveal>
      </section>

      <Footer />
    </>
  );
}

function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8 max-w-2xl">
      <p className="text-[11px] font-bold uppercase tracking-wider text-muted">{eyebrow}</p>
      <h2 className="mt-2 text-[26px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[32px]">{title}</h2>
      {children && <p className="mt-3 text-[14px] leading-relaxed text-muted">{children}</p>}
    </div>
  );
}

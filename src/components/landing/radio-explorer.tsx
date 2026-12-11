"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { radio } from "@/content/radio";
import { cn } from "@/lib/utils";
import { toneBg } from "@/lib/tones";

/** Interactive RADIO framework: pick a letter to see what it covers. */
export function RadioExplorer() {
  const [active, setActive] = useState(0);
  const item = radio[active];

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="grid grid-cols-5 gap-2 sm:gap-3" role="tablist" aria-label="RADIO framework">
        {radio.map((r, i) => (
          <button
            key={r.letter}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls="radio-panel"
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            className={cn(
              "group flex cursor-pointer flex-col items-center justify-between gap-3 rounded-xl border-[0.8px] border-ink px-1 pb-3 pt-4 shadow-pop transition-[transform,box-shadow] duration-300 ease-pop sm:pt-6",
              toneBg[r.tone],
              i === active
                ? "-translate-y-1.5 shadow-[inset_0_1px_0_var(--highlight),2px_5px_0_var(--drop)]"
                : "hover:-translate-y-0.5",
            )}
          >
            <span className="text-[34px] font-extrabold leading-none sm:text-[46px]">{r.letter}</span>
            <span className="hidden text-center text-[10.5px] font-semibold leading-tight sm:block">{r.word}</span>
            {/* Share of interview time */}
            <span className="h-1.5 w-[70%] overflow-hidden rounded-full border-[0.8px] border-ink bg-sheet" aria-hidden>
              <span className="block h-full bg-ink" style={{ width: `${(r.share / 40) * 100}%` }} />
            </span>
          </button>
        ))}
      </div>

      <div id="radio-panel" role="tabpanel" className="min-h-56 rounded-xl border border-line bg-sheet p-5 shadow-card">
        <AnimatePresence mode="wait">
          <motion.div
            key={item.letter}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
              {item.letter} · about {item.share}% of the interview
            </p>
            <h3 className="mt-1 text-[19px] font-extrabold tracking-tight">{item.word}</h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-ink-2">{item.summary}</p>
            <ul className="mt-3 flex flex-col gap-1.5">
              {item.ask.map((q) => (
                <li key={q} className="flex gap-2 text-[12.5px] text-ink-2">
                  <span className="text-muted" aria-hidden>
                    →
                  </span>
                  {q}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

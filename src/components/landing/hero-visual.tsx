"use client";

import dynamic from "next/dynamic";

import { LogoMark } from "@/components/site/logo";

/** Static stand-in shown while the 3D scene downloads. */
function SceneFallback() {
  return (
    <div className="grid size-full place-items-center">
      <LogoMark className="size-24 animate-pulse opacity-60" />
    </div>
  );
}

const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: SceneFallback,
});

export function HeroVisual() {
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-line bg-paper-2 bg-grid shadow-card sm:aspect-[5/4]">
      <HeroScene />
      <div className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-2 rounded-md border-[0.8px] border-ink bg-sheet px-2 py-1 text-[11px] font-semibold shadow-pop-sm">
        <span className="size-2 rounded-full bg-rust" aria-hidden />
        request ↓ · response ↑
      </div>
    </div>
  );
}

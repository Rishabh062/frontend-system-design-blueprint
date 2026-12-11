import type { Tone } from "@/content/types";

/** Background class for each pastel tone (kept as full strings so Tailwind can see them). */
export const toneBg: Record<Tone, string> = {
  paper: "bg-sheet",
  green: "bg-green",
  violet: "bg-violet",
  orange: "bg-orange",
  mint: "bg-mint",
  sky: "bg-sky",
  rose: "bg-rose",
};

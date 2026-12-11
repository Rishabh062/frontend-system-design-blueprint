"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { allLessons } from "@/content/course";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/lib/progress-store";

/** "Start learning" for new visitors, "Continue" for returning ones. */
export function ContinueButton({ size = "lg" }: { size?: "default" | "lg" }) {
  const lastHref = useProgress((s) => (s.hydrated ? s.lastHref : null));
  const href = lastHref ?? allLessons[0].href;

  return (
    <Button asChild size={size}>
      <Link href={href}>
        {lastHref ? "Continue learning" : "Start learning"}
        <ArrowRight />
      </Link>
    </Button>
  );
}

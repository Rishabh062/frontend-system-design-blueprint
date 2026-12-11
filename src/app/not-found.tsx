import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-6 py-28 text-center">
      <p className="text-[11px] font-bold uppercase tracking-wider text-muted">404 · cache miss</p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight">This page isn’t in any cache.</h1>
      <p className="mt-3 text-[14px] text-muted">
        Not on the CDN, not on the server. Let’s get you back to the course.
      </p>
      <Button asChild className="mt-8">
        <Link href="/learn">Open the syllabus</Link>
      </Button>
    </div>
  );
}

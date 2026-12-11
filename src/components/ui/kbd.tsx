import * as React from "react";

import { cn } from "@/lib/utils";

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex h-5 min-w-5 select-none items-center justify-center rounded border border-line-strong bg-card px-1 font-mono text-[10.5px] font-semibold text-muted",
        className,
      )}
      {...props}
    />
  );
}

export { Kbd };

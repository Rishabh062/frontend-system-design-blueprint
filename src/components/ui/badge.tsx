import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border-[0.8px] border-ink px-2 py-0.5 text-[11.5px] font-semibold text-ink shadow-pop-sm [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        paper: "bg-sheet",
        green: "bg-green",
        violet: "bg-violet",
        orange: "bg-orange",
        mint: "bg-mint",
        sky: "bg-sky",
        rose: "bg-rose",
      },
    },
    defaultVariants: { tone: "paper" },
  },
);

function Badge({
  className,
  tone,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span";
  return <Comp data-slot="badge" className={cn(badgeVariants({ tone }), className)} {...props} />;
}

export { Badge, badgeVariants };

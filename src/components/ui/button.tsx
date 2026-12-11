import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg text-[13px] font-semibold outline-none transition-[transform,box-shadow,background-color,color] duration-150 ease-soft disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /** The signature sticker button: ink border, hard shadow, presses down on click. */
        pop: "border-[0.8px] border-ink bg-green text-ink shadow-pop hover:-translate-y-px hover:shadow-[inset_0_1px_0_var(--highlight),2px_3.5px_0_var(--drop)] active:translate-x-[1.5px] active:translate-y-[2.5px] active:shadow-none",
        paper:
          "border-[0.8px] border-ink bg-sheet text-ink shadow-pop hover:-translate-y-px hover:bg-card active:translate-x-[1.5px] active:translate-y-[2.5px] active:shadow-none",
        outline: "border border-line-strong bg-sheet/70 text-ink-2 hover:border-ink-2 hover:bg-sheet",
        ghost: "text-ink-2 hover:bg-card-2",
        link: "h-auto px-0 text-ink underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4",
        sm: "h-8 px-3 text-xs",
        lg: "h-12 px-6 text-sm",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "pop",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };

import * as React from "react"

import { cn } from "@/presentation/lib/utils"

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "metric-figure inline-flex min-h-6 min-w-6 items-center justify-center rounded-md border border-border bg-secondary px-1.5 font-sans text-[12px] font-semibold text-foreground select-none",
        className,
      )}
      {...props}
    />
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

export { Kbd, KbdGroup }

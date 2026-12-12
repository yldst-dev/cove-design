import * as React from "react"

import { cn } from "@/presentation/lib/utils"

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      className={cn(
        "flex min-h-11 w-full items-center overflow-hidden rounded-xl border border-input bg-card text-foreground transition-colors duration-200 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 dark:bg-background/60",
        className,
      )}
      {...props}
    />
  )
}

function InputGroupAddon({
  position = "start",
  className,
  ...props
}: React.ComponentProps<"span"> & { position?: "start" | "end" }) {
  return (
    <span
      data-slot="input-group-addon"
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 self-stretch bg-secondary/55 px-3.5 text-sm font-medium text-muted-foreground select-none",
        position === "start" ? "border-r border-border" : "border-l border-border",
        className,
      )}
      {...props}
    />
  )
}

function InputGroupInput({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input-group-input"
      className={cn(
        "min-h-11 w-full min-w-0 flex-1 bg-transparent px-3.5 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  )
}

export { InputGroup, InputGroupAddon, InputGroupInput }

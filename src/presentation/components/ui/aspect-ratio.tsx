import * as React from "react"

import { cn } from "@/presentation/lib/utils"

export function AspectRatio({
  ratio = "16/9",
  className,
  children,
}: {
  ratio?: "16/9" | "4/3" | "1/1" | string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      data-slot="aspect-ratio"
      style={{ aspectRatio: ratio }}
      className={cn("relative w-full overflow-hidden rounded-2xl border border-border bg-secondary/50", className)}
    >
      {children}
    </div>
  )
}

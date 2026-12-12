import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area"
import * as React from "react"

import { cn } from "@/presentation/lib/utils"

export function ScrollArea({
  className,
  viewportClassName,
  children,
}: {
  className?: string
  viewportClassName?: string
  children: React.ReactNode
}) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn("relative overflow-hidden rounded-2xl border border-border bg-card", className)}
    >
      <ScrollAreaPrimitive.Viewport
        className={cn(
          "h-full w-full overscroll-contain outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
          viewportClassName,
        )}
      >
        <ScrollAreaPrimitive.Content>{children}</ScrollAreaPrimitive.Content>
      </ScrollAreaPrimitive.Viewport>
      <ScrollAreaPrimitive.Scrollbar
        orientation="vertical"
        className="flex w-2.5 touch-none p-0.5 transition-opacity duration-150 select-none"
      >
        <ScrollAreaPrimitive.Thumb className="w-full rounded-full bg-border hover:bg-muted-foreground/50" />
      </ScrollAreaPrimitive.Scrollbar>
    </ScrollAreaPrimitive.Root>
  )
}

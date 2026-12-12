import * as React from "react"

import { cn } from "@/presentation/lib/utils"

function ButtonGroup({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="button-group"
      className={cn(
        "inline-flex items-stretch overflow-hidden rounded-control border border-border bg-card divide-x divide-border [&>button]:rounded-none [&>button]:border-0",
        className,
      )}
      {...props}
    />
  )
}

export { ButtonGroup }

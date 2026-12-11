import { Progress as ProgressPrimitive } from "@base-ui/react/progress"

import { cn } from "@/presentation/lib/utils"

function Progress({
  className,
  value,
  tone = "default",
  ...props
}: ProgressPrimitive.Root.Props & { tone?: "default" | "danger" }) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={value}
      className={cn("w-full", className)}
      {...props}
    >
      <ProgressPrimitive.Track
        data-slot="progress-track"
        className="h-2 w-full rounded-full bg-secondary"
      >
        <ProgressPrimitive.Indicator
          data-slot="progress-indicator"
          className={cn(
            "h-full rounded-full transition-[width] duration-300 ease-out",
            tone === "danger" ? "bg-destructive" : "bg-primary",
          )}
        />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  )
}

export { Progress }

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"

import { cn } from "@/presentation/lib/utils"

function ToggleGroup<Value extends string>({
  className,
  ...props
}: ToggleGroupPrimitive.Props<Value>) {
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      className={cn(
        "inline-flex flex-wrap items-center gap-1 rounded-track border border-border bg-secondary p-1",
        className,
      )}
      {...props}
    />
  )
}

function Toggle({ className, ...props }: TogglePrimitive.Props) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(
        "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-control border border-transparent px-3.5 text-sm font-medium text-muted-foreground transition-colors duration-150 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-pressed:border-border data-pressed:bg-card data-pressed:text-foreground disabled:pointer-events-none disabled:opacity-45 [&_svg]:size-4",
        className,
      )}
      {...props}
    />
  )
}

export { Toggle, ToggleGroup }

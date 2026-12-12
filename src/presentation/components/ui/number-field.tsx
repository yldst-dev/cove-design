import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { MinusIcon, PlusIcon } from "lucide-react"

import { cn } from "@/presentation/lib/utils"

export function NumberField({
  id,
  value,
  onValueChange,
  min = 0,
  max = 999,
  step = 1,
  unit,
  ariaLabel = "수량 조절",
  className,
}: {
  id?: string
  value: number
  onValueChange: (next: number) => void
  min?: number
  max?: number
  step?: number
  unit?: string
  ariaLabel?: string
  className?: string
}) {
  return (
    <NumberFieldPrimitive.Root
      id={id}
      value={value}
      min={min}
      max={max}
      step={step}
      onValueChange={(next) => {
        if (next !== null) onValueChange(next)
      }}
      data-slot="number-field"
      className={cn("inline-flex", className)}
    >
      <NumberFieldPrimitive.Group className="inline-flex min-h-11 items-center overflow-hidden rounded-xl border border-input bg-card transition-colors duration-200 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 dark:bg-background/60">
        <NumberFieldPrimitive.Decrement
          aria-label={`${ariaLabel} 감소`}
          className="inline-flex size-11 shrink-0 items-center justify-center border-r border-border text-foreground transition-colors duration-150 hover:bg-secondary disabled:pointer-events-none disabled:opacity-40 outline-none"
        >
          <MinusIcon className="size-4" />
        </NumberFieldPrimitive.Decrement>

        <div className="inline-flex items-center px-3">
          <NumberFieldPrimitive.Input
            aria-label={ariaLabel}
            className="metric-figure w-14 bg-transparent text-center text-[15px] font-semibold text-foreground outline-none"
          />
          {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
        </div>

        <NumberFieldPrimitive.Increment
          aria-label={`${ariaLabel} 증가`}
          className="inline-flex size-11 shrink-0 items-center justify-center border-l border-border text-foreground transition-colors duration-150 hover:bg-secondary disabled:pointer-events-none disabled:opacity-40 outline-none"
        >
          <PlusIcon className="size-4" />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
}

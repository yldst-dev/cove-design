import { CheckIcon } from "lucide-react"

import type { StepperStepData } from "@/domain/ui-kit"
import { cn } from "@/presentation/lib/utils"

export function Stepper({
  steps,
  currentStep,
  onStepSelect,
  className,
}: {
  steps: readonly StepperStepData[]
  currentStep: number
  onStepSelect?: (index: number) => void
  className?: string
}) {
  return (
    <ol
      aria-label="단계별 진행 상태"
      data-slot="stepper"
      className={cn("grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4", className)}
    >
      {steps.map((step, index) => {
        const completed = index < currentStep
        const current = index === currentStep
        return (
          <li key={step.id}>
            <button
              type="button"
              onClick={() => onStepSelect?.(index)}
              aria-current={current ? "step" : undefined}
              className={cn(
                "flex min-h-24 w-full flex-col gap-2 rounded-2xl border p-4 text-left transition-colors duration-150 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                current
                  ? "border-primary bg-card"
                  : completed
                    ? "border-border bg-secondary/50 hover:bg-secondary"
                    : "border-border bg-card/55 hover:bg-secondary/40",
              )}
            >
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden
                  className={cn(
                    "metric-figure flex size-7 shrink-0 items-center justify-center rounded-control border text-[13px] font-semibold",
                    completed || current
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-secondary text-muted-foreground",
                  )}
                >
                  {completed ? <CheckIcon className="size-3.5" /> : index + 1}
                </span>
                <span className="text-[15px] font-semibold text-foreground">{step.title}</span>
              </div>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{step.summary}</p>
            </button>
          </li>
        )
      })}
    </ol>
  )
}

import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

import { cn } from "@/presentation/lib/utils"

type EmptyTone = "default" | "warning" | "danger"

const iconToneClasses: Record<EmptyTone, string> = {
  default: "border-border bg-card text-muted-foreground",
  warning: "border-warning-stroke bg-warning-surface text-warning-foreground",
  danger: "border-danger-stroke bg-danger-surface text-danger-foreground",
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  tone = "default",
  action,
  secondaryAction,
  className,
}: {
  icon: LucideIcon
  title: string
  description: string
  tone?: EmptyTone
  action?: ReactNode
  secondaryAction?: ReactNode
  className?: string
}) {
  return (
    <div
      data-slot="empty-state"
      className={cn(
        "flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border bg-secondary/25 px-6 py-10 text-center",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "flex size-12 items-center justify-center rounded-2xl border",
          iconToneClasses[tone],
        )}
      >
        <Icon className="size-5" />
      </span>
      <div className="flex max-w-md flex-col gap-1.5">
        <p className="text-base font-semibold text-foreground">{title}</p>
        <p className="text-[15px] leading-relaxed text-muted-foreground">{description}</p>
      </div>
      {(action || secondaryAction) && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {action}
          {secondaryAction}
        </div>
      )}
    </div>
  )
}

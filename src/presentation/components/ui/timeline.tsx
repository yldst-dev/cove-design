import type { TimelineItemData } from "@/domain/ui-kit"
import { cn } from "@/presentation/lib/utils"

const nodeClasses: Record<TimelineItemData["tone"], string> = {
  default: "border-primary bg-primary",
  warning: "border-warning-stroke bg-warning-foreground",
  danger: "border-danger-stroke bg-danger-foreground",
}

export function Timeline({
  items,
  className,
}: {
  items: readonly TimelineItemData[]
  className?: string
}) {
  return (
    <ol
      aria-label="활동 이력 타임라인"
      data-slot="timeline"
      className={cn("flex flex-col", className)}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1
        return (
          <li key={item.id} className="relative flex gap-4 pb-6 last:pb-0">
            {!isLast && (
              <span
                aria-hidden
                className="absolute top-5 bottom-0 left-[9px] w-px bg-border"
              />
            )}
            <span
              aria-hidden
              className={cn(
                "relative z-10 mt-1.5 size-5 shrink-0 rounded-full border-4 border-card",
                nodeClasses[item.tone],
              )}
            />
            <div className="flex min-w-0 flex-1 flex-col gap-1 rounded-2xl bg-secondary/45 px-4 py-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-base font-semibold text-foreground">{item.title}</span>
                <span className="metric-figure text-[13px] text-muted-foreground">{item.time}</span>
              </div>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

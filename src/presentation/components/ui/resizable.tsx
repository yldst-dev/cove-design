import { GripVerticalIcon } from "lucide-react"
import { useRef, useState, type ReactNode } from "react"

import { clampSplitRatio } from "@/domain/ui-kit"
import { cn } from "@/presentation/lib/utils"

export function ResizableSplit({
  left,
  right,
  initialRatio = 42,
  minRatio = 25,
  maxRatio = 75,
  ariaLabel = "좌우 분할 비율 조절",
  className,
}: {
  left: ReactNode
  right: ReactNode
  initialRatio?: number
  minRatio?: number
  maxRatio?: number
  ariaLabel?: string
  className?: string
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [ratio, setRatio] = useState(() => clampSplitRatio(initialRatio, minRatio, maxRatio))
  const [dragging, setDragging] = useState(false)

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect || rect.width <= 0) return
    const nextPercent = ((clientX - rect.left) / rect.width) * 100
    setRatio(clampSplitRatio(nextPercent, minRatio, maxRatio))
  }

  return (
    <div
      ref={containerRef}
      data-slot="resizable-split"
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl border border-border bg-card sm:flex-row",
        className,
      )}
    >
      <div
        className="min-w-0 shrink-0 p-4 sm:basis-(--split-left)"
        style={{ "--split-left": `${ratio}%` } as React.CSSProperties}
      >
        {left}
      </div>

      <button
        type="button"
        role="separator"
        aria-orientation="vertical"
        aria-label={ariaLabel}
        aria-valuemin={minRatio}
        aria-valuemax={maxRatio}
        aria-valuenow={Math.round(ratio)}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          setDragging(true)
          updateFromClientX(event.clientX)
        }}
        onPointerMove={(event) => {
          if (!dragging) return
          updateFromClientX(event.clientX)
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault()
            setRatio((prev) => clampSplitRatio(prev - 5, minRatio, maxRatio))
          } else if (event.key === "ArrowRight") {
            event.preventDefault()
            setRatio((prev) => clampSplitRatio(prev + 5, minRatio, maxRatio))
          }
        }}
        className={cn(
          "hidden w-4 shrink-0 cursor-col-resize items-center justify-center border-x border-border bg-secondary/50 text-muted-foreground transition-colors duration-150 outline-none hover:bg-secondary hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 sm:flex",
          dragging && "bg-secondary text-foreground",
        )}
      >
        <GripVerticalIcon className="size-4" />
      </button>

      <div className="min-w-0 flex-1 border-t border-border p-4 sm:border-t-0">{right}</div>
    </div>
  )
}

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useState, type ReactNode } from "react"

import { stepCarouselIndex } from "@/domain/ui-kit"
import { Button } from "@/presentation/components/ui/button"
import { panelEase } from "@/presentation/lib/motion"
import { cn } from "@/presentation/lib/utils"

export function Carousel<T extends { id: string }>({
  items,
  renderItem,
  ariaLabel = "콘텐츠 슬라이드",
  className,
}: {
  items: readonly T[]
  renderItem: (item: T, index: number) => ReactNode
  ariaLabel?: string
  className?: string
}) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  if (items.length === 0) return null

  const move = (delta: number) => {
    setDirection(delta >= 0 ? 1 : -1)
    setIndex((prev) => stepCarouselIndex(prev, delta, items.length))
  }

  const currentItem = items[index]

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      data-slot="carousel"
      className={cn("flex flex-col gap-3", className)}
    >
      <div className="overflow-hidden rounded-2xl">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentItem.id}
            initial={{ opacity: 0, x: direction * 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -18 }}
            transition={panelEase}
          >
            {renderItem(currentItem, index)}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {items.map((item, dotIdx) => {
            const active = dotIdx === index
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`${dotIdx + 1}번 슬라이드로 이동`}
                aria-pressed={active}
                onClick={() => {
                  setDirection(dotIdx >= index ? 1 : -1)
                  setIndex(dotIdx)
                }}
                className={cn(
                  "h-2.5 rounded-full transition-[width,background-color] duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  active ? "w-7 bg-primary" : "w-2.5 bg-border hover:bg-muted-foreground/60",
                )}
              />
            )
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="이전 슬라이드"
            onClick={() => move(-1)}
          >
            <ChevronLeftIcon />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="다음 슬라이드"
            onClick={() => move(1)}
          >
            <ChevronRightIcon />
          </Button>
        </div>
      </div>
    </div>
  )
}

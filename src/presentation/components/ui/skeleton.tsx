import { cn } from "@/presentation/lib/utils"

type SkeletonProps = {
  className?: string
  delay?: number
}

function Skeleton({ className, delay = 0 }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      style={delay ? { animationDelay: `${delay}s` } : undefined}
      className={cn("skeleton-shimmer rounded-xl", className)}
    />
  )
}

export { Skeleton }

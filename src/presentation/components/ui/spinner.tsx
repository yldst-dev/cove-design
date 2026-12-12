import { LoaderCircleIcon } from "lucide-react"

import { cn } from "@/presentation/lib/utils"

type SpinnerSize = "sm" | "md" | "lg"

const sizeClasses: Record<SpinnerSize, string> = {
  sm: "size-4",
  md: "size-5",
  lg: "size-7",
}

export function Spinner({
  size = "md",
  label = "불러오는 중",
  className,
}: {
  size?: SpinnerSize
  label?: string
  className?: string
}) {
  return (
    <span
      role="status"
      aria-live="polite"
      data-slot="spinner"
      className={cn("inline-flex items-center justify-center text-muted-foreground", className)}
    >
      <LoaderCircleIcon aria-hidden className={cn("animate-spin", sizeClasses[size])} />
      <span className="sr-only">{label}</span>
    </span>
  )
}

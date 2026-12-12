import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from "lucide-react"

import { buildPaginationRange } from "@/domain/ui-kit"
import { cn } from "@/presentation/lib/utils"

export function Pagination({
  page,
  totalPages,
  onPageChange,
  ariaLabel = "페이지 이동",
  className,
}: {
  page: number
  totalPages: number
  onPageChange: (nextPage: number) => void
  ariaLabel?: string
  className?: string
}) {
  const safeTotal = Math.max(1, totalPages)
  const safePage = Math.min(safeTotal, Math.max(1, page))
  const tokens = buildPaginationRange(safePage, safeTotal)

  return (
    <nav
      role="navigation"
      aria-label={ariaLabel}
      data-slot="pagination"
      className={cn("flex flex-wrap items-center justify-center gap-1.5", className)}
    >
      <button
        type="button"
        disabled={safePage <= 1}
        aria-label="이전 페이지"
        onClick={() => onPageChange(safePage - 1)}
        className="inline-flex min-h-11 items-center gap-1 rounded-control border border-border bg-card px-3.5 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-secondary disabled:pointer-events-none disabled:opacity-45 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <ChevronLeftIcon className="size-4" />
        <span>이전</span>
      </button>

      <ul className="flex flex-wrap items-center gap-1">
        {tokens.map((token, index) => {
          if (token === "ellipsis") {
            return (
              <li key={`ellipsis-${index}`} aria-hidden="true">
                <span className="flex size-11 items-center justify-center text-muted-foreground">
                  <MoreHorizontalIcon className="size-4" />
                </span>
              </li>
            )
          }
          const active = token === safePage
          return (
            <li key={token}>
              <button
                type="button"
                aria-current={active ? "page" : undefined}
                aria-label={`${token}페이지`}
                onClick={() => onPageChange(token)}
                className={cn(
                  "metric-figure inline-flex size-11 items-center justify-center rounded-control border text-sm font-medium transition-colors duration-150 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-transparent bg-transparent text-foreground hover:border-border hover:bg-secondary",
                )}
              >
                {token}
              </button>
            </li>
          )
        })}
      </ul>

      <button
        type="button"
        disabled={safePage >= safeTotal}
        aria-label="다음 페이지"
        onClick={() => onPageChange(safePage + 1)}
        className="inline-flex min-h-11 items-center gap-1 rounded-control border border-border bg-card px-3.5 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-secondary disabled:pointer-events-none disabled:opacity-45 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <span>다음</span>
        <ChevronRightIcon className="size-4" />
      </button>
    </nav>
  )
}

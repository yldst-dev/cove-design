import { CheckIcon, ChevronDownIcon, SearchIcon, XIcon } from "lucide-react"
import { useMemo, useState } from "react"

import { toggleSelection, type MultiSelectOption } from "@/domain/ui-kit"
import { Input } from "@/presentation/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/presentation/components/ui/popover"
import { cn } from "@/presentation/lib/utils"

export function MultiSelect({
  options,
  value,
  onChange,
  placeholder = "항목 선택",
  searchPlaceholder = "항목 검색",
  ariaLabel = "복수 항목 선택",
  className,
}: {
  options: readonly MultiSelectOption[]
  value: readonly string[]
  onChange: (next: string[]) => void
  placeholder?: string
  searchPlaceholder?: string
  ariaLabel?: string
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")

  const selectedOptions = useMemo(
    () => options.filter((opt) => value.includes(opt.value)),
    [options, value],
  )

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    if (!keyword) return options
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(keyword) ||
        opt.description.toLowerCase().includes(keyword),
    )
  }, [options, query])

  return (
    <div data-slot="multi-select" className={cn("flex flex-col gap-2", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <button
              type="button"
              aria-label={ariaLabel}
              className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-input bg-card px-3.5 py-2 text-left text-sm text-foreground transition-colors duration-200 outline-none hover:bg-secondary/50 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-background/60"
            />
          }
        >
          <span className={cn("truncate", selectedOptions.length === 0 && "text-muted-foreground")}>
            {selectedOptions.length === 0
              ? placeholder
              : `${selectedOptions.map((item) => item.label).join(", ")}`}
          </span>
          <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground" />
        </PopoverTrigger>

        <PopoverContent align="start" className="flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2 p-2.5">
          <div className="relative">
            <SearchIcon
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              aria-label={searchPlaceholder}
              placeholder={searchPlaceholder}
              className="pl-10"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>

          <div className="flex max-h-56 flex-col gap-1 overflow-y-auto">
            {filtered.map((option) => {
              const checked = value.includes(option.value)
              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={checked}
                  onClick={() => onChange(toggleSelection(value, option.value))}
                  className={cn(
                    "flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors duration-150 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    checked ? "bg-secondary text-foreground" : "hover:bg-secondary/60",
                  )}
                >
                  <span className="flex min-w-0 flex-col">
                    <span className="text-sm font-medium text-foreground">{option.label}</span>
                    <span className="text-[13px] text-muted-foreground">{option.description}</span>
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150",
                      checked
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-input bg-card",
                    )}
                  >
                    {checked && <CheckIcon className="size-3.5" />}
                  </span>
                </button>
              )
            })}
            {filtered.length === 0 && (
              <p className="py-5 text-center text-sm text-muted-foreground">
                일치하는 항목이 없습니다.
              </p>
            )}
          </div>
        </PopoverContent>
      </Popover>

      {selectedOptions.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {selectedOptions.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-label={`${item.label} 선택 해제`}
              onClick={() => onChange(toggleSelection(value, item.value))}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-control border border-border bg-secondary px-3 text-[13px] font-medium text-foreground transition-colors duration-150 hover:bg-card outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span>{item.label}</span>
              <XIcon className="size-3.5 text-muted-foreground" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

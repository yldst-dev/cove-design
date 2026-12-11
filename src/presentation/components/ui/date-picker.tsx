import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { useMemo, useState } from "react"

import {
  WEEKDAY_LABELS,
  buildMonthGrid,
  formatKoreanDate,
  parseIsoDate,
  shiftMonth,
} from "@/domain/calendar"
import { Button } from "@/presentation/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/presentation/components/ui/popover"
import { cn } from "@/presentation/lib/utils"

type DatePickerProps = {
  value: string
  onChange: (isoDate: string) => void
  ariaLabel?: string
  placeholder?: string
}

export function DatePicker({
  value,
  onChange,
  ariaLabel = "날짜 선택",
  placeholder = "날짜 선택",
}: DatePickerProps) {
  const initial = parseIsoDate(value) ?? { year: 2026, monthIndex: 11, day: 12 }
  const [open, setOpen] = useState(false)
  const [cursor, setCursor] = useState({ year: initial.year, monthIndex: initial.monthIndex })

  const days = useMemo(
    () => buildMonthGrid(cursor.year, cursor.monthIndex),
    [cursor.year, cursor.monthIndex],
  )

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen)
    if (nextOpen) {
      const parsed = parseIsoDate(value)
      if (parsed) setCursor({ year: parsed.year, monthIndex: parsed.monthIndex })
    }
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger
        render={
          <button
            type="button"
            aria-label={ariaLabel}
            className="inline-flex min-h-11 w-full items-center justify-between gap-2.5 rounded-xl border border-input bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-colors duration-200 outline-none hover:bg-secondary/50 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-background/60"
          />
        }
      >
        <span className="inline-flex items-center gap-2 truncate">
          <CalendarIcon className="size-4 shrink-0 text-muted-foreground" />
          <span className={cn("metric-figure", !value && "text-muted-foreground")}>
            {value ? formatKoreanDate(value) : placeholder}
          </span>
        </span>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-72 p-3.5">
        <div className="flex items-center justify-between gap-2 pb-3">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="이전 달"
            onClick={() => setCursor((prev) => shiftMonth(prev.year, prev.monthIndex, -1))}
          >
            <ChevronLeftIcon />
          </Button>
          <span className="metric-figure text-sm font-semibold text-foreground">
            {cursor.year}년 {cursor.monthIndex + 1}월
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="다음 달"
            onClick={() => setCursor((prev) => shiftMonth(prev.year, prev.monthIndex, 1))}
          >
            <ChevronRightIcon />
          </Button>
        </div>

        <div className="grid grid-cols-7 gap-1 pb-1 text-center text-[13px] font-medium text-muted-foreground">
          {WEEKDAY_LABELS.map((day) => (
            <span key={day} className="py-1">
              {day}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {days.map((cell) => {
            const selected = cell.iso === value
            return (
              <button
                key={cell.iso}
                type="button"
                onClick={() => {
                  onChange(cell.iso)
                  setOpen(false)
                }}
                aria-pressed={selected}
                className={cn(
                  "metric-figure flex size-9 items-center justify-center rounded-xl text-sm transition-colors duration-150 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  selected
                    ? "bg-primary font-semibold text-primary-foreground"
                    : cell.inCurrentMonth
                      ? "text-foreground hover:bg-secondary"
                      : "text-muted-foreground/50 hover:bg-secondary/60",
                )}
              >
                {cell.day}
              </button>
            )
          })}
        </div>
      </PopoverContent>
    </Popover>
  )
}

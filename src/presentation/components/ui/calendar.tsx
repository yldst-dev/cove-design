import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { useMemo, useState } from "react"

import {
  WEEKDAY_LABELS,
  buildMonthGrid,
  buildPresetDateRange,
  formatKoreanDateRange,
  isDateInRange,
  normalizeDateRange,
  parseIsoDate,
  selectRangeDate,
  shiftMonth,
  type DateRange,
} from "@/domain/calendar"
import { Button } from "@/presentation/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/presentation/components/ui/popover"
import { cn } from "@/presentation/lib/utils"

type CalendarBaseProps = {
  className?: string
  initialMonth?: { year: number; monthIndex: number }
}

type SingleCalendarProps = CalendarBaseProps & {
  mode: "single"
  selected: string
  onSelect: (iso: string) => void
}

type RangeCalendarProps = CalendarBaseProps & {
  mode: "range"
  selected: DateRange
  onSelect: (range: DateRange) => void
}

export function Calendar(props: SingleCalendarProps | RangeCalendarProps) {
  const seed =
    props.initialMonth ??
    (props.mode === "single"
      ? parseIsoDate(props.selected)
      : parseIsoDate(props.selected.from)) ?? { year: 2026, monthIndex: 11 }
  const [cursor, setCursor] = useState({ year: seed.year, monthIndex: seed.monthIndex })

  const days = useMemo(
    () => buildMonthGrid(cursor.year, cursor.monthIndex),
    [cursor.year, cursor.monthIndex],
  )

  const normalizedRange = props.mode === "range" ? normalizeDateRange(props.selected) : null

  return (
    <div
      data-slot="calendar"
      className={cn(
        "w-full max-w-xs rounded-2xl border border-border bg-card p-3.5 text-foreground",
        props.className,
      )}
    >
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
          const isEdge =
            props.mode === "single"
              ? cell.iso === props.selected
              : cell.iso === normalizedRange?.from || cell.iso === normalizedRange?.to
          const isBetween =
            props.mode === "range" &&
            normalizedRange !== null &&
            isDateInRange(cell.iso, normalizedRange) &&
            !isEdge

          return (
            <button
              key={cell.iso}
              type="button"
              onClick={() => {
                if (props.mode === "single") {
                  props.onSelect(cell.iso)
                } else {
                  props.onSelect(selectRangeDate(props.selected, cell.iso))
                }
              }}
              aria-pressed={isEdge || isBetween}
              className={cn(
                "metric-figure flex size-9 items-center justify-center rounded-xl text-sm transition-colors duration-150 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                isEdge
                  ? "bg-primary font-semibold text-primary-foreground"
                  : isBetween
                    ? "bg-secondary font-medium text-foreground"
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
    </div>
  )
}

const rangePresets: { id: "7d" | "30d" | "month"; label: string }[] = [
  { id: "7d", label: "최근 7일" },
  { id: "30d", label: "최근 30일" },
  { id: "month", label: "이번 달" },
]

export function DateRangePicker({
  value,
  onChange,
  anchorIso = "2026-12-12",
  ariaLabel = "조회 기간 선택",
  className,
}: {
  value: DateRange
  onChange: (next: DateRange) => void
  anchorIso?: string
  ariaLabel?: string
  className?: string
}) {
  const [open, setOpen] = useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <button
            type="button"
            aria-label={ariaLabel}
            className={cn(
              "inline-flex min-h-11 w-full items-center justify-between gap-2.5 rounded-xl border border-input bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-colors duration-200 outline-none hover:bg-secondary/50 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-background/60",
              className,
            )}
          />
        }
      >
        <span className="inline-flex items-center gap-2 truncate">
          <CalendarIcon className="size-4 shrink-0 text-muted-foreground" />
          <span className="metric-figure truncate">{formatKoreanDateRange(value)}</span>
        </span>
      </PopoverTrigger>
      <PopoverContent align="start" className="flex w-auto flex-col gap-3 p-3.5">
        <div className="flex flex-wrap gap-1.5">
          {rangePresets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                onChange(buildPresetDateRange(anchorIso, preset.id))
                setOpen(false)
              }}
              className="min-h-9 rounded-control border border-border bg-secondary px-3 text-[13px] font-medium text-foreground transition-colors duration-150 hover:bg-card outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <Calendar
          mode="range"
          selected={value}
          onSelect={(next) => {
            onChange(next)
            if (next.from && next.to) setOpen(false)
          }}
          className="border-0 p-0"
        />
      </PopoverContent>
    </Popover>
  )
}

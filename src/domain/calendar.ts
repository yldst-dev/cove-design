export type CalendarDay = {
  iso: string
  day: number
  inCurrentMonth: boolean
}

export const WEEKDAY_LABELS = ["일", "월", "화", "수", "목", "금", "토"] as const

export function toIsoDate(year: number, monthIndex: number, day: number): string {
  const yyyy = String(year).padStart(4, "0")
  const mm = String(monthIndex + 1).padStart(2, "0")
  const dd = String(day).padStart(2, "0")
  return `${yyyy}-${mm}-${dd}`
}

export function parseIsoDate(iso: string): { year: number; monthIndex: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!match) return null
  const year = Number(match[1])
  const monthIndex = Number(match[2]) - 1
  const day = Number(match[3])
  const check = new Date(year, monthIndex, day)
  if (
    check.getFullYear() !== year ||
    check.getMonth() !== monthIndex ||
    check.getDate() !== day
  ) {
    return null
  }
  return { year, monthIndex, day }
}

export function shiftMonth(
  year: number,
  monthIndex: number,
  delta: number,
): { year: number; monthIndex: number } {
  const shifted = new Date(year, monthIndex + delta, 1)
  return { year: shifted.getFullYear(), monthIndex: shifted.getMonth() }
}

export function buildMonthGrid(year: number, monthIndex: number): CalendarDay[] {
  const firstDayOfWeek = new Date(year, monthIndex, 1).getDay()
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const prevMonthDays = new Date(year, monthIndex, 0).getDate()
  const prev = shiftMonth(year, monthIndex, -1)
  const next = shiftMonth(year, monthIndex, 1)

  const cells: CalendarDay[] = []

  for (let i = firstDayOfWeek - 1; i >= 0; i -= 1) {
    const day = prevMonthDays - i
    cells.push({
      iso: toIsoDate(prev.year, prev.monthIndex, day),
      day,
      inCurrentMonth: false,
    })
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({
      iso: toIsoDate(year, monthIndex, day),
      day,
      inCurrentMonth: true,
    })
  }

  let trailing = 1
  while (cells.length < 42) {
    cells.push({
      iso: toIsoDate(next.year, next.monthIndex, trailing),
      day: trailing,
      inCurrentMonth: false,
    })
    trailing += 1
  }

  return cells
}

export function formatKoreanDate(iso?: string): string {
  if (!iso) return "날짜 선택"
  const parsed = parseIsoDate(iso)
  if (!parsed) return iso
  return `${parsed.year}. ${parsed.monthIndex + 1}. ${parsed.day}.`
}

export type DateRange = {
  from: string
  to: string
}

export function normalizeDateRange(range: DateRange): DateRange {
  if (!range.from || !range.to) return range
  return range.from <= range.to ? range : { from: range.to, to: range.from }
}

export function selectRangeDate(current: DateRange, clickedIso: string): DateRange {
  if (!current.from || (current.from && current.to)) {
    return { from: clickedIso, to: "" }
  }
  return normalizeDateRange({ from: current.from, to: clickedIso })
}

export function isDateInRange(iso: string, range: DateRange): boolean {
  if (!range.from) return false
  if (!range.to) return iso === range.from
  const normalized = normalizeDateRange(range)
  return iso >= normalized.from && iso <= normalized.to
}

export function formatKoreanDateRange(range: DateRange): string {
  if (!range.from) return "기간 선택"
  if (!range.to) return `${formatKoreanDate(range.from)} ~ 종료일 선택`
  const normalized = normalizeDateRange(range)
  return `${formatKoreanDate(normalized.from)} ~ ${formatKoreanDate(normalized.to)}`
}

export function buildPresetDateRange(
  anchorIso: string,
  preset: "7d" | "30d" | "month",
): DateRange {
  const parsed = parseIsoDate(anchorIso) ?? { year: 2026, monthIndex: 11, day: 12 }
  const anchor = new Date(parsed.year, parsed.monthIndex, parsed.day)
  if (preset === "month") {
    return {
      from: toIsoDate(parsed.year, parsed.monthIndex, 1),
      to: toIsoDate(parsed.year, parsed.monthIndex, parsed.day),
    }
  }
  const daysBack = preset === "7d" ? 6 : 29
  const start = new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate() - daysBack)
  return {
    from: toIsoDate(start.getFullYear(), start.getMonth(), start.getDate()),
    to: toIsoDate(anchor.getFullYear(), anchor.getMonth(), anchor.getDate()),
  }
}

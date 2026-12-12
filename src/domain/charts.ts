export type ChartPeriod = "7d" | "30d" | "90d"

export type ChartCategory = "all" | "bar" | "curve" | "polygon" | "ratio"

export type ChartTone = "chart-1" | "chart-2" | "chart-3" | "chart-4"

export type ChartPoint2D = {
  x: number
  y: number
}

export type BarDatum = {
  label: string
  value: number
}

export type CurveSeries = {
  id: string
  label: string
  tone: ChartTone
  values: readonly number[]
}

export type RadarSeries = {
  id: string
  label: string
  tone: ChartTone
  values: readonly number[]
}

export type DonutDatum = {
  id: string
  label: string
  value: number
  tone: ChartTone
}

export type HorizontalBarDatum = {
  id: string
  label: string
  value: number
  tone: ChartTone
}

export type StackedSegment = {
  id: string
  label: string
  value: number
  tone: ChartTone
}

export type StackedBarDatum = {
  label: string
  segments: readonly StackedSegment[]
}

export type ChartPeriodSnapshot = {
  period: ChartPeriod
  label: string
  bar: {
    unit: string
    max: number
    items: readonly BarDatum[]
  }
  curve: {
    unit: string
    max: number
    labels: readonly string[]
    series: readonly CurveSeries[]
  }
  polygon: {
    max: number
    axes: readonly string[]
    series: readonly RadarSeries[]
  }
  donut: {
    unit: string
    items: readonly DonutDatum[]
  }
  horizontal: {
    unit: string
    max: number
    items: readonly HorizontalBarDatum[]
  }
  stacked: {
    unit: string
    seriesMeta: readonly { id: string; label: string; tone: ChartTone }[]
    columns: readonly StackedBarDatum[]
  }
}

export const CHART_PERIOD_LABELS: Record<ChartPeriod, string> = {
  "7d": "최근 7일",
  "30d": "최근 30일",
  "90d": "최근 90일",
}

export const CHART_SNAPSHOTS: Record<ChartPeriod, ChartPeriodSnapshot> = {
  "7d": {
    period: "7d",
    label: "최근 7일",
    bar: {
      unit: "건",
      max: 100,
      items: [
        { label: "월", value: 48 },
        { label: "화", value: 66 },
        { label: "수", value: 74 },
        { label: "목", value: 58 },
        { label: "금", value: 89 },
        { label: "토", value: 62 },
        { label: "일", value: 81 },
      ],
    },
    curve: {
      unit: "점",
      max: 100,
      labels: ["월", "화", "수", "목", "금", "토", "일"],
      series: [
        { id: "active", label: "활성 세션", tone: "chart-1", values: [42, 56, 61, 58, 79, 73, 86] },
        { id: "new", label: "신규 유입", tone: "chart-2", values: [24, 31, 38, 34, 49, 44, 57] },
      ],
    },
    polygon: {
      max: 100,
      axes: ["속도", "안정성", "접근성", "일관성", "응답성", "보안"],
      series: [
        { id: "current", label: "현재 버전", tone: "chart-1", values: [88, 92, 95, 90, 84, 91] },
        { id: "baseline", label: "이전 분기", tone: "chart-2", values: [72, 78, 74, 80, 69, 82] },
      ],
    },
    donut: {
      unit: "%",
      items: [
        { id: "web", label: "웹 콘솔", value: 46, tone: "chart-1" },
        { id: "mobile", label: "모바일 앱", value: 28, tone: "chart-2" },
        { id: "api", label: "API 연동", value: 18, tone: "chart-3" },
        { id: "webhook", label: "웹훅", value: 8, tone: "chart-4" },
      ],
    },
    horizontal: {
      unit: "%",
      max: 100,
      items: [
        { id: "kr", label: "서울 리전", value: 86, tone: "chart-1" },
        { id: "jp", label: "도쿄 리전", value: 68, tone: "chart-2" },
        { id: "sg", label: "싱가포르", value: 52, tone: "chart-3" },
        { id: "eu", label: "프랑크푸르트", value: 37, tone: "chart-4" },
      ],
    },
    stacked: {
      unit: "천 건",
      seriesMeta: [
        { id: "read", label: "조회", tone: "chart-1" },
        { id: "write", label: "쓰기", tone: "chart-2" },
        { id: "sync", label: "동기화", tone: "chart-3" },
      ],
      columns: [
        {
          label: "월",
          segments: [
            { id: "read", label: "조회", value: 32, tone: "chart-1" },
            { id: "write", label: "쓰기", value: 18, tone: "chart-2" },
            { id: "sync", label: "동기화", value: 12, tone: "chart-3" },
          ],
        },
        {
          label: "화",
          segments: [
            { id: "read", label: "조회", value: 38, tone: "chart-1" },
            { id: "write", label: "쓰기", value: 22, tone: "chart-2" },
            { id: "sync", label: "동기화", value: 15, tone: "chart-3" },
          ],
        },
        {
          label: "수",
          segments: [
            { id: "read", label: "조회", value: 44, tone: "chart-1" },
            { id: "write", label: "쓰기", value: 24, tone: "chart-2" },
            { id: "sync", label: "동기화", value: 16, tone: "chart-3" },
          ],
        },
        {
          label: "목",
          segments: [
            { id: "read", label: "조회", value: 36, tone: "chart-1" },
            { id: "write", label: "쓰기", value: 20, tone: "chart-2" },
            { id: "sync", label: "동기화", value: 14, tone: "chart-3" },
          ],
        },
        {
          label: "금",
          segments: [
            { id: "read", label: "조회", value: 51, tone: "chart-1" },
            { id: "write", label: "쓰기", value: 27, tone: "chart-2" },
            { id: "sync", label: "동기화", value: 18, tone: "chart-3" },
          ],
        },
        {
          label: "토",
          segments: [
            { id: "read", label: "조회", value: 29, tone: "chart-1" },
            { id: "write", label: "쓰기", value: 15, tone: "chart-2" },
            { id: "sync", label: "동기화", value: 11, tone: "chart-3" },
          ],
        },
      ],
    },
  },
  "30d": {
    period: "30d",
    label: "최근 30일",
    bar: {
      unit: "건",
      max: 100,
      items: [
        { label: "1주", value: 52 },
        { label: "2주", value: 64 },
        { label: "3주", value: 78 },
        { label: "4주", value: 91 },
        { label: "5주", value: 84 },
        { label: "6주", value: 71 },
        { label: "7주", value: 88 },
      ],
    },
    curve: {
      unit: "점",
      max: 100,
      labels: ["1주", "2주", "3주", "4주", "5주", "6주", "7주"],
      series: [
        { id: "active", label: "활성 세션", tone: "chart-1", values: [48, 63, 71, 84, 79, 88, 94] },
        { id: "new", label: "신규 유입", tone: "chart-2", values: [28, 39, 44, 53, 49, 60, 68] },
      ],
    },
    polygon: {
      max: 100,
      axes: ["속도", "안정성", "접근성", "일관성", "응답성", "보안"],
      series: [
        { id: "current", label: "현재 버전", tone: "chart-1", values: [92, 89, 96, 93, 90, 94] },
        { id: "baseline", label: "이전 분기", tone: "chart-2", values: [75, 81, 78, 82, 74, 84] },
      ],
    },
    donut: {
      unit: "%",
      items: [
        { id: "web", label: "웹 콘솔", value: 42, tone: "chart-1" },
        { id: "mobile", label: "모바일 앱", value: 33, tone: "chart-2" },
        { id: "api", label: "API 연동", value: 16, tone: "chart-3" },
        { id: "webhook", label: "웹훅", value: 9, tone: "chart-4" },
      ],
    },
    horizontal: {
      unit: "%",
      max: 100,
      items: [
        { id: "kr", label: "서울 리전", value: 91, tone: "chart-1" },
        { id: "jp", label: "도쿄 리전", value: 74, tone: "chart-2" },
        { id: "sg", label: "싱가포르", value: 61, tone: "chart-3" },
        { id: "eu", label: "프랑크푸르트", value: 46, tone: "chart-4" },
      ],
    },
    stacked: {
      unit: "천 건",
      seriesMeta: [
        { id: "read", label: "조회", tone: "chart-1" },
        { id: "write", label: "쓰기", tone: "chart-2" },
        { id: "sync", label: "동기화", tone: "chart-3" },
      ],
      columns: [
        {
          label: "1주",
          segments: [
            { id: "read", label: "조회", value: 38, tone: "chart-1" },
            { id: "write", label: "쓰기", value: 21, tone: "chart-2" },
            { id: "sync", label: "동기화", value: 14, tone: "chart-3" },
          ],
        },
        {
          label: "2주",
          segments: [
            { id: "read", label: "조회", value: 42, tone: "chart-1" },
            { id: "write", label: "쓰기", value: 25, tone: "chart-2" },
            { id: "sync", label: "동기화", value: 16, tone: "chart-3" },
          ],
        },
        {
          label: "3주",
          segments: [
            { id: "read", label: "조회", value: 47, tone: "chart-1" },
            { id: "write", label: "쓰기", value: 28, tone: "chart-2" },
            { id: "sync", label: "동기화", value: 18, tone: "chart-3" },
          ],
        },
        {
          label: "4주",
          segments: [
            { id: "read", label: "조회", value: 52, tone: "chart-1" },
            { id: "write", label: "쓰기", value: 31, tone: "chart-2" },
            { id: "sync", label: "동기화", value: 19, tone: "chart-3" },
          ],
        },
        {
          label: "5주",
          segments: [
            { id: "read", label: "조회", value: 45, tone: "chart-1" },
            { id: "write", label: "쓰기", value: 26, tone: "chart-2" },
            { id: "sync", label: "동기화", value: 17, tone: "chart-3" },
          ],
        },
        {
          label: "6주",
          segments: [
            { id: "read", label: "조회", value: 49, tone: "chart-1" },
            { id: "write", label: "쓰기", value: 29, tone: "chart-2" },
            { id: "sync", label: "동기화", value: 21, tone: "chart-3" },
          ],
        },
      ],
    },
  },
  "90d": {
    period: "90d",
    label: "최근 90일",
    bar: {
      unit: "건",
      max: 100,
      items: [
        { label: "6월", value: 44 },
        { label: "7월", value: 59 },
        { label: "8월", value: 68 },
        { label: "9월", value: 76 },
        { label: "10월", value: 85 },
        { label: "11월", value: 79 },
        { label: "12월", value: 95 },
      ],
    },
    curve: {
      unit: "점",
      max: 100,
      labels: ["6월", "7월", "8월", "9월", "10월", "11월", "12월"],
      series: [
        { id: "active", label: "활성 세션", tone: "chart-1", values: [39, 49, 62, 69, 77, 85, 96] },
        { id: "new", label: "신규 유입", tone: "chart-2", values: [22, 29, 36, 45, 52, 61, 74] },
      ],
    },
    polygon: {
      max: 100,
      axes: ["속도", "안정성", "접근성", "일관성", "응답성", "보안"],
      series: [
        { id: "current", label: "현재 버전", tone: "chart-1", values: [95, 94, 98, 95, 91, 96] },
        { id: "baseline", label: "이전 분기", tone: "chart-2", values: [70, 76, 72, 75, 68, 79] },
      ],
    },
    donut: {
      unit: "%",
      items: [
        { id: "web", label: "웹 콘솔", value: 38, tone: "chart-1" },
        { id: "mobile", label: "모바일 앱", value: 36, tone: "chart-2" },
        { id: "api", label: "API 연동", value: 19, tone: "chart-3" },
        { id: "webhook", label: "웹훅", value: 7, tone: "chart-4" },
      ],
    },
    horizontal: {
      unit: "%",
      max: 100,
      items: [
        { id: "kr", label: "서울 리전", value: 94, tone: "chart-1" },
        { id: "jp", label: "도쿄 리전", value: 82, tone: "chart-2" },
        { id: "sg", label: "싱가포르", value: 69, tone: "chart-3" },
        { id: "eu", label: "프랑크푸르트", value: 54, tone: "chart-4" },
      ],
    },
    stacked: {
      unit: "천 건",
      seriesMeta: [
        { id: "read", label: "조회", tone: "chart-1" },
        { id: "write", label: "쓰기", tone: "chart-2" },
        { id: "sync", label: "동기화", tone: "chart-3" },
      ],
      columns: [
        {
          label: "7월",
          segments: [
            { id: "read", label: "조회", value: 34, tone: "chart-1" },
            { id: "write", label: "쓰기", value: 18, tone: "chart-2" },
            { id: "sync", label: "동기화", value: 12, tone: "chart-3" },
          ],
        },
        {
          label: "8월",
          segments: [
            { id: "read", label: "조회", value: 40, tone: "chart-1" },
            { id: "write", label: "쓰기", value: 23, tone: "chart-2" },
            { id: "sync", label: "동기화", value: 15, tone: "chart-3" },
          ],
        },
        {
          label: "9월",
          segments: [
            { id: "read", label: "조회", value: 45, tone: "chart-1" },
            { id: "write", label: "쓰기", value: 26, tone: "chart-2" },
            { id: "sync", label: "동기화", value: 17, tone: "chart-3" },
          ],
        },
        {
          label: "10월",
          segments: [
            { id: "read", label: "조회", value: 51, tone: "chart-1" },
            { id: "write", label: "쓰기", value: 30, tone: "chart-2" },
            { id: "sync", label: "동기화", value: 19, tone: "chart-3" },
          ],
        },
        {
          label: "11월",
          segments: [
            { id: "read", label: "조회", value: 48, tone: "chart-1" },
            { id: "write", label: "쓰기", value: 28, tone: "chart-2" },
            { id: "sync", label: "동기화", value: 21, tone: "chart-3" },
          ],
        },
        {
          label: "12월",
          segments: [
            { id: "read", label: "조회", value: 58, tone: "chart-1" },
            { id: "write", label: "쓰기", value: 34, tone: "chart-2" },
            { id: "sync", label: "동기화", value: 24, tone: "chart-3" },
          ],
        },
      ],
    },
  },
}

function roundCoord(value: number): number {
  return Math.round(value * 100) / 100
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function mapSeriesToPoints(
  values: readonly number[],
  max: number,
  bounds: { left: number; right: number; top: number; bottom: number },
): ChartPoint2D[] {
  const count = values.length
  if (count === 0) return []
  const spanX = bounds.right - bounds.left
  const spanY = bounds.bottom - bounds.top
  const safeMax = max > 0 ? max : 1
  return values.map((value, index) => {
    const ratioX = count === 1 ? 0.5 : index / (count - 1)
    const ratioY = clamp(value, 0, safeMax) / safeMax
    return {
      x: roundCoord(bounds.left + ratioX * spanX),
      y: roundCoord(bounds.bottom - ratioY * spanY),
    }
  })
}

export function buildSmoothCurvePath(points: readonly ChartPoint2D[]): string {
  const count = points.length
  if (count === 0) return ""
  if (count === 1) return `M ${points[0].x} ${points[0].y}`
  if (count === 2) return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`

  const deltas: number[] = []
  for (let i = 0; i < count - 1; i += 1) {
    const dx = points[i + 1].x - points[i].x
    deltas.push(dx === 0 ? 0 : (points[i + 1].y - points[i].y) / dx)
  }

  const tangents: number[] = Array.from({ length: count }, () => 0)
  tangents[0] = deltas[0]
  tangents[count - 1] = deltas[count - 2]

  for (let i = 1; i < count - 1; i += 1) {
    if (deltas[i - 1] * deltas[i] <= 0) {
      tangents[i] = 0
    } else {
      tangents[i] = (deltas[i - 1] + deltas[i]) / 2
    }
  }

  for (let i = 0; i < count - 1; i += 1) {
    const delta = deltas[i]
    if (delta === 0) {
      tangents[i] = 0
      tangents[i + 1] = 0
      continue
    }
    const alpha = tangents[i] / delta
    const beta = tangents[i + 1] / delta
    const normSq = alpha * alpha + beta * beta
    if (normSq > 9) {
      const scale = 3 / Math.sqrt(normSq)
      tangents[i] = scale * alpha * delta
      tangents[i + 1] = scale * beta * delta
    }
  }

  const commands = [`M ${points[0].x} ${points[0].y}`]
  for (let i = 0; i < count - 1; i += 1) {
    const p0 = points[i]
    const p1 = points[i + 1]
    const dx = p1.x - p0.x
    const cp1x = roundCoord(p0.x + dx / 3)
    const cp1y = roundCoord(p0.y + (tangents[i] * dx) / 3)
    const cp2x = roundCoord(p1.x - dx / 3)
    const cp2y = roundCoord(p1.y - (tangents[i + 1] * dx) / 3)
    commands.push(`C ${cp1x} ${cp1y} ${cp2x} ${cp2y} ${p1.x} ${p1.y}`)
  }

  return commands.join(" ")
}

export function buildSmoothAreaPath(
  points: readonly ChartPoint2D[],
  baselineY: number,
): string {
  if (points.length < 2) return ""
  const curve = buildSmoothCurvePath(points)
  const first = points[0]
  const last = points[points.length - 1]
  return `${curve} L ${last.x} ${roundCoord(baselineY)} L ${first.x} ${roundCoord(baselineY)} Z`
}

export type RadarVertex = ChartPoint2D & {
  outerX: number
  outerY: number
  labelX: number
  labelY: number
}

export function computeRadarVertices(
  values: readonly number[],
  max: number,
  options: { cx: number; cy: number; radius: number; labelOffset?: number },
): RadarVertex[] {
  const count = values.length
  if (count === 0) return []
  const safeMax = max > 0 ? max : 1
  const labelRadius = options.radius + (options.labelOffset ?? 22)

  return values.map((value, index) => {
    const angle = -Math.PI / 2 + (2 * Math.PI * index) / count
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    const r = (clamp(value, 0, safeMax) / safeMax) * options.radius
    return {
      x: roundCoord(options.cx + cos * r),
      y: roundCoord(options.cy + sin * r),
      outerX: roundCoord(options.cx + cos * options.radius),
      outerY: roundCoord(options.cy + sin * options.radius),
      labelX: roundCoord(options.cx + cos * labelRadius),
      labelY: roundCoord(options.cy + sin * labelRadius),
    }
  })
}

export function buildClosedPolygonPath(points: readonly ChartPoint2D[]): string {
  if (points.length === 0) return ""
  const [first, ...rest] = points
  const segments = rest.map((pt) => `L ${pt.x} ${pt.y}`).join(" ")
  return `M ${first.x} ${first.y} ${segments} Z`
}

export function buildRadarRingPaths(
  axisCount: number,
  levels: readonly number[],
  options: { cx: number; cy: number; radius: number },
): string[] {
  return levels.map((level) => {
    const uniform = Array.from({ length: axisCount }, () => level)
    const vertices = computeRadarVertices(uniform, 100, options)
    return buildClosedPolygonPath(vertices)
  })
}

export type ComputedDonutSegment = DonutDatum & {
  percent: number
  circumference: number
  dashLength: number
  dashOffset: number
}

export function computeDonutSegments(
  items: readonly DonutDatum[],
  radius: number,
): { total: number; segments: ComputedDonutSegment[] } {
  const circumference = roundCoord(2 * Math.PI * radius)
  const total = items.reduce((sum, item) => sum + Math.max(0, item.value), 0)
  let offset = 0

  const segments = items.map((item) => {
    const safeValue = Math.max(0, item.value)
    const ratio = total > 0 ? safeValue / total : 0
    const rawLength = circumference * ratio
    const gap = items.length > 1 ? Math.min(4, rawLength * 0.25) : 0
    const dashLength = roundCoord(Math.max(0, rawLength - gap))
    const dashOffset = roundCoord(-offset)
    offset += rawLength
    return {
      ...item,
      percent: Math.round(ratio * 100),
      circumference,
      dashLength,
      dashOffset,
    }
  })

  return { total, segments }
}

export type ComputedStackedColumn = {
  label: string
  total: number
  segments: readonly (StackedSegment & { heightPercent: number })[]
}

export function computeStackedColumns(
  columns: readonly StackedBarDatum[],
): { maxTotal: number; columns: ComputedStackedColumn[] } {
  const totals = columns.map((col) =>
    col.segments.reduce((sum, seg) => sum + Math.max(0, seg.value), 0),
  )
  const maxTotal = Math.max(1, ...totals)

  return {
    maxTotal,
    columns: columns.map((col, idx) => ({
      label: col.label,
      total: totals[idx],
      segments: col.segments.map((seg) => ({
        ...seg,
        heightPercent: roundCoord((Math.max(0, seg.value) / maxTotal) * 100),
      })),
    })),
  }
}

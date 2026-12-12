import { AnimatePresence, motion } from "motion/react"
import { useEffect, useMemo, useState } from "react"

import {
  buildClosedPolygonPath,
  buildRadarRingPaths,
  buildSmoothAreaPath,
  buildSmoothCurvePath,
  computeDonutSegments,
  computeRadarVertices,
  computeStackedColumns,
  mapSeriesToPoints,
  type BarDatum,
  type ChartTone,
  type CurveSeries,
  type DonutDatum,
  type HorizontalBarDatum,
  type RadarSeries,
  type StackedBarDatum,
} from "@/domain/charts"
import { ActionTooltip } from "@/presentation/components/ui/tooltip"
import { chartBarSpring } from "@/presentation/lib/motion"
import { cn } from "@/presentation/lib/utils"

const TONE_CSS_VAR: Record<ChartTone, string> = {
  "chart-1": "var(--chart-1)",
  "chart-2": "var(--chart-2)",
  "chart-3": "var(--chart-3)",
  "chart-4": "var(--chart-4)",
}

const TONE_BG_CLASS: Record<ChartTone, string> = {
  "chart-1": "bg-chart-1",
  "chart-2": "bg-chart-2",
  "chart-3": "bg-chart-3",
  "chart-4": "bg-chart-4",
}

function useChartReady(): boolean {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(id)
  }, [])
  return ready
}

export function ChartLegend({
  items,
  className,
}: {
  items: readonly { id: string; label: string; tone: ChartTone }[]
  className?: string
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-1.5", className)}>
      {items.map((item) => (
        <span
          key={item.id}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground"
        >
          <span
            aria-hidden
            className={cn("size-2.5 shrink-0 rounded-full", TONE_BG_CLASS[item.tone])}
          />
          <span>{item.label}</span>
        </span>
      ))}
    </div>
  )
}

export function BarChart({
  items,
  max = 100,
  unit = "",
  periodKey,
  ariaLabel = "막대 그래프",
  onActiveChange,
}: {
  items: readonly BarDatum[]
  max?: number
  unit?: string
  periodKey: string
  ariaLabel?: string
  onActiveChange?: (summary: string | null) => void
}) {
  const ready = useChartReady()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const safeMax = max > 0 ? max : 1

  const updateActive = (index: number | null) => {
    setActiveIndex(index)
    if (index === null || !items[index]) {
      onActiveChange?.(null)
    } else {
      onActiveChange?.(`${items[index].label} ${items[index].value}${unit}`)
    }
  }

  return (
    <div className="relative pt-2">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-2 bottom-7 flex flex-col justify-between"
      >
        {[100, 50, 0].map((level) => (
          <div key={level} className="border-t border-border/70" />
        ))}
      </div>

      <div
        role="list"
        aria-label={ariaLabel}
        className="relative grid items-end gap-2"
        style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
      >
        {items.map((point, index) => {
          const percent = Math.min(100, Math.max(0, (point.value / safeMax) * 100))
          const dimmed = activeIndex !== null && activeIndex !== index
          const highlighted = activeIndex === index
          return (
            <div key={index} role="listitem" className="flex flex-col items-center gap-2">
              <ActionTooltip content={`${point.label} ${point.value}${unit}`}>
                <button
                  type="button"
                  aria-label={`${point.label} ${point.value}${unit}`}
                  onMouseEnter={() => updateActive(index)}
                  onMouseLeave={() => updateActive(null)}
                  onFocus={() => updateActive(index)}
                  onBlur={() => updateActive(null)}
                  className="flex h-36 w-full items-end justify-center rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <motion.span
                    initial={{ height: "0%", opacity: 0.25 }}
                    animate={{
                      height: ready ? `${percent}%` : "0%",
                      opacity: ready ? (dimmed ? 0.35 : 1) : 0.25,
                    }}
                    transition={{
                      height: { ...chartBarSpring, delay: index * 0.045 },
                      opacity: { duration: 0.18 },
                    }}
                    className={cn(
                      "block w-full max-w-10 rounded-xl transition-colors duration-150",
                      highlighted ? "bg-chart-1" : "bg-chart-1/85",
                    )}
                  />
                </button>
              </ActionTooltip>

              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={`${periodKey}-${point.label}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, delay: index * 0.02 }}
                  className={cn(
                    "metric-figure text-[13px] transition-colors duration-150",
                    highlighted ? "font-semibold text-foreground" : "text-muted-foreground",
                  )}
                >
                  {point.label}
                </motion.span>
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function CurveChart({
  labels,
  series,
  max = 100,
  unit = "",
  periodKey,
  ariaLabel = "곡선형 그래프",
  onActiveChange,
}: {
  labels: readonly string[]
  series: readonly CurveSeries[]
  max?: number
  unit?: string
  periodKey: string
  ariaLabel?: string
  onActiveChange?: (summary: string | null) => void
}) {
  const ready = useChartReady()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const plotLeft = 34
  const plotRight = 464
  const colWidth = labels.length > 0 ? (plotRight - plotLeft) / labels.length : 0
  const bounds = {
    left: plotLeft + colWidth / 2,
    right: plotRight - colWidth / 2,
    top: 14,
    bottom: 168,
  }
  const yTicks = [max, Math.round(max / 2), 0]

  const plotted = useMemo(
    () =>
      series.map((line) => {
        const points = mapSeriesToPoints(line.values, max, bounds)
        return {
          ...line,
          points,
          curvePath: buildSmoothCurvePath(points),
          areaPath: buildSmoothAreaPath(points, bounds.bottom),
        }
      }),
    [series, max, bounds.left, bounds.right],
  )

  const updateActive = (index: number | null) => {
    setActiveIndex(index)
    if (index === null || !labels[index]) {
      onActiveChange?.(null)
      return
    }
    const parts = series.map((line) => `${line.label} ${line.values[index] ?? 0}${unit}`)
    onActiveChange?.(`${labels[index]} ${parts.join(", ")}`)
  }

  const primaryPoints = plotted[0]?.points ?? []
  const activeX = activeIndex !== null ? primaryPoints[activeIndex]?.x : null

  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <svg
          viewBox="0 0 480 184"
          role="img"
          aria-label={ariaLabel}
          className="block h-auto w-full overflow-visible"
        >
          {yTicks.map((tick, idx) => {
            const y = bounds.top + (idx / (yTicks.length - 1)) * (bounds.bottom - bounds.top)
            return (
              <g key={tick}>
                <line
                  x1={plotLeft}
                  x2={plotRight}
                  y1={y}
                  y2={y}
                  stroke="var(--border)"
                  strokeWidth={1}
                />
                <text
                  x={plotLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="var(--muted-foreground)"
                  fontSize={12}
                >
                  {tick}
                </text>
              </g>
            )
          })}

          {activeX !== undefined && activeX !== null && (
            <line
              x1={activeX}
              x2={activeX}
              y1={bounds.top}
              y2={bounds.bottom}
              stroke="var(--border)"
              strokeWidth={1.25}
              strokeDasharray="4 4"
            />
          )}

          {plotted.map((line, seriesIndex) => (
            <g key={line.id}>
              <motion.path
                d={line.areaPath}
                initial={{ opacity: 0 }}
                animate={{
                  d: line.areaPath,
                  opacity: ready ? (seriesIndex === 0 ? 0.13 : 0.09) : 0,
                }}
                transition={{ d: chartBarSpring, opacity: { duration: 0.35 } }}
                fill={TONE_CSS_VAR[line.tone]}
              />
              <motion.path
                d={line.curvePath}
                initial={{ pathLength: 0, opacity: 0.25 }}
                animate={{
                  d: line.curvePath,
                  pathLength: ready ? 1 : 0,
                  opacity: ready ? 1 : 0.25,
                }}
                transition={{
                  d: chartBarSpring,
                  pathLength: { duration: 0.72, ease: [0.22, 1, 0.36, 1], delay: seriesIndex * 0.08 },
                  opacity: { duration: 0.22 },
                }}
                fill="none"
                stroke={TONE_CSS_VAR[line.tone]}
                strokeWidth={seriesIndex === 0 ? 2.75 : 2.25}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {line.points.map((pt, pointIndex) => {
                const highlighted = activeIndex === pointIndex
                return (
                  <motion.circle
                    key={pointIndex}
                    initial={{ opacity: 0 }}
                    animate={{
                      cx: pt.x,
                      cy: pt.y,
                      r: highlighted ? 5.5 : 3.5,
                      opacity: ready ? 1 : 0,
                    }}
                    transition={{
                      cx: chartBarSpring,
                      cy: chartBarSpring,
                      r: { duration: 0.16 },
                      opacity: { duration: 0.25, delay: 0.15 + pointIndex * 0.03 },
                    }}
                    fill="var(--card)"
                    stroke={TONE_CSS_VAR[line.tone]}
                    strokeWidth={2.25}
                  />
                )
              })}
            </g>
          ))}
        </svg>

        <div
          className="absolute inset-y-0 right-[3.33%] left-[7.08%] grid"
          style={{ gridTemplateColumns: `repeat(${labels.length}, minmax(0, 1fr))` }}
        >
          {labels.map((label, index) => {
            const tooltipText = series
              .map((line) => `${line.label} ${line.values[index] ?? 0}${unit}`)
              .join(", ")
            return (
              <ActionTooltip key={index} content={`${label} ${tooltipText}`}>
                <button
                  type="button"
                  aria-label={`${label} ${tooltipText}`}
                  onMouseEnter={() => updateActive(index)}
                  onMouseLeave={() => updateActive(null)}
                  onFocus={() => updateActive(index)}
                  onBlur={() => updateActive(null)}
                  className="h-full w-full rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                />
              </ActionTooltip>
            )
          })}
        </div>
      </div>

      <div
        className="grid pr-[3.33%] pl-[7.08%]"
        style={{ gridTemplateColumns: `repeat(${labels.length}, minmax(0, 1fr))` }}
      >
        {labels.map((label, index) => (
          <AnimatePresence key={index} mode="wait" initial={false}>
            <motion.span
              key={`${periodKey}-${label}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, delay: index * 0.02 }}
              className={cn(
                "metric-figure text-center text-[13px] transition-colors duration-150",
                activeIndex === index ? "font-semibold text-foreground" : "text-muted-foreground",
              )}
            >
              {label}
            </motion.span>
          </AnimatePresence>
        ))}
      </div>

      <ChartLegend items={series} />
    </div>
  )
}

export function PolygonChart({
  axes,
  series,
  max = 100,
  ariaLabel = "다각형 그래프",
  onActiveChange,
}: {
  axes: readonly string[]
  series: readonly RadarSeries[]
  max?: number
  ariaLabel?: string
  onActiveChange?: (summary: string | null) => void
}) {
  const ready = useChartReady()
  const [activeAxis, setActiveAxis] = useState<number | null>(null)
  const config = { cx: 160, cy: 130, radius: 84, labelOffset: 24 }

  const ringPaths = useMemo(
    () => buildRadarRingPaths(axes.length, [25, 50, 75, 100], config),
    [axes.length],
  )

  const axisGuides = useMemo(
    () =>
      computeRadarVertices(
        axes.map(() => max),
        max,
        config,
      ),
    [axes, max],
  )

  const plottedSeries = useMemo(
    () =>
      series.map((item) => {
        const vertices = computeRadarVertices(item.values, max, config)
        return {
          ...item,
          vertices,
          path: buildClosedPolygonPath(vertices),
        }
      }),
    [series, max],
  )

  const updateAxis = (index: number | null) => {
    setActiveAxis(index)
    if (index === null || !axes[index]) {
      onActiveChange?.(null)
      return
    }
    const detail = series.map((item) => `${item.label} ${item.values[index] ?? 0}점`).join(", ")
    onActiveChange?.(`${axes[index]} ${detail}`)
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <svg
        viewBox="0 0 320 260"
        role="img"
        aria-label={ariaLabel}
        className="h-60 w-full max-w-[320px] overflow-visible"
      >
        {ringPaths.map((path, index) => (
          <path
            key={index}
            d={path}
            fill="none"
            stroke="var(--border)"
            strokeWidth={1}
          />
        ))}

        {axisGuides.map((guide, index) => (
          <line
            key={index}
            x1={config.cx}
            y1={config.cy}
            x2={guide.outerX}
            y2={guide.outerY}
            stroke={activeAxis === index ? "var(--foreground)" : "var(--border)"}
            strokeOpacity={activeAxis === index ? 0.5 : 1}
            strokeWidth={activeAxis === index ? 1.5 : 1}
          />
        ))}

        {[...plottedSeries].reverse().map((polygon, reverseIndex) => {
          const isPrimary = reverseIndex === plottedSeries.length - 1
          return (
            <g key={polygon.id}>
              <motion.path
                d={polygon.path}
                initial={{ opacity: 0, scale: 0.65 }}
                animate={{
                  d: polygon.path,
                  opacity: ready ? 1 : 0,
                  scale: ready ? 1 : 0.65,
                }}
                style={{ transformOrigin: `${config.cx}px ${config.cy}px` }}
                transition={{
                  d: chartBarSpring,
                  scale: { ...chartBarSpring, delay: isPrimary ? 0.06 : 0 },
                  opacity: { duration: 0.25 },
                }}
                fill={TONE_CSS_VAR[polygon.tone]}
                fillOpacity={isPrimary ? 0.16 : 0.08}
                stroke={TONE_CSS_VAR[polygon.tone]}
                strokeWidth={isPrimary ? 2.5 : 1.75}
                strokeDasharray={isPrimary ? undefined : "4 4"}
                strokeLinejoin="round"
              />
              {polygon.vertices.map((vertex, vertexIndex) => (
                <motion.circle
                  key={vertexIndex}
                  initial={{ opacity: 0 }}
                  animate={{
                    cx: vertex.x,
                    cy: vertex.y,
                    r: activeAxis === vertexIndex ? 5 : isPrimary ? 3.5 : 2.5,
                    opacity: ready ? 1 : 0,
                  }}
                  transition={{
                    cx: chartBarSpring,
                    cy: chartBarSpring,
                    r: { duration: 0.16 },
                    opacity: { duration: 0.25, delay: 0.12 },
                  }}
                  fill="var(--card)"
                  stroke={TONE_CSS_VAR[polygon.tone]}
                  strokeWidth={2}
                />
              ))}
            </g>
          )
        })}

        {axisGuides.map((guide, index) => {
          const dx = guide.labelX - config.cx
          const textAnchor = Math.abs(dx) < 8 ? "middle" : dx > 0 ? "start" : "end"
          const highlighted = activeAxis === index
          return (
            <text
              key={axes[index]}
              x={guide.labelX}
              y={guide.labelY + 4}
              textAnchor={textAnchor}
              fill={highlighted ? "var(--foreground)" : "var(--muted-foreground)"}
              fontSize={13}
              fontWeight={highlighted ? 600 : 500}
            >
              {axes[index]}
            </text>
          )
        })}
      </svg>

      <div className="flex w-full flex-col gap-3">
        <ChartLegend items={series} />
        <div
          role="list"
          aria-label="다각형 축별 점수 선택"
          className="grid w-full grid-cols-[repeat(3,minmax(0,1fr))] gap-1.5"
        >
          {axes.map((axis, index) => {
            const active = activeAxis === index
            const primaryVal = series[0]?.values[index] ?? 0
            return (
              <button
                key={axis}
                type="button"
                aria-label={`${axis} ${primaryVal}점`}
                onMouseEnter={() => updateAxis(index)}
                onMouseLeave={() => updateAxis(null)}
                onFocus={() => updateAxis(index)}
                onBlur={() => updateAxis(null)}
                className={cn(
                  "metric-figure min-h-10 rounded-xl px-2 text-center text-[13px] transition-colors duration-150 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  active
                    ? "bg-card font-semibold text-foreground"
                    : "bg-card/55 text-muted-foreground hover:bg-card hover:text-foreground",
                )}
              >
                {axis} {primaryVal}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function DonutChart({
  items,
  unit = "%",
  ariaLabel = "도넛 비율 그래프",
  onActiveChange,
}: {
  items: readonly DonutDatum[]
  unit?: string
  ariaLabel?: string
  onActiveChange?: (summary: string | null) => void
}) {
  const ready = useChartReady()
  const [activeId, setActiveId] = useState<string | null>(null)
  const radius = 64
  const { total, segments } = useMemo(() => computeDonutSegments(items, radius), [items])

  const activeSegment = activeId ? segments.find((seg) => seg.id === activeId) ?? null : null

  const updateActive = (id: string | null) => {
    setActiveId(id)
    if (!id) {
      onActiveChange?.(null)
      return
    }
    const found = segments.find((seg) => seg.id === id)
    onActiveChange?.(found ? `${found.label} ${found.percent}${unit}` : null)
  }

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
      <div className="relative flex size-44 shrink-0 items-center justify-center">
        <svg viewBox="0 0 180 180" role="img" aria-label={ariaLabel} className="size-full">
          <circle
            cx={90}
            cy={90}
            r={radius}
            fill="none"
            stroke="var(--secondary)"
            strokeWidth={20}
          />
          {segments.map((segment, index) => {
            const dimmed = activeId !== null && activeId !== segment.id
            const highlighted = activeId === segment.id
            return (
              <motion.circle
                key={segment.id}
                cx={90}
                cy={90}
                r={radius}
                transform="rotate(-90 90 90)"
                fill="none"
                stroke={TONE_CSS_VAR[segment.tone]}
                strokeWidth={highlighted ? 23 : 20}
                strokeLinecap="butt"
                initial={{
                  strokeDasharray: `0 ${segment.circumference}`,
                  strokeDashoffset: 0,
                  opacity: 0.3,
                }}
                animate={{
                  strokeDasharray: ready
                    ? `${segment.dashLength} ${segment.circumference}`
                    : `0 ${segment.circumference}`,
                  strokeDashoffset: ready ? segment.dashOffset : 0,
                  opacity: ready ? (dimmed ? 0.32 : 1) : 0.3,
                }}
                transition={{
                  strokeDasharray: { ...chartBarSpring, delay: index * 0.05 },
                  strokeDashoffset: { ...chartBarSpring, delay: index * 0.05 },
                  opacity: { duration: 0.18 },
                  strokeWidth: { duration: 0.16 },
                }}
              />
            )
          })}
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeSegment ? activeSegment.id : "total"}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className="flex flex-col items-center"
            >
              <span className="metric-figure text-2xl font-semibold text-foreground">
                {activeSegment ? `${activeSegment.percent}%` : `${total}${unit}`}
              </span>
              <span className="text-[13px] text-muted-foreground">
                {activeSegment ? activeSegment.label : "전체 분포"}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex w-full min-w-0 flex-1 flex-col gap-1.5">
        {segments.map((segment) => {
          const highlighted = activeId === segment.id
          return (
            <button
              key={segment.id}
              type="button"
              onMouseEnter={() => updateActive(segment.id)}
              onMouseLeave={() => updateActive(null)}
              onFocus={() => updateActive(segment.id)}
              onBlur={() => updateActive(null)}
              className={cn(
                "flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-3 text-left transition-colors duration-150 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                highlighted ? "bg-card text-foreground" : "hover:bg-card/70",
              )}
            >
              <span className="flex items-center gap-2.5 text-[15px] font-medium text-foreground">
                <span
                  aria-hidden
                  className={cn("size-2.5 shrink-0 rounded-full", TONE_BG_CLASS[segment.tone])}
                />
                <span>{segment.label}</span>
              </span>
              <span className="metric-figure text-[15px] font-semibold text-foreground">
                {segment.percent}%
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function HorizontalBarChart({
  items,
  max = 100,
  unit = "%",
  ariaLabel = "가로 막대 그래프",
  onActiveChange,
}: {
  items: readonly HorizontalBarDatum[]
  max?: number
  unit?: string
  ariaLabel?: string
  onActiveChange?: (summary: string | null) => void
}) {
  const ready = useChartReady()
  const [activeId, setActiveId] = useState<string | null>(null)
  const safeMax = max > 0 ? max : 1

  const updateActive = (item: HorizontalBarDatum | null) => {
    setActiveId(item ? item.id : null)
    onActiveChange?.(item ? `${item.label} ${item.value}${unit}` : null)
  }

  return (
    <div role="list" aria-label={ariaLabel} className="flex flex-col gap-2">
      {items.map((item, index) => {
        const percent = Math.min(100, Math.max(0, (item.value / safeMax) * 100))
        const dimmed = activeId !== null && activeId !== item.id
        const highlighted = activeId === item.id
        return (
          <div key={item.id} role="listitem">
            <button
              type="button"
              onMouseEnter={() => updateActive(item)}
              onMouseLeave={() => updateActive(null)}
              onFocus={() => updateActive(item)}
              onBlur={() => updateActive(null)}
              className={cn(
                "flex min-h-11 w-full flex-col gap-2 rounded-xl px-3 py-2.5 text-left transition-colors duration-150 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                highlighted ? "bg-card" : "hover:bg-card/65",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[15px] font-medium text-foreground">{item.label}</span>
                <span className="metric-figure text-[15px] font-semibold text-foreground">
                  {item.value}
                  {unit}
                </span>
              </div>
              <div className="h-3 w-full rounded-full bg-secondary">
                <motion.span
                  initial={{ width: "0%", opacity: 0.3 }}
                  animate={{
                    width: ready ? `${percent}%` : "0%",
                    opacity: ready ? (dimmed ? 0.35 : 1) : 0.3,
                  }}
                  transition={{
                    width: { ...chartBarSpring, delay: index * 0.05 },
                    opacity: { duration: 0.18 },
                  }}
                  className={cn("block h-full rounded-full", TONE_BG_CLASS[item.tone])}
                />
              </div>
            </button>
          </div>
        )
      })}
    </div>
  )
}

export function StackedBarChart({
  columns,
  seriesMeta,
  unit = "",
  periodKey,
  ariaLabel = "누적 막대 그래프",
  onActiveChange,
}: {
  columns: readonly StackedBarDatum[]
  seriesMeta: readonly { id: string; label: string; tone: ChartTone }[]
  unit?: string
  periodKey: string
  ariaLabel?: string
  onActiveChange?: (summary: string | null) => void
}) {
  const ready = useChartReady()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const computed = useMemo(() => computeStackedColumns(columns), [columns])

  const updateActive = (index: number | null) => {
    setActiveIndex(index)
    if (index === null || !computed.columns[index]) {
      onActiveChange?.(null)
      return
    }
    const col = computed.columns[index]
    const parts = col.segments.map((seg) => `${seg.label} ${seg.value}`).join(", ")
    onActiveChange?.(`${col.label} 합계 ${col.total}${unit} (${parts})`)
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="relative pt-2">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-2 bottom-7 flex flex-col justify-between"
        >
          {[0, 1, 2].map((line) => (
            <div key={line} className="border-t border-border/70" />
          ))}
        </div>

        <div
          role="list"
          aria-label={ariaLabel}
          className="relative grid items-end gap-2.5"
          style={{ gridTemplateColumns: `repeat(${computed.columns.length}, minmax(0, 1fr))` }}
        >
          {computed.columns.map((column, index) => {
            const dimmed = activeIndex !== null && activeIndex !== index
            const highlighted = activeIndex === index
            const tooltipText = column.segments
              .map((seg) => `${seg.label} ${seg.value}`)
              .join(", ")
            return (
              <div key={index} role="listitem" className="flex flex-col items-center gap-2">
                <ActionTooltip content={`${column.label} 총 ${column.total}${unit} (${tooltipText})`}>
                  <button
                    type="button"
                    aria-label={`${column.label} 총 ${column.total}${unit}`}
                    onMouseEnter={() => updateActive(index)}
                    onMouseLeave={() => updateActive(null)}
                    onFocus={() => updateActive(index)}
                    onBlur={() => updateActive(null)}
                    className="flex h-36 w-full flex-col justify-end rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <div className="mx-auto flex h-full w-full max-w-10 flex-col-reverse justify-start gap-0.5">
                      {column.segments.map((segment, segIdx) => (
                        <motion.span
                          key={segment.id}
                          initial={{ height: "0%", opacity: 0.25 }}
                          animate={{
                            height: ready ? `${segment.heightPercent}%` : "0%",
                            opacity: ready ? (dimmed ? 0.35 : 1) : 0.25,
                          }}
                          transition={{
                            height: { ...chartBarSpring, delay: index * 0.04 + segIdx * 0.025 },
                            opacity: { duration: 0.18 },
                          }}
                          className={cn(
                            "block w-full rounded-md",
                            TONE_BG_CLASS[segment.tone],
                          )}
                        />
                      ))}
                    </div>
                  </button>
                </ActionTooltip>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`${periodKey}-${column.label}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, delay: index * 0.02 }}
                    className={cn(
                      "metric-figure text-[13px] transition-colors duration-150",
                      highlighted ? "font-semibold text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {column.label}
                  </motion.span>
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>

      <ChartLegend items={seriesMeta} />
    </div>
  )
}

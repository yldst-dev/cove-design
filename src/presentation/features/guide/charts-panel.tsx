import {
  ActivityIcon,
  AlignLeftIcon,
  BarChart3Icon,
  CheckIcon,
  HexagonIcon,
  LayersIcon,
  PieChartIcon,
  type LucideIcon,
} from "lucide-react"
import { AnimatePresence, LayoutGroup, motion } from "motion/react"
import { useEffect, useState, type ReactNode } from "react"
import { toast } from "sonner"

import {
  CHART_SNAPSHOTS,
  type ChartCategory,
  type ChartPeriod,
  type ChartTone,
} from "@/domain/charts"
import { appServices } from "@/infrastructure/container"
import {
  BarChart,
  CurveChart,
  DonutChart,
  HorizontalBarChart,
  PolygonChart,
  StackedBarChart,
} from "@/presentation/components/ui/charts"
import { Card, CardContent, CardHeader, CardTitle } from "@/presentation/components/ui/card"
import { Separator } from "@/presentation/components/ui/separator"
import { pillSpring } from "@/presentation/lib/motion"
import { cn } from "@/presentation/lib/utils"

const periodOptions: { id: ChartPeriod; label: string }[] = [
  { id: "7d", label: "7일" },
  { id: "30d", label: "30일" },
  { id: "90d", label: "90일" },
]

const categoryOptions: { id: ChartCategory; label: string }[] = [
  { id: "all", label: "전체" },
  { id: "bar", label: "막대" },
  { id: "curve", label: "곡선" },
  { id: "polygon", label: "다각형" },
  { id: "ratio", label: "비율" },
]

const chartPaletteTokens: { tone: ChartTone; token: string; label: string; bgClass: string }[] = [
  { tone: "chart-1", token: "--chart-1", label: "주 지표", bgClass: "bg-chart-1" },
  { tone: "chart-2", token: "--chart-2", label: "비교 지표", bgClass: "bg-chart-2" },
  { tone: "chart-3", token: "--chart-3", label: "보조 구성", bgClass: "bg-chart-3" },
  { tone: "chart-4", token: "--chart-4", label: "강조 항목", bgClass: "bg-chart-4" },
]

function ChartSpecimenBlock({
  icon: Icon,
  title,
  description,
  readout,
  fallbackReadout,
  children,
}: {
  icon: LucideIcon
  title: string
  description: string
  readout: string | null
  fallbackReadout: string
  children: ReactNode
}) {
  return (
    <section className="flex min-w-0 flex-col gap-4 rounded-2xl bg-secondary/45 p-5">
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="flex min-w-0 items-center gap-2 text-base font-semibold text-foreground">
            <Icon className="size-4 shrink-0 text-muted-foreground" />
            <span className="truncate">{title}</span>
          </h3>

          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={readout ?? fallbackReadout}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.14 }}
              className={cn(
                "metric-figure shrink-0 rounded-md bg-card px-2.5 py-1 text-[13px]",
                readout ? "font-semibold text-foreground" : "text-muted-foreground",
              )}
            >
              {readout ?? fallbackReadout}
            </motion.span>
          </AnimatePresence>
        </div>

        <p className="text-[15px] leading-relaxed text-muted-foreground">{description}</p>
      </div>

      {children}
    </section>
  )
}

export function ChartsPanel() {
  const [period, setPeriod] = useState<ChartPeriod>("7d")
  const [category, setCategory] = useState<ChartCategory>("all")
  const [barReadout, setBarReadout] = useState<string | null>(null)
  const [curveReadout, setCurveReadout] = useState<string | null>(null)
  const [polygonReadout, setPolygonReadout] = useState<string | null>(null)
  const [donutReadout, setDonutReadout] = useState<string | null>(null)
  const [horizontalReadout, setHorizontalReadout] = useState<string | null>(null)
  const [stackedReadout, setStackedReadout] = useState<string | null>(null)
  const [copiedToken, setCopiedToken] = useState<string | null>(null)

  const snapshot = CHART_SNAPSHOTS[period]

  useEffect(() => {
    if (!copiedToken) return
    const id = window.setTimeout(() => setCopiedToken(null), 1400)
    return () => window.clearTimeout(id)
  }, [copiedToken])

  const copyToken = async (token: string) => {
    const value = `var(${token})`
    if (await appServices.clipboard.copyText(value)) {
      setCopiedToken(token)
      toast.success(`${value} 복사됨`)
      return
    }
    toast.error("토큰 복사에 실패했습니다.")
  }

  const showBar = category === "all" || category === "bar"
  const showCurve = category === "all" || category === "curve"
  const showPolygon = category === "all" || category === "polygon"
  const showRatio = category === "all" || category === "ratio"
  const singleFocused = category === "curve" || category === "polygon"

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle className="flex items-center gap-2.5">
          <BarChart3Icon className="size-5 text-muted-foreground" />
          <span>차트와 그래프</span>
        </CardTitle>

        <LayoutGroup id="charts-period">
          <div
            role="group"
            aria-label="차트 기간 선택"
            className="inline-flex items-center gap-1 rounded-track border border-border bg-secondary p-1"
          >
            {periodOptions.map((option) => {
              const active = period === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setPeriod(option.id)}
                  aria-pressed={active}
                  className={cn(
                    "relative min-h-10 rounded-control px-4 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="charts-period-pill"
                      transition={pillSpring}
                      className="absolute inset-0 rounded-control border border-border bg-card"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              )
            })}
          </div>
        </LayoutGroup>
      </CardHeader>

      <CardContent className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <LayoutGroup id="charts-category">
            <div
              role="group"
              aria-label="그래프 유형 필터"
              className="inline-flex flex-wrap items-center gap-1 rounded-track border border-border bg-secondary p-1"
            >
              {categoryOptions.map((option) => {
                const active = category === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setCategory(option.id)}
                    aria-pressed={active}
                    className={cn(
                      "relative min-h-10 rounded-control px-3.5 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                      active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="charts-category-pill"
                        transition={pillSpring}
                        className="absolute inset-0 rounded-control border border-border bg-card"
                      />
                    )}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                )
              })}
            </div>
          </LayoutGroup>

          <div className="flex flex-wrap items-center gap-1.5">
            {chartPaletteTokens.map((swatch) => {
              const copied = copiedToken === swatch.token
              return (
                <button
                  key={swatch.token}
                  type="button"
                  onClick={() => copyToken(swatch.token)}
                  aria-label={`${swatch.token} 변수 복사`}
                  className="inline-flex min-h-10 items-center gap-2 rounded-control border border-border bg-card px-3 text-[13px] font-medium text-foreground transition-colors duration-150 hover:bg-secondary outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {copied ? (
                    <CheckIcon className="size-3.5 text-foreground" />
                  ) : (
                    <span
                      aria-hidden
                      className={cn("size-2.5 rounded-full", swatch.bgClass)}
                    />
                  )}
                  <span>{swatch.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <Separator />

        <div className={cn("grid gap-5", singleFocused ? "grid-cols-1" : "lg:grid-cols-2")}>
          {showBar && (
            <ChartSpecimenBlock
              icon={BarChart3Icon}
              title="막대 그래프"
              description="기간별 수치 증감을 세로 막대 높이로 비교합니다."
              readout={barReadout}
              fallbackReadout={snapshot.label}
            >
              <BarChart
                items={snapshot.bar.items}
                max={snapshot.bar.max}
                unit={snapshot.bar.unit}
                periodKey={period}
                ariaLabel="기간별 세로 막대 그래프"
                onActiveChange={setBarReadout}
              />
            </ChartSpecimenBlock>
          )}

          {showCurve && (
            <ChartSpecimenBlock
              icon={ActivityIcon}
              title="곡선형 그래프"
              description="단조 큐빅 곡선으로 두 지표의 흐름을 부드럽게 비교합니다."
              readout={curveReadout}
              fallbackReadout={snapshot.label}
            >
              <CurveChart
                labels={snapshot.curve.labels}
                series={snapshot.curve.series}
                max={snapshot.curve.max}
                unit={snapshot.curve.unit}
                periodKey={period}
                ariaLabel="활성 세션과 신규 유입 곡선형 그래프"
                onActiveChange={setCurveReadout}
              />
            </ChartSpecimenBlock>
          )}

          {showPolygon && (
            <ChartSpecimenBlock
              icon={HexagonIcon}
              title="다각형 그래프"
              description="6개 항목의 균형과 이전 분기 대비 변화를 한눈에 봅니다."
              readout={polygonReadout}
              fallbackReadout="6개 지표 비교"
            >
              <PolygonChart
                axes={snapshot.polygon.axes}
                series={snapshot.polygon.series}
                max={snapshot.polygon.max}
                ariaLabel="6개 품질 지표 다각형 방사형 그래프"
                onActiveChange={setPolygonReadout}
              />
            </ChartSpecimenBlock>
          )}

          {showRatio && (
            <ChartSpecimenBlock
              icon={PieChartIcon}
              title="도넛 그래프"
              description="전체 합계에서 각 채널이 차지하는 비중을 보여 줍니다."
              readout={donutReadout}
              fallbackReadout="비율 합계 100%"
            >
              <DonutChart
                items={snapshot.donut.items}
                unit={snapshot.donut.unit}
                ariaLabel="유입 채널 비율 도넛 그래프"
                onActiveChange={setDonutReadout}
              />
            </ChartSpecimenBlock>
          )}

          {showBar && (
            <ChartSpecimenBlock
              icon={AlignLeftIcon}
              title="가로 막대 그래프"
              description="항목 이름이 긴 순위나 리전 점유율을 깔끔하게 정렬합니다."
              readout={horizontalReadout}
              fallbackReadout="상위 4개 리전"
            >
              <HorizontalBarChart
                items={snapshot.horizontal.items}
                max={snapshot.horizontal.max}
                unit={snapshot.horizontal.unit}
                ariaLabel="리전별 점유율 가로 막대 그래프"
                onActiveChange={setHorizontalReadout}
              />
            </ChartSpecimenBlock>
          )}

          {(showBar || showRatio) && (
            <ChartSpecimenBlock
              icon={LayersIcon}
              title="누적 막대 그래프"
              description="기간별 총량과 세부 요청 구성 비율을 동시에 비교합니다."
              readout={stackedReadout}
              fallbackReadout={`단위 ${snapshot.stacked.unit}`}
            >
              <StackedBarChart
                columns={snapshot.stacked.columns}
                seriesMeta={snapshot.stacked.seriesMeta}
                unit={snapshot.stacked.unit}
                periodKey={period}
                ariaLabel="요청 유형별 누적 막대 그래프"
                onActiveChange={setStackedReadout}
              />
            </ChartSpecimenBlock>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

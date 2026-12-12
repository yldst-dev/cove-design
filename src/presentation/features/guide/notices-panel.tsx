import {
  BellRingIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  InfoIcon,
  LayersIcon,
  MegaphoneIcon,
  OctagonXIcon,
  PlayIcon,
  TriangleAlertIcon,
  type LucideIcon,
} from "lucide-react"
import { LayoutGroup, motion } from "motion/react"
import { useEffect, useMemo, useRef, useState } from "react"
import { toast } from "sonner"

import { DEFAULT_VISIBLE_TEXT_ITEMS, sliceVisibleItems } from "@/domain/agent-spec"
import {
  NOTICE_PRESETS,
  NOTICE_SPECIMENS,
  filterNoticeSpecimens,
  type NoticeTone,
} from "@/domain/notices"
import { Alert, AlertDescription, AlertTitle } from "@/presentation/components/ui/alert"
import { Badge } from "@/presentation/components/ui/badge"
import { Button } from "@/presentation/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/presentation/components/ui/card"
import { Separator } from "@/presentation/components/ui/separator"
import { pillSpring } from "@/presentation/lib/motion"
import { cn } from "@/presentation/lib/utils"

const toneIcons: Record<NoticeTone, LucideIcon> = {
  info: InfoIcon,
  warning: TriangleAlertIcon,
  danger: OctagonXIcon,
}

const tonePreviewClasses: Record<NoticeTone, string> = {
  info: "border-border bg-popover text-popover-foreground",
  warning: "border-warning-stroke bg-warning-surface text-warning-foreground",
  danger: "border-danger-stroke bg-danger-surface text-danger-foreground",
}

const toneFilterOptions: { id: NoticeTone | "all"; label: string }[] = [
  { id: "all", label: "전체" },
  { id: "info", label: "정보" },
  { id: "warning", label: "경고" },
  { id: "danger", label: "위험" },
]

function dispatchNoticeToast(tone: NoticeTone, title: string, description?: string) {
  const options = description ? { description } : undefined
  if (tone === "warning") {
    toast.warning(title, options)
    return
  }
  if (tone === "danger") {
    toast.error(title, options)
    return
  }
  toast.info(title, options)
}

export function NoticesPanel() {
  const [toneFilter, setToneFilter] = useState<NoticeTone | "all">("all")
  const [showAllPresets, setShowAllPresets] = useState(false)
  const sequenceTimersRef = useRef<number[]>([])

  useEffect(() => {
    return () => {
      for (const timer of sequenceTimersRef.current) {
        window.clearTimeout(timer)
      }
    }
  }, [])

  const visibleSpecimens = useMemo(
    () => filterNoticeSpecimens(NOTICE_SPECIMENS, toneFilter),
    [toneFilter],
  )

  const filteredPresets = useMemo(
    () =>
      toneFilter === "all"
        ? NOTICE_PRESETS
        : NOTICE_PRESETS.filter((item) => item.tone === toneFilter),
    [toneFilter],
  )

  const visiblePresets = useMemo(
    () => sliceVisibleItems(filteredPresets, showAllPresets, DEFAULT_VISIBLE_TEXT_ITEMS),
    [filteredPresets, showAllPresets],
  )

  const triggerAllTones = () => {
    for (const timer of sequenceTimersRef.current) {
      window.clearTimeout(timer)
    }
    sequenceTimersRef.current = NOTICE_SPECIMENS.map((item, index) =>
      window.setTimeout(() => {
        dispatchNoticeToast(item.tone, item.title, item.description)
      }, index * 220),
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle className="flex items-center gap-2.5">
            <BellRingIcon className="size-5 text-muted-foreground" />
            <span>팝업과 알림</span>
          </CardTitle>

          <div className="flex flex-wrap items-center gap-2">
            <LayoutGroup id="notice-tone-filter">
              <div
                role="group"
                aria-label="알림 유형 필터"
                className="inline-flex items-center gap-1 rounded-track border border-border bg-secondary p-1"
              >
                {toneFilterOptions.map((option) => {
                  const active = toneFilter === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setToneFilter(option.id)
                        setShowAllPresets(false)
                      }}
                      aria-pressed={active}
                      className={cn(
                        "relative min-h-10 rounded-control px-3.5 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                        active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="notice-filter-pill"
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

            <Button type="button" variant="outline" size="sm" onClick={triggerAllTones}>
              <PlayIcon />
              <span>3종 모두 띄우기</span>
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-7">
        <div className="flex flex-col gap-4">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <BellRingIcon className="size-5 text-muted-foreground" />
            <span>팝업 메시지 스타일 목록</span>
          </h3>

          <div className="flex flex-col gap-4">
            {visibleSpecimens.map((item) => {
              const Icon = toneIcons[item.tone]
              return (
                <div
                  key={item.tone}
                  className="flex flex-col gap-4 rounded-2xl bg-secondary/45 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-semibold text-foreground">{item.label}</span>
                      <Badge variant={item.tone === "danger" ? "destructive" : "outline"}>
                        {item.paletteLabel}
                      </Badge>
                      <span className="rounded-md border border-border bg-card px-2 py-0.5 text-sm text-muted-foreground">
                        {item.methodLabel}
                      </span>
                    </div>

                    <Button
                      type="button"
                      variant={item.tone === "danger" ? "destructive" : "outline"}
                      size="sm"
                      onClick={() => dispatchNoticeToast(item.tone, item.title, item.description)}
                    >
                      <Icon />
                      <span>팝업 띄우기</span>
                    </Button>
                  </div>

                  <div
                    role="status"
                    className={cn(
                      "flex items-start gap-3 rounded-2xl border px-5 py-4 text-[15px]",
                      tonePreviewClasses[item.tone],
                    )}
                  >
                    <Icon className="mt-0.5 size-4 shrink-0" />
                    <div className="flex min-w-0 flex-col gap-1">
                      <span className="font-semibold">{item.title}</span>
                      <span className="text-[15px] leading-relaxed opacity-85">
                        {item.description}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[15px] leading-relaxed text-muted-foreground">
                      {item.whenToUse}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 text-sm">
                      <span className="rounded-md border border-border bg-card px-2.5 py-0.5 text-foreground">
                        {item.tokens.surface}
                      </span>
                      <span className="rounded-md border border-border bg-card px-2.5 py-0.5 text-foreground">
                        {item.tokens.foreground}
                      </span>
                      <span className="rounded-md border border-border bg-card px-2.5 py-0.5 text-foreground">
                        {item.tokens.border}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <Separator />

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <MegaphoneIcon className="size-5 text-muted-foreground" />
              <span>상황별 팝업 미리보기</span>
              <span className="metric-figure text-sm font-medium text-muted-foreground">
                {visiblePresets.length}/{filteredPresets.length}
              </span>
            </h3>

            {filteredPresets.length > DEFAULT_VISIBLE_TEXT_ITEMS && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowAllPresets((prev) => !prev)}
              >
                {showAllPresets ? (
                  <>
                    <ChevronUpIcon />
                    <span>3개만 보기</span>
                  </>
                ) : (
                  <>
                    <ChevronDownIcon />
                    <span>전체 {filteredPresets.length}개 보기</span>
                  </>
                )}
              </Button>
            )}
          </div>

          <div className="flex flex-col gap-3">
            {visiblePresets.map((preset) => {
              const Icon = toneIcons[preset.tone]
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => dispatchNoticeToast(preset.tone, preset.title, preset.description)}
                  className={cn(
                    "flex min-h-14 items-start gap-3 rounded-2xl border px-5 py-4 text-left text-[15px] transition-colors duration-150 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    tonePreviewClasses[preset.tone],
                  )}
                >
                  <Icon className="mt-0.5 size-4 shrink-0" />
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-base font-semibold">{preset.title}</span>
                    {preset.description && (
                      <span className="text-[15px] leading-relaxed opacity-85">
                        {preset.description}
                      </span>
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <Separator />

        <div className="flex flex-col gap-4">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <LayersIcon className="size-5 text-muted-foreground" />
            <span>인라인 알림 배너</span>
          </h3>

          <div className="flex flex-col gap-3.5">
            {visibleSpecimens.map((item) => {
              const Icon = toneIcons[item.tone]
              const variant =
                item.tone === "danger"
                  ? "destructive"
                  : item.tone === "warning"
                    ? "warning"
                    : "default"
              return (
                <Alert key={`alert-${item.tone}`} variant={variant}>
                  <Icon />
                  <AlertTitle>{item.alertTitle}</AlertTitle>
                  <AlertDescription>{item.alertDescription}</AlertDescription>
                </Alert>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

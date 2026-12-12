import {
  BoxIcon,
  CheckIcon,
  ClockIcon,
  HandIcon,
  Link2Icon,
  MoonIcon,
  PaletteIcon,
  RulerIcon,
  SquareIcon,
  SunIcon,
  TypeIcon,
  WindIcon,
  type LucideIcon,
} from "lucide-react"
import { AnimatePresence, LayoutGroup, motion } from "motion/react"
import { useEffect, useState } from "react"
import { toast } from "sonner"

import { DESIGN_SPEC_FACTS, TOKEN_SWATCHES, type DesignSpecKey } from "@/domain/guide"
import {
  RADIUS_PRESETS,
  buildRadiusCssSnippet,
  getRadiusPreset,
  type RadiusPresetId,
} from "@/domain/radius"
import { appServices } from "@/infrastructure/container"
import { CopyButton } from "@/presentation/components/copy-button"
import { Card, CardContent, CardHeader, CardTitle } from "@/presentation/components/ui/card"
import { Separator } from "@/presentation/components/ui/separator"
import { ActionTooltip } from "@/presentation/components/ui/tooltip"
import { pillSpring, staggerItem, staggerList } from "@/presentation/lib/motion"
import { cn } from "@/presentation/lib/utils"

const specIcons: Record<DesignSpecKey, LucideIcon> = {
  radius: BoxIcon,
  border: SquareIcon,
  touch: HandIcon,
  font: TypeIcon,
  motion: WindIcon,
}

const typeSpecimens = [
  { role: "페이지 제목", size: "30px", sample: "Cove Design Guide", textClass: "text-3xl font-semibold" },
  { role: "섹션 제목", size: "20px", sample: "토큰과 표면 기준", textClass: "text-xl font-semibold" },
  { role: "Q&A 질문", size: "16px", sample: "별도 CSS 프레임워크 설정이 필요한가요?", textClass: "text-base font-semibold" },
  { role: "본문과 설명", size: "15px", sample: "그림자 없는 무광 표면과 1px 테두리", textClass: "text-[15px] font-normal" },
] as const

export function TokensPanel({
  radiusPreset,
  onRadiusChange,
}: {
  radiusPreset: RadiusPresetId
  onRadiusChange: (next: RadiusPresetId) => void
}) {
  const [copiedToken, setCopiedToken] = useState<string | null>(null)
  const activeRadius = getRadiusPreset(radiusPreset)
  const radiusCssSnippet = buildRadiusCssSnippet(radiusPreset)
  const radiusSpecimens = [
    { label: "배지", value: activeRadius.values.md, radiusClass: "rounded-md" },
    { label: "입력창", value: activeRadius.values.xl, radiusClass: "rounded-xl" },
    { label: "내부 블록", value: activeRadius.values["2xl"], radiusClass: "rounded-2xl" },
    { label: "카드", value: activeRadius.values["3xl"], radiusClass: "rounded-3xl" },
    {
      label: "컨트롤",
      value: activeRadius.values.control === "9999px" ? "알약형" : activeRadius.values.control,
      radiusClass: "rounded-control",
    },
  ] as const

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
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2.5">
          <PaletteIcon className="size-5 text-muted-foreground" />
          <span>토큰과 표면</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <motion.div
          variants={staggerList}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 gap-2 sm:grid-cols-5"
        >
          {DESIGN_SPEC_FACTS.map((fact, index) => {
            const Icon = specIcons[fact.key]
            const metric =
              fact.key === "radius"
                ? activeRadius.id === "sharp"
                  ? "0px"
                  : `${activeRadius.values["3xl"].replace("px", "")}/${activeRadius.values["2xl"].replace("px", "")}/${activeRadius.values.xl.replace("px", "")}`
                : fact.metric
            const detail =
              fact.key === "radius" ? `${activeRadius.label} 스케일` : fact.detail
            return (
              <motion.div
                key={fact.key}
                variants={staggerItem}
                className={`flex flex-col gap-2 rounded-2xl bg-secondary/55 px-3.5 py-3 ${
                  index === DESIGN_SPEC_FACTS.length - 1 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <div className="flex items-center justify-between text-muted-foreground">
                  <Icon className="size-4" />
                  <span className="text-[13px]">{fact.term}</span>
                </div>
                <p className="metric-figure text-base font-semibold text-foreground">{metric}</p>
                <p className="text-[13px] text-muted-foreground">{detail}</p>
              </motion.div>
            )
          })}
        </motion.div>

        <Separator />

        <div className="flex flex-col gap-3.5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <SunIcon className="size-4 text-muted-foreground" />
            <span>OKLCH 팔레트</span>
          </h3>
          <motion.div
            variants={staggerList}
            initial="hidden"
            animate="visible"
            className="grid gap-3 sm:grid-cols-2"
          >
            {TOKEN_SWATCHES.map((item) => {
              const copied = copiedToken === item.token
              return (
                <ActionTooltip key={item.token} content={`var(${item.token}) 복사`}>
                  <motion.button
                    type="button"
                    variants={staggerItem}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => void copyToken(item.token)}
                    aria-label={`${item.name} ${item.token} 복사`}
                    className="flex min-w-0 items-center gap-3.5 rounded-2xl bg-secondary/40 px-3.5 py-3 text-left transition-colors duration-200 hover:bg-secondary/80 focus-visible:ring-3 focus-visible:ring-ring/50 outline-none"
                  >
                    <span
                      className={`relative flex size-10 shrink-0 items-center justify-center rounded-xl border border-border ${item.previewClass}`}
                    >
                      <AnimatePresence>
                        {copied && (
                          <motion.span
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            transition={pillSpring}
                            className="flex size-6 items-center justify-center rounded-full bg-card text-foreground"
                          >
                            <CheckIcon className="size-3.5" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-foreground">{item.name}</span>
                        <span className="truncate text-[13px] text-muted-foreground">
                          {item.token}
                        </span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[13px] text-muted-foreground">
                        <span className="metric-figure inline-flex items-center gap-1">
                          <SunIcon className="size-3.5 shrink-0" aria-label="라이트" />
                          {item.light}
                        </span>
                        <span className="metric-figure inline-flex items-center gap-1">
                          <MoonIcon className="size-3.5 shrink-0" aria-label="다크" />
                          {item.dark}
                        </span>
                      </div>
                    </div>
                  </motion.button>
                </ActionTooltip>
              )
            })}
          </motion.div>
        </div>

        <Separator />

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <TypeIcon className="size-4 text-muted-foreground" />
              <span>타이포그래피 스케일</span>
            </h3>
            <div className="flex flex-col divide-y divide-border rounded-2xl bg-secondary/40 px-4">
              {typeSpecimens.map((spec) => (
                <div key={spec.role} className="flex items-baseline justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className={`truncate text-foreground ${spec.textClass}`}>{spec.sample}</p>
                    <span className="text-[13px] text-muted-foreground">{spec.role}</span>
                  </div>
                  <span className="metric-figure shrink-0 text-[13px] font-medium text-muted-foreground">
                    {spec.size}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <RulerIcon className="size-4 text-muted-foreground" />
                <span>동심원 곡률 스케일</span>
              </h3>
              <CopyButton value={radiusCssSnippet} label="선택한 곡률 CSS 복사" />
            </div>

            <LayoutGroup id="tokens-radius-presets">
              <div
                role="group"
                aria-label="곡률 스케일 프리셋 선택"
                className="grid w-full grid-cols-5 gap-1 rounded-track border border-border bg-secondary p-1"
              >
                {RADIUS_PRESETS.map((item) => {
                  const active = item.id === radiusPreset
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onRadiusChange(item.id)}
                      aria-pressed={active}
                      className={cn(
                        "relative flex min-h-10 flex-col items-center justify-center rounded-control px-1.5 py-1 text-[13px] font-medium transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                        active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="tokens-radius-pill"
                          transition={pillSpring}
                          className="absolute inset-0 rounded-control border border-border bg-card"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </LayoutGroup>

            <div className="flex flex-col gap-3.5 rounded-2xl bg-secondary/40 p-4">
              <div className="grid grid-cols-5 gap-2.5">
                {radiusSpecimens.map((item) => (
                  <div key={item.label} className="flex flex-col items-center gap-2 text-center">
                    <span
                      aria-hidden
                      className={`size-11 border border-border bg-card transition-[border-radius] duration-200 ${item.radiusClass}`}
                    />
                    <span className="metric-figure text-[13px] font-semibold text-foreground">
                      {item.value}
                    </span>
                    <span className="text-[13px] text-muted-foreground">{item.label}</span>
                  </div>
                ))}
              </div>
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                {activeRadius.summary} 추천: {activeRadius.recommendedFor}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-secondary/45 px-4 py-3">
              <div className="flex min-w-0 items-center gap-2 text-sm text-foreground">
                <Link2Icon className="size-4 shrink-0 text-muted-foreground" />
                <code className="truncate rounded-md border border-border bg-card px-2 py-0.5 text-[13px] text-foreground">
                  https://cove.design.yldst.com/llms.txt
                </code>
              </div>
              <div className="metric-figure flex items-center gap-2 text-sm font-medium text-foreground">
                <ClockIcon className="size-4 shrink-0 text-muted-foreground" />
                <span>2026.12.13</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

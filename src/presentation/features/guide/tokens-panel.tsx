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
import { AnimatePresence, motion } from "motion/react"
import { useEffect, useState } from "react"
import { toast } from "sonner"

import { DESIGN_SPEC_FACTS, TOKEN_SWATCHES, type DesignSpecKey } from "@/domain/guide"
import { appServices } from "@/infrastructure/container"
import { Card, CardContent, CardHeader, CardTitle } from "@/presentation/components/ui/card"
import { Separator } from "@/presentation/components/ui/separator"
import { ActionTooltip } from "@/presentation/components/ui/tooltip"
import { pillSpring, staggerItem, staggerList } from "@/presentation/lib/motion"

const specIcons: Record<DesignSpecKey, LucideIcon> = {
  radius: BoxIcon,
  border: SquareIcon,
  touch: HandIcon,
  font: TypeIcon,
  motion: WindIcon,
}

const radiusSpecimens = [
  { label: "배지", value: "8px", radiusClass: "rounded-md" },
  { label: "입력창", value: "12px", radiusClass: "rounded-xl" },
  { label: "내부 블록", value: "16px", radiusClass: "rounded-2xl" },
  { label: "카드", value: "24px", radiusClass: "rounded-3xl" },
  { label: "버튼", value: "알약형", radiusClass: "rounded-full" },
] as const

const typeSpecimens = [
  { role: "페이지 제목", size: "30px", sample: "Cove Design Guide", textClass: "text-3xl font-semibold" },
  { role: "섹션 제목", size: "20px", sample: "토큰과 표면 기준", textClass: "text-xl font-semibold" },
  { role: "본문", size: "14px", sample: "그림자 없는 무광 표면과 1px 테두리", textClass: "text-sm font-normal" },
  { role: "보조 정보", size: "13px", sample: "2026.12.12 13:50", textClass: "metric-figure text-[13px] text-muted-foreground" },
] as const

export function TokensPanel() {
  const [copiedToken, setCopiedToken] = useState<string | null>(null)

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
                <p className="metric-figure text-base font-semibold text-foreground">
                  {fact.metric}
                </p>
                <p className="text-[13px] text-muted-foreground">{fact.detail}</p>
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
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <RulerIcon className="size-4 text-muted-foreground" />
              <span>동심원 곡률 스케일</span>
            </h3>
            <div className="grid grid-cols-5 gap-2.5 rounded-2xl bg-secondary/40 p-4">
              {radiusSpecimens.map((item) => (
                <div key={item.label} className="flex flex-col items-center gap-2 text-center">
                  <span
                    aria-hidden
                    className={`size-11 border border-border bg-card ${item.radiusClass}`}
                  />
                  <span className="metric-figure text-[13px] font-semibold text-foreground">
                    {item.value}
                  </span>
                  <span className="text-[13px] text-muted-foreground">{item.label}</span>
                </div>
              ))}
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
                <span>2026.12.12 13:50</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

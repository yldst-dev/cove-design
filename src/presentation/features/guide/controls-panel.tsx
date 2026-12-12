import {
  ActivityIcon,
  BellIcon,
  CheckCircle2Icon,
  CheckSquareIcon,
  CircleOffIcon,
  ClockIcon,
  CopyIcon,
  DownloadIcon,
  ExternalLinkIcon,
  EyeOffIcon,
  GaugeIcon,
  Maximize2Icon,
  MoreHorizontalIcon,
  MousePointerClickIcon,
  PlusIcon,
  RefreshCwIcon,
  RotateCwIcon,
  SendIcon,
  ShieldIcon,
  SlidersHorizontalIcon,
  TagIcon,
  TerminalIcon,
  Trash2Icon,
  TriangleAlertIcon,
  UnlinkIcon,
} from "lucide-react"
import { AnimatePresence, LayoutGroup, motion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { toast } from "sonner"

import { INSTALL_SNIPPET } from "@/domain/guide"
import { ConfirmAction } from "@/presentation/components/confirm-action"
import { CopyButton } from "@/presentation/components/copy-button"
import { Badge } from "@/presentation/components/ui/badge"
import { Button } from "@/presentation/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/presentation/components/ui/card"
import { Checkbox } from "@/presentation/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/presentation/components/ui/dropdown-menu"
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/presentation/components/ui/field"
import { Progress } from "@/presentation/components/ui/progress"
import { RadioGroup, RadioItem } from "@/presentation/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/presentation/components/ui/select"
import { Separator } from "@/presentation/components/ui/separator"
import { Slider } from "@/presentation/components/ui/slider"
import { Switch } from "@/presentation/components/ui/switch"
import { ActionTooltip } from "@/presentation/components/ui/tooltip"
import { pillSpring } from "@/presentation/lib/motion"
import { cn } from "@/presentation/lib/utils"

type DemoButtonSize = "sm" | "default" | "lg"
type UpdateInterval = "1h" | "6h" | "24h" | "manual"
type AccessRole = "viewer" | "editor" | "admin"

const sizeOptions: { id: DemoButtonSize; label: string }[] = [
  { id: "sm", label: "36px" },
  { id: "default", label: "44px" },
  { id: "lg", label: "48px" },
]

const intervalLabels: Record<UpdateInterval, string> = {
  "1h": "1시간마다",
  "6h": "6시간마다",
  "24h": "24시간마다",
  manual: "수동 확인",
}

const roleOptions: { id: AccessRole; label: string }[] = [
  { id: "viewer", label: "읽기 전용" },
  { id: "editor", label: "편집 가능" },
  { id: "admin", label: "관리자" },
]

export function ControlsPanel() {
  const [autoUpdate, setAutoUpdate] = useState(true)
  const [interval, setInterval] = useState<UpdateInterval>("6h")
  const [spinning, setSpinning] = useState(false)
  const [previewSize, setPreviewSize] = useState<DemoButtonSize>("default")
  const [alerts, setAlerts] = useState({ email: true, security: true, weekly: false })
  const [role, setRole] = useState<AccessRole>("editor")
  const [threshold, setThreshold] = useState(72)
  const snippetRef = useRef<HTMLElement>(null)
  const refreshTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (refreshTimerRef.current !== null) {
        window.clearTimeout(refreshTimerRef.current)
      }
    }
  }, [])

  const simulateRefresh = () => {
    if (spinning) return
    setSpinning(true)
    refreshTimerRef.current = window.setTimeout(() => {
      refreshTimerRef.current = null
      setSpinning(false)
      toast.success("상태를 새로 고쳤습니다.")
    }, 600)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2.5">
          <SlidersHorizontalIcon className="size-5 text-muted-foreground" />
          <span>컨트롤</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <MousePointerClickIcon className="size-4 text-muted-foreground" />
            <span>버튼과 메뉴</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => toast.success("기본 동작")}>
              <PlusIcon />
              기본
            </Button>
            <Button variant="outline" onClick={simulateRefresh} disabled={spinning}>
              <RefreshCwIcon className={spinning ? "animate-spin" : undefined} />
              새로고침
            </Button>
            <Button variant="secondary" onClick={() => toast("보조 강조")}>
              <SendIcon />
              전송
            </Button>
            <Button variant="ghost" onClick={() => toast("배경 없음")}>
              <EyeOffIcon />
              투명
            </Button>
            <Button variant="destructive" onClick={() => toast.error("위험 동작")}>
              <Trash2Icon />
              삭제
            </Button>
            <Button variant="link" onClick={() => toast("링크 동작")}>
              <ExternalLinkIcon />
              링크
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <motion.div whileTap={{ scale: 0.94 }}>
              <ActionTooltip content="새 항목 추가">
                <Button
                  size="icon"
                  aria-label="새 항목 추가"
                  onClick={() => toast.success("항목을 추가했습니다.")}
                >
                  <PlusIcon />
                </Button>
              </ActionTooltip>
            </motion.div>
            <motion.div whileTap={{ scale: 0.94 }}>
              <ActionTooltip content="새로고침">
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="새로고침"
                  onClick={simulateRefresh}
                  disabled={spinning}
                >
                  <RefreshCwIcon className={spinning ? "animate-spin" : undefined} />
                </Button>
              </ActionTooltip>
            </motion.div>
            <motion.div whileTap={{ scale: 0.94 }}>
              <ActionTooltip content="알림 확인">
                <Button
                  variant="secondary"
                  size="icon"
                  aria-label="알림 확인"
                  onClick={() => toast("새 알림이 없습니다.")}
                >
                  <BellIcon />
                </Button>
              </ActionTooltip>
            </motion.div>
            <DropdownMenu>
              <ActionTooltip content="더 보기 메뉴">
                <DropdownMenuTrigger
                  render={<Button variant="outline" size="icon" aria-label="더 보기 메뉴" />}
                >
                  <MoreHorizontalIcon />
                </DropdownMenuTrigger>
              </ActionTooltip>
              <DropdownMenuContent align="start">
                <DropdownMenuItem onClick={() => toast.success("설정을 복제했습니다.")}>
                  <CopyIcon />
                  설정 복제
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => toast("JSON으로 내보냈습니다.")}>
                  <DownloadIcon />
                  JSON 내보내기
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  destructive
                  onClick={() => toast.error("기본값으로 초기화했습니다.")}
                >
                  <Trash2Icon />
                  초기화
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <motion.div whileTap={{ scale: 0.94 }}>
              <ActionTooltip content="항목 삭제">
                <Button
                  variant="destructive"
                  size="icon"
                  aria-label="항목 삭제"
                  onClick={() => toast.error("삭제 동작")}
                >
                  <Trash2Icon />
                </Button>
              </ActionTooltip>
            </motion.div>
          </div>
        </div>

        <Separator />

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <CheckSquareIcon className="size-4 text-muted-foreground" />
              <span>체크박스</span>
            </h3>
            <div className="flex flex-col gap-3 rounded-2xl bg-secondary/45 p-4">
              {(
                [
                  { id: "email", label: "이메일 알림" },
                  { id: "security", label: "보안 경보" },
                  { id: "weekly", label: "주간 요약" },
                ] as const
              ).map((item) => (
                <label
                  key={item.id}
                  className="flex cursor-pointer items-center gap-3 text-sm text-foreground select-none"
                >
                  <Checkbox
                    checked={alerts[item.id]}
                    onCheckedChange={(checked) =>
                      setAlerts((prev) => ({ ...prev, [item.id]: checked }))
                    }
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <ShieldIcon className="size-4 text-muted-foreground" />
              <span>라디오 선택</span>
            </h3>
            <RadioGroup
              value={role}
              onValueChange={(value) => {
                if (typeof value === "string") setRole(value as AccessRole)
              }}
              className="rounded-2xl bg-secondary/45 p-4"
            >
              {roleOptions.map((option) => (
                <label
                  key={option.id}
                  className="flex cursor-pointer items-center gap-3 text-sm text-foreground select-none"
                >
                  <RadioItem value={option.id} />
                  <span>{option.label}</span>
                </label>
              ))}
            </RadioGroup>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <GaugeIcon className="size-4 text-muted-foreground" />
              <span>슬라이더와 진행률</span>
            </h3>
            <span className="metric-figure text-sm font-semibold text-foreground">
              {threshold}%
            </span>
          </div>
          <Slider
            aria-label="경보 임계값"
            min={10}
            max={100}
            step={2}
            value={threshold}
            onValueChange={(value) => {
              if (typeof value === "number") setThreshold(value)
            }}
          />
          <Progress value={threshold} tone={threshold >= 85 ? "danger" : "default"} />
        </div>

        <Separator />

        <div className="flex flex-col gap-3">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Maximize2Icon className="size-4 text-muted-foreground" />
            <span>터치 크기</span>
          </h3>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <LayoutGroup id="size-selector">
              <div
                role="group"
                aria-label="버튼 크기 선택"
                className="inline-flex items-center gap-1 rounded-track border border-border bg-secondary p-1"
              >
                {sizeOptions.map((option) => {
                  const active = previewSize === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setPreviewSize(option.id)}
                      aria-pressed={active}
                      className={cn(
                        "metric-figure relative min-h-11 rounded-control px-4 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                        active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="size-pill"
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

            <motion.div layout transition={pillSpring}>
              <Button
                size={previewSize}
                onClick={() =>
                  toast(`현재 크기 ${sizeOptions.find((o) => o.id === previewSize)?.label}`)
                }
              >
                <SendIcon />
                미리보기
              </Button>
            </motion.div>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col gap-3">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <TagIcon className="size-4 text-muted-foreground" />
            <span>상태</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            <Badge variant="default">
              <CheckCircle2Icon />
              정상
            </Badge>
            <Badge variant="secondary" className="metric-figure">
              <ActivityIcon />
              127.0.0.1:8080
            </Badge>
            <Badge variant="outline" className="metric-figure">
              <TagIcon />
              v0.1.0
            </Badge>
            <Badge variant="destructive">
              <TriangleAlertIcon />
              재인증
            </Badge>
          </div>
        </div>

        <Separator />

        <Field orientation="horizontal">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary/60 text-foreground">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={autoUpdate ? "on" : "off"}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={pillSpring}
                >
                  {autoUpdate ? (
                    <CheckCircle2Icon className="size-4" />
                  ) : (
                    <CircleOffIcon className="size-4 text-muted-foreground" />
                  )}
                </motion.span>
              </AnimatePresence>
            </span>
            <FieldContent>
              <FieldLabel htmlFor="guide-auto-update">자동 업데이트</FieldLabel>
              <FieldDescription className="metric-figure">
                {autoUpdate ? intervalLabels[interval] : "꺼짐"}
              </FieldDescription>
            </FieldContent>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-36">
              <Select<UpdateInterval>
                items={intervalLabels}
                value={interval}
                disabled={!autoUpdate}
                onValueChange={(value) => {
                  if (!value) return
                  setInterval(value)
                  toast.success(`확인 주기: ${intervalLabels[value]}`)
                }}
              >
                <SelectTrigger aria-label="업데이트 확인 주기">
                  <ClockIcon className="size-4 shrink-0 text-muted-foreground" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1h" icon={<ClockIcon className="size-4" />}>
                    1시간마다
                  </SelectItem>
                  <SelectItem value="6h" icon={<ClockIcon className="size-4" />}>
                    6시간마다
                  </SelectItem>
                  <SelectItem value="24h" icon={<ClockIcon className="size-4" />}>
                    24시간마다
                  </SelectItem>
                  <SelectItem value="manual" icon={<RefreshCwIcon className="size-4" />}>
                    수동 확인
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Switch
              id="guide-auto-update"
              checked={autoUpdate}
              onCheckedChange={(checked) => {
                setAutoUpdate(checked)
                toast.success(checked ? "자동 업데이트 켜짐" : "자동 업데이트 꺼짐")
              }}
            />
          </div>
        </Field>

        <Separator />

        <div className="flex flex-col gap-3">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <TerminalIcon className="size-4 text-muted-foreground" />
            <span>복사와 확인</span>
          </h3>
          <div className="flex items-center gap-2 rounded-2xl border border-border bg-secondary/50 px-3.5 py-2">
            <TerminalIcon className="size-4 shrink-0 text-muted-foreground" />
            <code
              ref={snippetRef}
              className="min-w-0 flex-1 overflow-x-auto text-[13px] whitespace-nowrap text-foreground select-all [scrollbar-width:none]"
            >
              {INSTALL_SNIPPET}
            </code>
            <CopyButton value={INSTALL_SNIPPET} label="명령어 복사" iconOnly selectTarget={snippetRef} />
          </div>
          <div className="flex flex-wrap gap-2">
            <ConfirmAction
              size="sm"
              label={
                <>
                  <RotateCwIcon />
                  재발급
                </>
              }
              title="토큰을 새로 발급할까요?"
              description="지금 쓰는 값은 즉시 만료되고 새 값이 한 번만 표시됩니다."
              confirmLabel="재발급"
              onConfirm={() => {
                toast.success("새 토큰을 발급했습니다.")
              }}
            />
            <ConfirmAction
              size="sm"
              destructive
              label={
                <>
                  <UnlinkIcon />
                  연결 해제
                </>
              }
              title="연결을 끊을까요?"
              description="저장된 인증 정보를 지웁니다. 다시 연결하기 전까지 요청이 거절됩니다."
              confirmLabel="연결 해제"
              onConfirm={() => {
                toast.success("연결을 끊었습니다.")
              }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

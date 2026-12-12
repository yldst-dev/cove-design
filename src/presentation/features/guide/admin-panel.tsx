import {
  ActivityIcon,
  BarChart3Icon,
  BellIcon,
  CheckCheckIcon,
  ChevronRightIcon,
  CommandIcon,
  CpuIcon,
  GaugeIcon,
  HistoryIcon,
  HomeIcon,
  KeyRoundIcon,
  LayoutDashboardIcon,
  SearchIcon,
  ShieldAlertIcon,
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  TrendingDownIcon,
  TrendingUpIcon,
  TriangleAlertIcon,
  UsersIcon,
  WalletIcon,
  XIcon,
  type LucideIcon,
} from "lucide-react"
import { AnimatePresence, LayoutGroup, motion } from "motion/react"
import { useEffect, useMemo, useState } from "react"
import { toast } from "sonner"

import {
  ADMIN_SNAPSHOTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_NOTIFICATIONS,
  evaluateQuotaStatus,
  filterAuditLogs,
  type AdminMetricKey,
  type AdminNotification,
  type AdminPeriod,
} from "@/domain/admin"
import type { GuideTabId } from "@/domain/guide"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/presentation/components/ui/alert"
import { Avatar } from "@/presentation/components/ui/avatar"
import { Badge } from "@/presentation/components/ui/badge"
import { Button } from "@/presentation/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/presentation/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/presentation/components/ui/dialog"
import { Input } from "@/presentation/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/presentation/components/ui/popover"
import { Progress } from "@/presentation/components/ui/progress"
import { Separator } from "@/presentation/components/ui/separator"
import { Slider } from "@/presentation/components/ui/slider"
import { ActionTooltip } from "@/presentation/components/ui/tooltip"
import { chartBarSpring, panelEase, pillSpring } from "@/presentation/lib/motion"
import { cn } from "@/presentation/lib/utils"

type AdminPanelProps = {
  onNavigate?: (tab: GuideTabId) => void
}

const periodOptions: { id: AdminPeriod; label: string }[] = [
  { id: "7d", label: "7일" },
  { id: "30d", label: "30일" },
  { id: "90d", label: "90일" },
]

const metricIcons: Record<AdminMetricKey, LucideIcon> = {
  users: UsersIcon,
  latency: GaugeIcon,
  uptime: ShieldCheckIcon,
  revenue: WalletIcon,
}

type CommandAction = {
  id: string
  label: string
  icon: LucideIcon
  tab?: GuideTabId
}

const commandActions: readonly CommandAction[] = [
  { id: "go-crm", label: "CRM 고객 표로 이동", icon: UsersIcon, tab: "crm" },
  { id: "go-list", label: "API 키 목록으로 이동", icon: KeyRoundIcon, tab: "list" },
  { id: "go-forms", label: "수신 주소 및 보안 설정", icon: ShieldCheckIcon, tab: "forms" },
  { id: "export-audit", label: "감사 로그 CSV 내보내기", icon: HistoryIcon },
]

export function AdminPanel({ onNavigate }: AdminPanelProps) {
  const [period, setPeriod] = useState<AdminPeriod>("7d")
  const [alertThreshold, setAlertThreshold] = useState(80)
  const [commandOpen, setCommandOpen] = useState(false)
  const [commandQuery, setCommandQuery] = useState("")
  const [notifications, setNotifications] = useState<AdminNotification[]>(() => [
    ...INITIAL_NOTIFICATIONS,
  ])
  const [onlyDangerLogs, setOnlyDangerLogs] = useState(false)
  const [showIncident, setShowIncident] = useState(true)
  const [chartReady, setChartReady] = useState(false)
  const [activeBarIndex, setActiveBarIndex] = useState<number | null>(null)

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setChartReady(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const snapshot = ADMIN_SNAPSHOTS[period]
  const activePoint = activeBarIndex !== null ? snapshot.series[activeBarIndex] : null
  const unreadCount = notifications.filter((item) => !item.read).length
  const visibleLogs = useMemo(
    () => filterAuditLogs(INITIAL_AUDIT_LOGS, onlyDangerLogs),
    [onlyDangerLogs],
  )

  const filteredCommands = useMemo(() => {
    const keyword = commandQuery.trim().toLowerCase()
    if (!keyword) return commandActions
    return commandActions.filter((item) => item.label.toLowerCase().includes(keyword))
  }, [commandQuery])

  const executeCommand = (item: CommandAction) => {
    setCommandOpen(false)
    setCommandQuery("")
    if (item.tab && onNavigate) {
      onNavigate(item.tab)
      return
    }
    toast.success(`${item.label} 실행됨`)
  }

  const markAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })))
    toast.success("모든 알림을 읽음 처리했습니다.")
  }

  return (
    <Card>
      <CardHeader className="gap-3">
        <nav
          aria-label="현재 위치"
          className="flex items-center gap-1.5 text-[13px] text-muted-foreground"
        >
          <HomeIcon className="size-3.5" />
          <ChevronRightIcon className="size-3.5" />
          <span>운영</span>
          <ChevronRightIcon className="size-3.5" />
          <span className="font-medium text-foreground">대시보드</span>
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle className="flex items-center gap-2.5">
            <LayoutDashboardIcon className="size-5 text-muted-foreground" />
            <span>어드민 대시보드</span>
          </CardTitle>

          <div className="flex flex-wrap items-center gap-2">
            <LayoutGroup id="admin-period">
              <div
                role="group"
                aria-label="조회 기간"
                className="inline-flex items-center gap-0.5 rounded-track border border-border bg-secondary p-1"
              >
                {periodOptions.map((option) => {
                  const active = period === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setPeriod(option.id)
                        setActiveBarIndex(null)
                      }}
                      aria-pressed={active}
                      className={cn(
                        "metric-figure relative min-h-9 rounded-control px-3.5 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                        active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="admin-period-pill"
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

            <Popover>
              <ActionTooltip content="알림 센터">
                <PopoverTrigger
                  render={
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label={`알림 센터 (${unreadCount}건 읽지 않음)`}
                      className="relative"
                    />
                  }
                >
                  <BellIcon />
                  {unreadCount > 0 && (
                    <span className="metric-figure absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-destructive text-[11px] font-semibold text-primary-foreground">
                      {unreadCount}
                    </span>
                  )}
                </PopoverTrigger>
              </ActionTooltip>
              <PopoverContent className="w-80">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-foreground">운영 알림</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      disabled={unreadCount === 0}
                      onClick={markAllRead}
                    >
                      <CheckCheckIcon />
                      모두 읽음
                    </Button>
                  </div>
                  <div className="flex flex-col divide-y divide-border">
                    {notifications.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          setNotifications((prev) =>
                            prev.map((entry) =>
                              entry.id === item.id ? { ...entry, read: true } : entry,
                            ),
                          )
                        }
                        className="flex items-start justify-between gap-3 py-2.5 text-left transition-colors duration-150 hover:text-foreground outline-none"
                      >
                        <span className="flex items-start gap-2 text-sm">
                          {item.danger ? (
                            <TriangleAlertIcon className="mt-0.5 size-4 shrink-0 text-destructive" />
                          ) : (
                            <ShieldCheckIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                          )}
                          <span
                            className={cn(
                              item.read ? "text-muted-foreground" : "font-medium text-foreground",
                            )}
                          >
                            {item.title}
                          </span>
                        </span>
                        <span className="metric-figure shrink-0 text-[13px] text-muted-foreground">
                          {item.time}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <Popover>
              <ActionTooltip content="임계값 설정">
                <PopoverTrigger
                  render={
                    <Button variant="outline" size="icon" aria-label="경고 임계값 설정" />
                  }
                >
                  <SlidersHorizontalIcon />
                </PopoverTrigger>
              </ActionTooltip>
              <PopoverContent>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-foreground">경고 임계값</span>
                    <span className="metric-figure text-sm font-semibold text-foreground">
                      {alertThreshold}%
                    </span>
                  </div>
                  <Slider
                    aria-label="리소스 경고 임계값"
                    min={50}
                    max={95}
                    step={5}
                    value={alertThreshold}
                    onValueChange={(value) => {
                      if (typeof value === "number") setAlertThreshold(value)
                    }}
                  />
                  <p className="text-[15px] leading-relaxed text-muted-foreground">
                    사용량이 설정치를 넘으면 리소스 막대가 경고색으로 바뀝니다.
                  </p>
                </div>
              </PopoverContent>
            </Popover>

            <ActionTooltip content="빠른 명령">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="어드민 빠른 명령 열기"
                onClick={() => setCommandOpen(true)}
              >
                <CommandIcon />
              </Button>
            </ActionTooltip>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-6">
        <AnimatePresence initial={false}>
          {showIncident && (
            <motion.div
              key="incident-banner"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={panelEase}
              className="overflow-hidden"
            >
              <Alert variant="destructive">
                <TriangleAlertIcon />
                <AlertTitle>API 월간 한도 80% 초과</AlertTitle>
                <AlertDescription>
                  요청 급증에 대비해 속도 제한이나 플랜 상향을 점검하세요.
                </AlertDescription>
                <AlertAction>
                  <ActionTooltip content="배너 닫기">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      aria-label="경고 배너 닫기"
                      onClick={() => setShowIncident(false)}
                    >
                      <XIcon />
                    </Button>
                  </ActionTooltip>
                </AlertAction>
              </Alert>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {snapshot.metrics.map((metric) => {
            const Icon = metricIcons[metric.key]
            return (
              <div
                key={metric.key}
                className="flex flex-col gap-2 rounded-2xl bg-secondary/45 px-4 py-3.5"
              >
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-[13px] font-medium">{metric.label}</span>
                  <Icon className="size-4" />
                </div>
                <p className="metric-figure text-xl font-semibold text-foreground">
                  {metric.value}
                </p>
                <span
                  className={cn(
                    "metric-figure inline-flex items-center gap-1 text-[13px] font-medium",
                    metric.positive ? "text-foreground" : "text-destructive",
                  )}
                >
                  {metric.positive ? (
                    <TrendingUpIcon className="size-3.5" />
                  ) : (
                    <TrendingDownIcon className="size-3.5" />
                  )}
                  {metric.delta}
                </span>
              </div>
            )
          })}
        </div>

        <div className="flex flex-col gap-3 rounded-2xl bg-secondary/35 p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <BarChart3Icon className="size-4 text-muted-foreground" />
              <span>트래픽 추이</span>
            </h3>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={activePoint ? `${period}-${activePoint.label}` : "range"}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.14 }}
                className={cn(
                  "metric-figure text-[13px]",
                  activePoint ? "font-medium text-foreground" : "text-muted-foreground",
                )}
              >
                {activePoint ? `${activePoint.label} ${activePoint.value}%` : "상대 지수 0~100"}
              </motion.span>
            </AnimatePresence>
          </div>
          <div
            role="list"
            aria-label="기간별 트래픽 막대 그래프"
            className="grid grid-cols-7 items-end gap-2.5 pt-2"
          >
            {snapshot.series.map((point, index) => {
              const dimmed = activeBarIndex !== null && activeBarIndex !== index
              const highlighted = activeBarIndex === index
              return (
                <div key={index} role="listitem" className="flex flex-col items-center gap-2">
                  <ActionTooltip content={`${point.label} ${point.value}%`}>
                    <button
                      type="button"
                      aria-label={`${point.label} 트래픽 지수 ${point.value}%`}
                      onMouseEnter={() => setActiveBarIndex(index)}
                      onMouseLeave={() => setActiveBarIndex(null)}
                      onFocus={() => setActiveBarIndex(index)}
                      onBlur={() => setActiveBarIndex(null)}
                      className="flex h-32 w-full items-end justify-center rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      <motion.span
                        initial={{ height: "0%", opacity: 0.2 }}
                        animate={{
                          height: chartReady ? `${point.value}%` : "0%",
                          opacity: chartReady ? 1 : 0.2,
                        }}
                        transition={{
                          height: { ...chartBarSpring, delay: index * 0.045 },
                          opacity: { duration: 0.2, delay: index * 0.045 },
                        }}
                        className={cn(
                          "block w-full max-w-11 rounded-xl transition-colors duration-150",
                          highlighted
                            ? "bg-primary"
                            : dimmed
                              ? "bg-primary/40"
                              : "bg-primary/85",
                        )}
                      />
                    </button>
                  </ActionTooltip>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={`${period}-${point.label}`}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, delay: index * 0.02 }}
                      className={cn(
                        "metric-figure text-[13px] transition-colors duration-150",
                        highlighted ? "font-medium text-foreground" : "text-muted-foreground",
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

        <Separator />

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <CpuIcon className="size-4 text-muted-foreground" />
              <span>리소스 한도</span>
            </h3>
            <div className="flex flex-col gap-4 rounded-2xl bg-secondary/35 p-4">
              {snapshot.quotas.map((quota) => {
                const status = evaluateQuotaStatus(quota.percent, alertThreshold)
                return (
                  <div key={quota.id} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="font-medium text-foreground">{quota.label}</span>
                      <span className="metric-figure inline-flex items-center gap-2 text-[13px] text-muted-foreground">
                        <span>
                          {quota.used}/{quota.limit}
                        </span>
                        {status === "warning" && <Badge variant="destructive">주의</Badge>}
                      </span>
                    </div>
                    <Progress
                      value={quota.percent}
                      tone={status === "warning" ? "danger" : "default"}
                    />
                  </div>
                )
              })}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <ActivityIcon className="size-4 text-muted-foreground" />
                <span>최근 감사 로그</span>
              </h3>
              <Button
                type="button"
                variant={onlyDangerLogs ? "destructive" : "ghost"}
                size="xs"
                onClick={() => setOnlyDangerLogs((prev) => !prev)}
              >
                <ShieldAlertIcon />
                {onlyDangerLogs ? "위험만 보기" : "전체 보기"}
              </Button>
            </div>
            <div className="flex flex-col divide-y divide-border rounded-2xl border border-border bg-card">
              {visibleLogs.map((entry) => (
                <div key={entry.id} className="flex items-center gap-3 px-4 py-3">
                  <Avatar initials={entry.initials} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                      <span>{entry.actor}</span>
                      <span className="text-muted-foreground">{entry.action}</span>
                    </div>
                    <code className="text-[13px] text-muted-foreground">{entry.target}</code>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {entry.danger && <ShieldAlertIcon className="size-4 text-destructive" />}
                    <span className="metric-figure text-[13px] text-muted-foreground">
                      {entry.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>

      <Dialog open={commandOpen} onOpenChange={setCommandOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>빠른 명령</DialogTitle>
            <DialogDescription>주요 어드민 화면과 작업을 바로 실행합니다.</DialogDescription>
          </DialogHeader>
          <div className="relative">
            <SearchIcon
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              aria-label="어드민 명령 검색"
              className="pl-10"
              placeholder="작업 이름 입력"
              value={commandQuery}
              onChange={(event) => setCommandQuery(event.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1">
            {filteredCommands.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => executeCommand(item)}
                  className="flex min-h-11 items-center gap-3 rounded-xl px-3.5 py-2 text-left text-sm font-medium text-foreground transition-colors duration-150 hover:bg-secondary outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <Icon className="size-4 text-muted-foreground" />
                  <span>{item.label}</span>
                </button>
              )
            })}
            {filteredCommands.length === 0 && (
              <p className="py-6 text-center text-sm text-muted-foreground">
                일치하는 명령이 없습니다.
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  )
}

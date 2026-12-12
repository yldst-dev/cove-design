import {
  BarChart3Icon,
  BellRingIcon,
  BotIcon,
  CheckIcon,
  Columns2Icon,
  CommandIcon,
  CompassIcon,
  GlobeIcon,
  KeyRoundIcon,
  LayersIcon,
  LayoutDashboardIcon,
  LockKeyholeIcon,
  MonitorIcon,
  MoonIcon,
  SettingsIcon,
  SlidersHorizontalIcon,
  SquareRoundCornerIcon,
  SunIcon,
  TextCursorInputIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react"
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from "motion/react"
import { Suspense, lazy, useEffect, useMemo, useState } from "react"

import type { GuideTabId } from "@/domain/guide"
import { RADIUS_PRESETS, getRadiusPreset } from "@/domain/radius"
import type { ColorSchemeMode } from "@/domain/theme"
import { Button } from "@/presentation/components/ui/button"
import { CommandDialog, type CommandActionGroup } from "@/presentation/components/ui/command"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/presentation/components/ui/dropdown-menu"
import { Skeleton } from "@/presentation/components/ui/skeleton"
import { Toaster } from "@/presentation/components/ui/sonner"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/presentation/components/ui/tabs"
import { ActionTooltip, TooltipProvider } from "@/presentation/components/ui/tooltip"
import { TokensPanel } from "@/presentation/features/guide/tokens-panel"
import { useApiKeys } from "@/presentation/hooks/use-api-keys"
import { useColorScheme } from "@/presentation/hooks/use-color-scheme"
import { useGuideTab } from "@/presentation/hooks/use-guide-tab"
import { useMediaQuery } from "@/presentation/hooks/use-media-query"
import { useRadiusPreset } from "@/presentation/hooks/use-radius-preset"
import { panelEase, pillSpring } from "@/presentation/lib/motion"
import { cn } from "@/presentation/lib/utils"

const ControlsPanel = lazy(() =>
  import("@/presentation/features/guide/controls-panel").then((mod) => ({
    default: mod.ControlsPanel,
  })),
)
const LayoutPanel = lazy(() =>
  import("@/presentation/features/guide/layout-panel").then((mod) => ({
    default: mod.LayoutPanel,
  })),
)
const NavigationPanel = lazy(() =>
  import("@/presentation/features/guide/navigation-panel").then((mod) => ({
    default: mod.NavigationPanel,
  })),
)
const NoticesPanel = lazy(() =>
  import("@/presentation/features/guide/notices-panel").then((mod) => ({
    default: mod.NoticesPanel,
  })),
)
const ChartsPanel = lazy(() =>
  import("@/presentation/features/guide/charts-panel").then((mod) => ({
    default: mod.ChartsPanel,
  })),
)
const FormsPanel = lazy(() =>
  import("@/presentation/features/guide/forms-panel").then((mod) => ({
    default: mod.FormsPanel,
  })),
)
const ListPanel = lazy(() =>
  import("@/presentation/features/guide/list-panel").then((mod) => ({
    default: mod.ListPanel,
  })),
)
const CrmPanel = lazy(() =>
  import("@/presentation/features/guide/crm-panel").then((mod) => ({
    default: mod.CrmPanel,
  })),
)
const AdminPanel = lazy(() =>
  import("@/presentation/features/guide/admin-panel").then((mod) => ({
    default: mod.AdminPanel,
  })),
)
const SettingsPanel = lazy(() =>
  import("@/presentation/features/guide/settings-panel").then((mod) => ({
    default: mod.SettingsPanel,
  })),
)
const LandingPanel = lazy(() =>
  import("@/presentation/features/guide/landing-panel").then((mod) => ({
    default: mod.LandingPanel,
  })),
)
const AuthPreviewPanel = lazy(() =>
  import("@/presentation/features/guide/auth-preview-panel").then((mod) => ({
    default: mod.AuthPreviewPanel,
  })),
)
const AgentPanel = lazy(() =>
  import("@/presentation/features/guide/agent-panel").then((mod) => ({
    default: mod.AgentPanel,
  })),
)

const themeOptions: { id: ColorSchemeMode; label: string; icon: LucideIcon }[] = [
  { id: "system", label: "시스템 테마", icon: MonitorIcon },
  { id: "light", label: "라이트 모드", icon: SunIcon },
  { id: "dark", label: "다크 모드", icon: MoonIcon },
]

function PanelFallback() {
  return (
    <div className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-6">
      <Skeleton className="h-7 w-40" />
      <Skeleton className="h-28 w-full" delay={0.12} />
      <Skeleton className="h-44 w-full" delay={0.24} />
    </div>
  )
}

export default function App() {
  const { mode, resolved, setMode } = useColorScheme()
  const { preset: radiusPreset, setPreset: setRadiusPreset } = useRadiusPreset()
  const { tab, selectTab } = useGuideTab()
  const apiKeys = useApiKeys()
  const wide = useMediaQuery("(min-width: 768px)")
  const [paletteOpen, setPaletteOpen] = useState(false)
  const activeRadius = getRadiusPreset(radiusPreset)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const tabs: { id: GuideTabId; label: string; icon: LucideIcon; count?: number }[] = [
    { id: "tokens", label: "토큰", icon: LayersIcon },
    { id: "controls", label: "컨트롤", icon: SlidersHorizontalIcon },
    { id: "layout", label: "레이아웃", icon: Columns2Icon },
    { id: "navigation", label: "탐색", icon: CompassIcon },
    { id: "notices", label: "알림", icon: BellRingIcon },
    { id: "charts", label: "차트", icon: BarChart3Icon },
    { id: "forms", label: "폼", icon: TextCursorInputIcon },
    { id: "list", label: "목록", icon: KeyRoundIcon, count: apiKeys.active.length },
    { id: "crm", label: "CRM", icon: UsersIcon },
    { id: "admin", label: "어드민", icon: LayoutDashboardIcon },
    { id: "settings", label: "설정", icon: SettingsIcon },
    { id: "landing", label: "홈", icon: GlobeIcon },
    { id: "auth", label: "인증", icon: LockKeyholeIcon },
    { id: "agent", label: "에이전트", icon: BotIcon },
  ]

  const commandGroups: CommandActionGroup[] = useMemo(
    () => [
      {
        heading: "화면 이동",
        items: tabs.map((item) => ({
          id: `tab-${item.id}`,
          label: `${item.label} 화면으로 이동`,
          icon: item.icon,
          onSelect: () => {
            selectTab(item.id)
            setPaletteOpen(false)
          },
        })),
      },
      {
        heading: "곡률 스케일",
        items: RADIUS_PRESETS.map((item) => ({
          id: `radius-${item.id}`,
          label: `${item.label} 곡률 (${item.shortMetric}) 적용`,
          hint: item.recommendedFor,
          icon: SquareRoundCornerIcon,
          onSelect: () => {
            setRadiusPreset(item.id)
            setPaletteOpen(false)
          },
        })),
      },
      {
        heading: "화면 테마",
        items: themeOptions.map((item) => ({
          id: `theme-${item.id}`,
          label: `${item.label} 전환`,
          icon: item.icon,
          onSelect: () => {
            setMode(item.id)
            setPaletteOpen(false)
          },
        })),
      },
    ],
    [apiKeys.active.length],
  )

  const renderPanel = (current: GuideTabId) => {
    if (current === "tokens") {
      return <TokensPanel radiusPreset={radiusPreset} onRadiusChange={setRadiusPreset} />
    }
    if (current === "controls") return <ControlsPanel />
    if (current === "layout") return <LayoutPanel />
    if (current === "navigation") return <NavigationPanel />
    if (current === "notices") return <NoticesPanel />
    if (current === "charts") return <ChartsPanel />
    if (current === "forms") return <FormsPanel />
    if (current === "list") return <ListPanel controller={apiKeys} />
    if (current === "crm") return <CrmPanel />
    if (current === "admin") return <AdminPanel onNavigate={selectTab} />
    if (current === "settings") return <SettingsPanel />
    if (current === "landing") return <LandingPanel />
    if (current === "auth") return <AuthPreviewPanel />
    return <AgentPanel />
  }

  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider>
        <main>
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-7 px-4 py-8 md:px-6 md:py-10">
            <header className="flex items-center justify-between gap-2 border-b border-border pb-5">
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <span
                  aria-hidden
                  className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-foreground sm:size-11 sm:rounded-2xl"
                >
                  <LayersIcon className="size-4 sm:size-5" />
                </span>
                <h1 className="font-heading whitespace-nowrap text-[17px] font-semibold text-foreground sm:text-2xl md:text-3xl">
                  Cove Design Guide
                </h1>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <DropdownMenu>
                  <ActionTooltip content={`곡률: ${activeRadius.label} (${activeRadius.shortMetric})`} side="bottom">
                    <DropdownMenuTrigger
                      render={
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label="곡률 스케일 선택"
                          className="hidden sm:inline-flex"
                        />
                      }
                    >
                      <SquareRoundCornerIcon />
                    </DropdownMenuTrigger>
                  </ActionTooltip>
                  <DropdownMenuContent align="end" className="min-w-48">
                    {RADIUS_PRESETS.map((item) => {
                      const active = item.id === radiusPreset
                      return (
                        <DropdownMenuItem
                          key={item.id}
                          onClick={() => setRadiusPreset(item.id)}
                          className="justify-between"
                        >
                          <span className="flex items-center gap-2">
                            <span>{item.label}</span>
                            <span className="metric-figure text-[13px] text-muted-foreground">
                              {item.shortMetric}
                            </span>
                          </span>
                          {active && <CheckIcon className="size-4 text-foreground" />}
                        </DropdownMenuItem>
                      )
                    })}
                  </DropdownMenuContent>
                </DropdownMenu>

                <ActionTooltip content="빠른 이동 (⌘K)" side="bottom">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="빠른 이동 열기"
                    className="hidden sm:inline-flex"
                    onClick={() => setPaletteOpen(true)}
                  >
                    <CommandIcon />
                  </Button>
                </ActionTooltip>

                <LayoutGroup id="theme-switch">
                  <div
                    role="group"
                    aria-label="화면 테마 선택"
                    className="inline-flex items-center rounded-track border border-border bg-secondary p-1"
                  >
                    {themeOptions.map(({ id, label, icon: Icon }) => {
                      const active = mode === id
                      return (
                        <ActionTooltip key={id} content={label} side="bottom">
                          <button
                            type="button"
                            onClick={() => setMode(id)}
                            aria-label={label}
                            aria-pressed={active}
                            className={cn(
                              "relative flex size-11 items-center justify-center rounded-control transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                              active
                                ? "text-foreground"
                                : "text-muted-foreground hover:text-foreground",
                            )}
                          >
                            {active && (
                              <motion.span
                                layoutId="theme-pill"
                                transition={pillSpring}
                                className="absolute inset-0 rounded-control border border-border bg-card"
                              />
                            )}
                            <Icon className="relative z-10 size-4" />
                          </button>
                        </ActionTooltip>
                      )
                    })}
                  </div>
                </LayoutGroup>
              </div>
            </header>

            <Tabs
              value={tab}
              onValueChange={(value) => selectTab(value as GuideTabId)}
              orientation={wide ? "vertical" : "horizontal"}
              className="gap-6 md:flex-row md:items-start"
            >
              <LayoutGroup id="guide-nav">
                <TabsList
                  variant={wide ? "line" : "default"}
                  aria-label="가이드 메뉴"
                  className={cn(
                    "shrink-0",
                    wide
                      ? "sticky top-6 w-44 items-stretch gap-1"
                      : "grid w-full grid-cols-[repeat(3,minmax(0,1fr))] gap-1 rounded-3xl p-1.5",
                  )}
                >
                  {tabs.map(({ id, label, icon: Icon, count }) => {
                    const active = tab === id
                    return (
                      <TabsTrigger
                        key={id}
                        value={id}
                        aria-label={label}
                        className={cn(
                          "data-active:border-transparent data-active:bg-transparent group-data-[variant=line]/tabs-list:data-active:border-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent group-data-[variant=default]/tabs-list:data-active:border-transparent group-data-[variant=default]/tabs-list:data-active:bg-transparent",
                          wide ? "px-4" : "gap-1.5 px-2 text-[13px]",
                          !wide && id === "agent" && "col-span-2",
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="guide-nav-pill"
                            transition={pillSpring}
                            className="absolute inset-0 rounded-control border border-border bg-card"
                          />
                        )}
                        <Icon className="relative z-10 size-4" />
                        <span className="relative z-10">{label}</span>
                        {wide && count !== undefined && (
                          <span className="metric-figure relative z-10 ml-auto text-[13px] text-muted-foreground">
                            {count}
                          </span>
                        )}
                      </TabsTrigger>
                    )
                  })}
                </TabsList>
              </LayoutGroup>

              <div className="min-w-0 flex-1">
                <TabsContent value={tab}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={tab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={panelEase}
                    >
                      <Suspense fallback={<PanelFallback />}>{renderPanel(tab)}</Suspense>
                    </motion.div>
                  </AnimatePresence>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </main>

        <CommandDialog
          open={paletteOpen}
          onOpenChange={setPaletteOpen}
          groups={commandGroups}
          placeholder="화면 또는 테마 검색"
        />

        <Toaster theme={resolved} position="bottom-right" />
      </TooltipProvider>
    </MotionConfig>
  )
}

import {
  BookOpenIcon,
  BotIcon,
  CheckCircle2Icon,
  ChevronDownIcon,
  ChevronUpIcon,
  ExternalLinkIcon,
  FileCode2Icon,
  LayersIcon,
  SearchIcon,
  ShieldCheckIcon,
  TerminalIcon,
} from "lucide-react"
import { LayoutGroup, motion } from "motion/react"
import { useMemo, useState } from "react"

import {
  AGENT_ENDPOINTS,
  COVE_AGENT_INSTALL_PROMPT,
  COVE_CLI_INSTALL_SNIPPET,
  COVE_COMPONENT_CATALOG,
  COVE_DESIGN_RULES,
  DEFAULT_VISIBLE_TEXT_ITEMS,
  buildEndpointUrl,
  filterDesignRules,
  searchComponents,
  sliceVisibleItems,
  type DesignRuleCategory,
} from "@/domain/agent-spec"
import { CopyButton } from "@/presentation/components/copy-button"
import { Badge } from "@/presentation/components/ui/badge"
import { Button } from "@/presentation/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/presentation/components/ui/card"
import { Input } from "@/presentation/components/ui/input"
import { Separator } from "@/presentation/components/ui/separator"
import { ActionTooltip } from "@/presentation/components/ui/tooltip"
import { pillSpring } from "@/presentation/lib/motion"
import { cn } from "@/presentation/lib/utils"

type InstallTab = "prompt" | "cli"

const ruleCategories: { id: DesignRuleCategory | "all"; label: string }[] = [
  { id: "all", label: "전체" },
  { id: "surface", label: "표면" },
  { id: "typography", label: "글꼴" },
  { id: "control", label: "컨트롤" },
  { id: "motion", label: "모션" },
  { id: "accessibility", label: "접근성" },
  { id: "architecture", label: "구조" },
]

const summaryMetrics = [
  { label: "스펙 주소", value: `${AGENT_ENDPOINTS.length}개`, detail: "llms와 JSON 시트" },
  { label: "디자인 규칙", value: `${COVE_DESIGN_RULES.length}개`, detail: "design-pro 연계" },
  { label: "UI 프리미티브", value: `${COVE_COMPONENT_CATALOG.length}종`, detail: "Base UI와 Motion" },
  { label: "아키텍처", value: "4계층", detail: "의존성 자동 검증" },
]

export function AgentPanel() {
  const [installTab, setInstallTab] = useState<InstallTab>("prompt")
  const [ruleCategory, setRuleCategory] = useState<DesignRuleCategory | "all">("all")
  const [componentQuery, setComponentQuery] = useState("")
  const [showAllEndpoints, setShowAllEndpoints] = useState(false)
  const [showAllRules, setShowAllRules] = useState(false)
  const [showAllComponents, setShowAllComponents] = useState(false)

  const filteredRules = useMemo(
    () => filterDesignRules(COVE_DESIGN_RULES, ruleCategory),
    [ruleCategory],
  )

  const filteredComponents = useMemo(
    () => searchComponents(COVE_COMPONENT_CATALOG, componentQuery),
    [componentQuery],
  )

  const visibleEndpoints = useMemo(
    () => sliceVisibleItems(AGENT_ENDPOINTS, showAllEndpoints, DEFAULT_VISIBLE_TEXT_ITEMS),
    [showAllEndpoints],
  )

  const visibleRules = useMemo(
    () => sliceVisibleItems(filteredRules, showAllRules, DEFAULT_VISIBLE_TEXT_ITEMS),
    [filteredRules, showAllRules],
  )

  const hasComponentSearch = componentQuery.trim().length > 0
  const visibleComponents = useMemo(
    () =>
      sliceVisibleItems(
        filteredComponents,
        showAllComponents || hasComponentSearch,
        DEFAULT_VISIBLE_TEXT_ITEMS,
      ),
    [filteredComponents, showAllComponents, hasComponentSearch],
  )

  const activeInstallText =
    installTab === "prompt" ? COVE_AGENT_INSTALL_PROMPT : COVE_CLI_INSTALL_SNIPPET

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2.5">
          <BotIcon className="size-5 text-muted-foreground" />
          <span>에이전트 스펙과 스킬</span>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-7">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {summaryMetrics.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col gap-1.5 rounded-2xl bg-secondary/55 px-4 py-3.5"
            >
              <span className="text-sm text-muted-foreground">{metric.label}</span>
              <span className="metric-figure text-2xl font-semibold text-foreground">
                {metric.value}
              </span>
              <span className="text-sm text-muted-foreground">{metric.detail}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <TerminalIcon className="size-5 text-muted-foreground" />
              <span>cove-design과 design-pro 함께 설치</span>
            </h3>

            <LayoutGroup id="agent-install-mode">
              <div
                role="group"
                aria-label="설치 방식 선택"
                className="inline-flex items-center gap-1 rounded-track border border-border bg-secondary p-1"
              >
                {(
                  [
                    { id: "prompt", label: "에이전트 요청문" },
                    { id: "cli", label: "터미널 설치" },
                  ] as const
                ).map((option) => {
                  const active = installTab === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setInstallTab(option.id)}
                      aria-pressed={active}
                      className={cn(
                        "relative min-h-10 rounded-control px-4 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                        active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="agent-install-pill"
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
          </div>

          <div className="flex flex-col gap-3 rounded-2xl bg-secondary/45 p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                cove-design 스킬과 design-pro 자동 검수 게이트를 함께 설치해 동일한 품질을 유지합니다.
              </p>
              <CopyButton value={activeInstallText} label="설치 명령 복사" iconOnly />
            </div>
            <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-border bg-card px-4 py-3.5 text-sm leading-relaxed text-foreground">
              <code>{activeInstallText}</code>
            </pre>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <FileCode2Icon className="size-5 text-muted-foreground" />
              <span>에이전트 직접 접근 주소</span>
              <span className="metric-figure text-sm font-medium text-muted-foreground">
                {visibleEndpoints.length}/{AGENT_ENDPOINTS.length}
              </span>
            </h3>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowAllEndpoints((prev) => !prev)}
            >
              {showAllEndpoints ? (
                <>
                  <ChevronUpIcon />
                  <span>3개만 보기</span>
                </>
              ) : (
                <>
                  <ChevronDownIcon />
                  <span>전체 {AGENT_ENDPOINTS.length}개 보기</span>
                </>
              )}
            </Button>
          </div>

          <div className="flex flex-col gap-3">
            {visibleEndpoints.map((endpoint) => {
              const fullUrl = buildEndpointUrl(endpoint.path)
              return (
                <div
                  key={endpoint.id}
                  className="flex flex-col justify-between gap-2.5 rounded-2xl bg-secondary/45 px-5 py-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-base font-semibold text-foreground">
                          {endpoint.title}
                        </span>
                        <Badge variant="outline">{endpoint.format}</Badge>
                      </div>
                      <code className="mt-1 block truncate text-sm text-muted-foreground">
                        {endpoint.path}
                      </code>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <CopyButton value={fullUrl} label={`${endpoint.path} 주소 복사`} iconOnly />
                      <ActionTooltip content={`${endpoint.path} 열기`}>
                        <a
                          href={endpoint.path}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${endpoint.title} 새 탭으로 열기`}
                          className="inline-flex size-10 items-center justify-center rounded-control border border-border bg-card text-foreground transition-colors duration-200 hover:bg-secondary outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                        >
                          <ExternalLinkIcon className="size-4" />
                        </a>
                      </ActionTooltip>
                    </div>
                  </div>
                  <p className="text-[15px] leading-relaxed text-muted-foreground">
                    {endpoint.summary}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        <Separator />

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <ShieldCheckIcon className="size-5 text-muted-foreground" />
              <span>디자인 규칙 시트</span>
              <span className="metric-figure text-sm font-medium text-muted-foreground">
                {visibleRules.length}/{filteredRules.length}
              </span>
            </h3>

            <LayoutGroup id="rule-category-filter">
              <div
                role="group"
                aria-label="규칙 분류 필터"
                className="flex flex-wrap items-center gap-1 rounded-track border border-border bg-secondary p-1"
              >
                {ruleCategories.map((category) => {
                  const active = ruleCategory === category.id
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => {
                        setRuleCategory(category.id)
                        setShowAllRules(false)
                      }}
                      aria-pressed={active}
                      className={cn(
                        "relative min-h-10 rounded-control px-3.5 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                        active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="rule-filter-pill"
                          transition={pillSpring}
                          className="absolute inset-0 rounded-control border border-border bg-card"
                        />
                      )}
                      <span className="relative z-10">{category.label}</span>
                    </button>
                  )
                })}
              </div>
            </LayoutGroup>
          </div>

          <div className="flex flex-col gap-3">
            {visibleRules.map((rule) => (
              <div
                key={rule.id}
                className="flex flex-col gap-2.5 rounded-2xl bg-secondary/45 px-5 py-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-semibold text-foreground">{rule.title}</span>
                  <Badge variant={rule.severity === "error" ? "secondary" : "outline"}>
                    {rule.source === "design-pro" ? "design-pro" : "Cove"}
                  </Badge>
                </div>
                <p className="flex items-start gap-2.5 text-[15px] leading-relaxed text-foreground">
                  <CheckCircle2Icon className="mt-1 size-4 shrink-0 text-muted-foreground" />
                  <span>{rule.require}</span>
                </p>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{rule.avoid}</p>
              </div>
            ))}
          </div>

          {filteredRules.length > DEFAULT_VISIBLE_TEXT_ITEMS && (
            <div className="flex justify-start">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowAllRules((prev) => !prev)}
              >
                {showAllRules ? (
                  <>
                    <ChevronUpIcon />
                    <span>3개만 보기</span>
                  </>
                ) : (
                  <>
                    <ChevronDownIcon />
                    <span>전체 {filteredRules.length}건 보기</span>
                  </>
                )}
              </Button>
            </div>
          )}
        </div>

        <Separator />

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <LayersIcon className="size-5 text-muted-foreground" />
              <span>컴포넌트 카탈로그</span>
              <span className="metric-figure text-sm font-medium text-muted-foreground">
                {visibleComponents.length}/{filteredComponents.length}
              </span>
            </h3>

            <div className="relative w-full sm:w-64">
              <SearchIcon
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                aria-label="컴포넌트 검색"
                placeholder="컴포넌트 또는 접근성 검색"
                className="pl-10"
                value={componentQuery}
                onChange={(event) => setComponentQuery(event.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {visibleComponents.map((item) => (
              <div
                key={item.name}
                className="flex flex-col gap-2 rounded-2xl bg-secondary/45 px-5 py-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-semibold text-foreground">{item.name}</span>
                  <Badge variant="outline">{item.engine}</Badge>
                </div>
                <p className="text-[15px] leading-relaxed text-foreground">{item.summary}</p>
                <p className="flex items-center gap-2 text-[15px] leading-relaxed text-muted-foreground">
                  <BookOpenIcon className="size-4 shrink-0" />
                  <span>{item.a11yNote}</span>
                </p>
              </div>
            ))}
            {visibleComponents.length === 0 && (
              <p className="py-6 text-center text-[15px] text-muted-foreground">
                조건에 맞는 컴포넌트가 없습니다.
              </p>
            )}
          </div>

          {!hasComponentSearch && filteredComponents.length > DEFAULT_VISIBLE_TEXT_ITEMS && (
            <div className="flex justify-start">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowAllComponents((prev) => !prev)}
              >
                {showAllComponents ? (
                  <>
                    <ChevronUpIcon />
                    <span>3종만 보기</span>
                  </>
                ) : (
                  <>
                    <ChevronDownIcon />
                    <span>전체 {filteredComponents.length}종 보기</span>
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

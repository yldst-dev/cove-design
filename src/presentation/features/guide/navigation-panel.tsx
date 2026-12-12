import {
  ActivityIcon,
  CompassIcon,
  FileSearchIcon,
  FootprintsIcon,
  HomeIcon,
  KeyboardIcon,
  LayersIcon,
  LoaderCircleIcon,
  LockIcon,
  MenuIcon,
  RefreshCwIcon,
  SearchXIcon,
  TerminalIcon,
  WifiOffIcon,
} from "lucide-react"
import { LayoutGroup, motion } from "motion/react"
import { useState } from "react"
import { toast } from "sonner"

import { SAMPLE_ONBOARDING_STEPS, SAMPLE_TIMELINE_EVENTS } from "@/domain/ui-kit"
import { CodePreview } from "@/presentation/components/code-preview"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/presentation/components/ui/breadcrumb"
import { Button } from "@/presentation/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/presentation/components/ui/card"
import { CommandPalette, type CommandActionGroup } from "@/presentation/components/ui/command"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/presentation/components/ui/dropdown-menu"
import { EmptyState } from "@/presentation/components/ui/empty"
import { Kbd, KbdGroup } from "@/presentation/components/ui/kbd"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@/presentation/components/ui/menubar"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/presentation/components/ui/navigation-menu"
import { Pagination } from "@/presentation/components/ui/pagination"
import { Separator } from "@/presentation/components/ui/separator"
import { Spinner } from "@/presentation/components/ui/spinner"
import { Stepper } from "@/presentation/components/ui/stepper"
import { Timeline } from "@/presentation/components/ui/timeline"
import { pillSpring } from "@/presentation/lib/motion"
import { cn } from "@/presentation/lib/utils"

type NavigationCategory = "all" | "menus" | "flow" | "states"
type EmptyVariant = "empty" | "forbidden" | "not-found" | "offline"

const categoryOptions: { id: NavigationCategory; label: string }[] = [
  { id: "all", label: "전체" },
  { id: "menus", label: "메뉴" },
  { id: "flow", label: "흐름" },
  { id: "states", label: "상태" },
]

const emptyOptions: { id: EmptyVariant; label: string }[] = [
  { id: "empty", label: "검색 없음" },
  { id: "forbidden", label: "권한 없음 403" },
  { id: "not-found", label: "페이지 없음 404" },
  { id: "offline", label: "연결 오류" },
]

export function NavigationPanel() {
  const [category, setCategory] = useState<NavigationCategory>("all")
  const [page, setPage] = useState(4)
  const [step, setStep] = useState(1)
  const [emptyVariant, setEmptyVariant] = useState<EmptyVariant>("empty")
  const [savingDemo, setSavingDemo] = useState(false)

  const commandGroups: CommandActionGroup[] = [
    {
      heading: "자주 쓰는 작업",
      items: [
        {
          id: "cmd-new-key",
          label: "새 API 키 발급",
          hint: "프로덕션 키 생성",
          icon: TerminalIcon,
          shortcut: ["⌘", "N"],
          onSelect: () => toast.success("새 API 키 생성 창을 열었습니다."),
        },
        {
          id: "cmd-deploy",
          label: "최신 스펙 배포 실행",
          hint: "Cloudflare Workers",
          icon: LayersIcon,
          shortcut: ["⇧", "⌘", "D"],
          onSelect: () => toast.info("배포 사전 점검을 시작했습니다."),
        },
      ],
    },
    {
      heading: "빠른 이동",
      items: [
        {
          id: "cmd-home",
          label: "워크스페이스 대시보드",
          icon: HomeIcon,
          shortcut: ["G", "H"],
          onSelect: () => toast.info("대시보드 화면으로 이동했습니다."),
        },
        {
          id: "cmd-audit",
          label: "보안 감사 로그 조회",
          icon: ActivityIcon,
          shortcut: ["G", "A"],
          onSelect: () => toast.info("보안 감사 로그로 이동했습니다."),
        },
      ],
    },
  ]

  const triggerLoadingDemo = () => {
    setSavingDemo(true)
    window.setTimeout(() => {
      setSavingDemo(false)
      toast.success("동기화가 완료되었습니다.")
    }, 900)
  }

  const showMenus = category === "all" || category === "menus"
  const showFlow = category === "all" || category === "flow"
  const showStates = category === "all" || category === "states"

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle className="flex items-center gap-2.5">
          <CompassIcon className="size-5 text-muted-foreground" />
          <span>탐색, 흐름, 상태 블록</span>
        </CardTitle>

        <LayoutGroup id="nav-category">
          <div
            role="group"
            aria-label="탐색과 상태 분류 필터"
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
                      layoutId="nav-category-pill"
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
        {showMenus && (
          <>
            <CodePreview
              icon={CompassIcon}
              title="경로 탐색과 페이지 이동"
              description="중간 경로를 접는 Breadcrumb과 말줄임 페이지 계산을 자동 처리하는 Pagination입니다."
              code={`<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink>홈</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>청구 설정</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
<Pagination page={page} totalPages={12} onPageChange={setPage} />`}
            >
              <div className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-5">
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink onClick={() => toast.info("홈으로 이동했습니다.")}>
                        홈
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          aria-label="생략된 경로 메뉴 열기"
                          className="inline-flex size-9 items-center justify-center rounded-lg hover:bg-secondary outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                        >
                          <BreadcrumbEllipsis />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start">
                          <DropdownMenuItem onClick={() => toast.info("조직 관리로 이동했습니다.")}>
                            조직 관리
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => toast.info("결제 수단으로 이동했습니다.")}>
                            결제 수단
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbLink onClick={() => toast.info("설정 목록으로 이동했습니다.")}>
                        설정
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>월간 청구 내역</BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>

                <Separator />

                <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                  <span className="metric-figure text-[15px] text-muted-foreground">
                    현재 {page}/12 페이지
                  </span>
                  <Pagination page={page} totalPages={12} onPageChange={setPage} />
                </div>
              </div>
            </CodePreview>

            <CodePreview
              icon={MenuIcon}
              title="상단 메가 메뉴와 앱 메뉴바"
              description="사이트 상단 NavigationMenu와 데스크톱 작업용 Menubar를 Base UI로 구성했습니다."
              code={`<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>제품</NavigationMenuTrigger>
      <NavigationMenuContent>...</NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
<Menubar>...</Menubar>`}
            >
              <div className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-5">
                <div className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-muted-foreground">상단 메가 메뉴</span>
                  <NavigationMenu>
                    <NavigationMenuList>
                      <NavigationMenuItem>
                        <NavigationMenuTrigger>디자인 시스템</NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <div className="grid gap-1">
                            <NavigationMenuLink
                              href="#tokens"
                              onClick={(event) => {
                                event.preventDefault()
                                toast.info("토큰과 표면 문서를 선택했습니다.")
                              }}
                            >
                              <span className="text-sm font-semibold text-foreground">토큰과 표면</span>
                              <span className="text-[14px] text-muted-foreground">
                                라이트와 다크 OKLCH 28개 변수 기준
                              </span>
                            </NavigationMenuLink>
                            <NavigationMenuLink
                              href="#charts"
                              onClick={(event) => {
                                event.preventDefault()
                                toast.info("차트와 그래프 문서를 선택했습니다.")
                              }}
                            >
                              <span className="text-sm font-semibold text-foreground">차트 6종</span>
                              <span className="text-[14px] text-muted-foreground">
                                막대, 곡선, 다각형, 도넛, 가로, 누적 막대
                              </span>
                            </NavigationMenuLink>
                          </div>
                        </NavigationMenuContent>
                      </NavigationMenuItem>

                      <NavigationMenuItem>
                        <NavigationMenuTrigger>에이전트 연동</NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <div className="grid gap-1">
                            <NavigationMenuLink
                              href="/llms.txt"
                              target="_blank"
                              rel="noreferrer"
                            >
                              <span className="text-sm font-semibold text-foreground">llms.txt 인덱스</span>
                              <span className="text-[14px] text-muted-foreground">
                                모든 시트와 JSON 스펙 진입점
                              </span>
                            </NavigationMenuLink>
                            <NavigationMenuLink
                              href="/skill/SKILL.md"
                              target="_blank"
                              rel="noreferrer"
                            >
                              <span className="text-sm font-semibold text-foreground">cove-design 스킬</span>
                              <span className="text-[14px] text-muted-foreground">
                                design-pro와 함께 쓰는 설치 가이드
                              </span>
                            </NavigationMenuLink>
                          </div>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                    </NavigationMenuList>
                  </NavigationMenu>
                </div>

                <Separator />

                <div className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-muted-foreground">데스크톱 앱 메뉴바</span>
                  <Menubar>
                    <MenubarMenu>
                      <MenubarTrigger>파일</MenubarTrigger>
                      <MenubarContent>
                        <MenubarItem onClick={() => toast.info("새 문서를 만들었습니다.")}>
                          <span>새 문서</span>
                          <KbdGroup>
                            <Kbd>⌘</Kbd>
                            <Kbd>N</Kbd>
                          </KbdGroup>
                        </MenubarItem>
                        <MenubarItem onClick={() => toast.success("JSON 스펙을 내보냈습니다.")}>
                          <span>스펙 내보내기</span>
                          <KbdGroup>
                            <Kbd>⌘</Kbd>
                            <Kbd>E</Kbd>
                          </KbdGroup>
                        </MenubarItem>
                      </MenubarContent>
                    </MenubarMenu>

                    <MenubarMenu>
                      <MenubarTrigger>편집</MenubarTrigger>
                      <MenubarContent>
                        <MenubarItem onClick={() => toast.info("실행을 되돌렸습니다.")}>
                          <span>실행 취소</span>
                          <KbdGroup>
                            <Kbd>⌘</Kbd>
                            <Kbd>Z</Kbd>
                          </KbdGroup>
                        </MenubarItem>
                        <MenubarSeparator />
                        <MenubarItem onClick={() => toast.info("전체 항목을 선택했습니다.")}>
                          <span>모두 선택</span>
                          <KbdGroup>
                            <Kbd>⌘</Kbd>
                            <Kbd>A</Kbd>
                          </KbdGroup>
                        </MenubarItem>
                      </MenubarContent>
                    </MenubarMenu>

                    <MenubarMenu>
                      <MenubarTrigger>보기</MenubarTrigger>
                      <MenubarContent>
                        <MenubarItem onClick={() => toast.info("사이드바 표시를 전환했습니다.")}>
                          <span>사이드바 전환</span>
                          <KbdGroup>
                            <Kbd>⌘</Kbd>
                            <Kbd>B</Kbd>
                          </KbdGroup>
                        </MenubarItem>
                      </MenubarContent>
                    </MenubarMenu>
                  </Menubar>
                </div>
              </div>
            </CodePreview>

            <CodePreview
              icon={KeyboardIcon}
              title="독립형 커맨드 팔레트와 단축키 키캡"
              description="화살표 키와 Enter로 즉시 실행하는 CommandPalette와 비고정폭 Kbd 키캡입니다."
              code={`<CommandPalette groups={commandGroups} />
<KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>`}
            >
              <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
                <CommandPalette groups={commandGroups} />

                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-5">
                  <div className="flex flex-col gap-1">
                    <span className="text-base font-semibold text-foreground">주요 단축키 표기</span>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">
                      고정폭 글꼴 없이 Pretendard 비례 숫자로 정돈된 키캡을 표시합니다.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2.5 text-[15px]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-muted-foreground">빠른 이동</span>
                      <KbdGroup>
                        <Kbd>⌘</Kbd>
                        <Kbd>K</Kbd>
                      </KbdGroup>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-muted-foreground">명령 실행</span>
                      <KbdGroup>
                        <Kbd>⇧</Kbd>
                        <Kbd>⌘</Kbd>
                        <Kbd>P</Kbd>
                      </KbdGroup>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-muted-foreground">창 닫기</span>
                      <Kbd>Esc</Kbd>
                    </div>
                  </div>
                </div>
              </div>
            </CodePreview>
          </>
        )}

        {showMenus && showFlow && <Separator />}

        {showFlow && (
          <>
            <CodePreview
              icon={FootprintsIcon}
              title="단계 진행 표시와 활동 이력 타임라인"
              description="온보딩과 결제 절차를 안내하는 Stepper와 상태별 이력을 시간순으로 쌓는 Timeline입니다."
              code={`<Stepper steps={steps} currentStep={step} onStepSelect={setStep} />
<Timeline items={events} />`}
            >
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                  <Stepper
                    steps={SAMPLE_ONBOARDING_STEPS}
                    currentStep={step}
                    onStepSelect={setStep}
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="metric-figure text-[15px] text-muted-foreground">
                      진행 단계 {step + 1}/{SAMPLE_ONBOARDING_STEPS.length}
                    </span>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={step === 0}
                        onClick={() => setStep((prev) => Math.max(0, prev - 1))}
                      >
                        이전 단계
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        disabled={step === SAMPLE_ONBOARDING_STEPS.length - 1}
                        onClick={() =>
                          setStep((prev) => Math.min(SAMPLE_ONBOARDING_STEPS.length - 1, prev + 1))
                        }
                      >
                        다음 단계
                      </Button>
                    </div>
                  </div>
                </div>

                <Separator />

                <Timeline items={SAMPLE_TIMELINE_EVENTS} />
              </div>
            </CodePreview>
          </>
        )}

        {(showMenus || showFlow) && showStates && <Separator />}

        {showStates && (
          <CodePreview
            icon={LoaderCircleIcon}
            title="빈 화면, 오류 상태, 로딩 스피너"
            description="데이터 없음, 권한 없음, 404, 연결 오류 표준 EmptyState와 크기별 Spinner 규격입니다."
            code={`<EmptyState
  icon={SearchXIcon}
  title="일치하는 결과가 없습니다"
  description="검색어를 줄이거나 필터를 초기화해 보세요."
  action={<Button>필터 초기화</Button>}
/>
<Spinner size="md" />`}
          >
            <div className="flex flex-col gap-5">
              <LayoutGroup id="empty-variant">
                <div
                  role="group"
                  aria-label="빈 화면 상태 유형 선택"
                  className="inline-flex w-fit flex-wrap items-center gap-1 rounded-track border border-border bg-secondary p-1"
                >
                  {emptyOptions.map((option) => {
                    const active = emptyVariant === option.id
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setEmptyVariant(option.id)}
                        aria-pressed={active}
                        className={cn(
                          "relative min-h-10 rounded-control px-3.5 text-sm font-medium transition-colors duration-150 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                          active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="empty-variant-pill"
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

              {emptyVariant === "empty" && (
                <EmptyState
                  icon={SearchXIcon}
                  title="일치하는 검색 결과가 없습니다"
                  description="필터 조건을 완화하거나 새 항목을 직접 등록해 시작할 수 있습니다."
                  action={
                    <Button type="button" onClick={() => toast.info("필터를 초기화했습니다.")}>
                      필터 초기화
                    </Button>
                  }
                  secondaryAction={
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => toast.success("새 항목 등록 창을 열었습니다.")}
                    >
                      새 항목 추가
                    </Button>
                  }
                />
              )}

              {emptyVariant === "forbidden" && (
                <EmptyState
                  icon={LockIcon}
                  tone="warning"
                  title="이 화면을 볼 권한이 없습니다 (403)"
                  description="관리자 역할이 필요한 보안 메뉴입니다. 워크스페이스 소유자에게 권한 승인을 요청해 주세요."
                  action={
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => toast.warning("관리자에게 접근 권한을 요청했습니다.")}
                    >
                      권한 요청 보내기
                    </Button>
                  }
                />
              )}

              {emptyVariant === "not-found" && (
                <EmptyState
                  icon={FileSearchIcon}
                  title="요청하신 페이지를 찾을 수 없습니다 (404)"
                  description="주소가 변경되었거나 삭제된 문서입니다. 홈 화면에서 다시 찾아 보세요."
                  action={
                    <Button type="button" onClick={() => toast.info("홈 화면으로 이동했습니다.")}>
                      홈으로 돌아가기
                    </Button>
                  }
                />
              )}

              {emptyVariant === "offline" && (
                <EmptyState
                  icon={WifiOffIcon}
                  tone="danger"
                  title="서버 응답을 불러오지 못했습니다"
                  description="일시적인 네트워크 지연이 발생했습니다. 잠시 후 다시 시도해 주세요."
                  action={
                    <Button
                      type="button"
                      variant="destructive"
                      onClick={() => toast.info("데이터를 다시 요청하고 있습니다.")}
                    >
                      <RefreshCwIcon />
                      <span>다시 시도</span>
                    </Button>
                  }
                />
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card px-5 py-4">
                <div className="flex items-center gap-5">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Spinner size="sm" />
                    <span>소형</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Spinner size="md" />
                    <span>기본</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Spinner size="lg" />
                    <span>대형</span>
                  </div>
                </div>

                <Button type="button" disabled={savingDemo} onClick={triggerLoadingDemo}>
                  {savingDemo ? (
                    <>
                      <Spinner size="sm" className="text-primary-foreground" />
                      <span>동기화 중</span>
                    </>
                  ) : (
                    <span>로딩 버튼 테스트</span>
                  )}
                </Button>
              </div>
            </div>
          </CodePreview>
        )}
      </CardContent>
    </Card>
  )
}

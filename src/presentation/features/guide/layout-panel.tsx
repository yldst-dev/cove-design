import {
  BoldIcon,
  CalendarRangeIcon,
  ChevronDownIcon,
  Columns2Icon,
  CopyIcon,
  EyeIcon,
  FolderKanbanIcon,
  GalleryHorizontalEndIcon,
  ItalicIcon,
  LayoutGridIcon,
  ListIcon,
  MousePointerClickIcon,
  PanelBottomOpenIcon,
  PencilIcon,
  ScrollTextIcon,
  SlidersIcon,
  Trash2Icon,
  UnderlineIcon,
  UserCheckIcon,
} from "lucide-react"
import { LayoutGroup, motion } from "motion/react"
import { useState } from "react"
import { toast } from "sonner"

import { formatKoreanDate, type DateRange } from "@/domain/calendar"
import { SAMPLE_CAROUSEL_SLIDES, SAMPLE_ROLE_OPTIONS } from "@/domain/ui-kit"
import { CodePreview } from "@/presentation/components/code-preview"
import { AspectRatio } from "@/presentation/components/ui/aspect-ratio"
import { Avatar } from "@/presentation/components/ui/avatar"
import { Badge } from "@/presentation/components/ui/badge"
import { Button } from "@/presentation/components/ui/button"
import { ButtonGroup } from "@/presentation/components/ui/button-group"
import { Calendar, DateRangePicker } from "@/presentation/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/presentation/components/ui/card"
import { Carousel } from "@/presentation/components/ui/carousel"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/presentation/components/ui/collapsible"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/presentation/components/ui/context-menu"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/presentation/components/ui/drawer"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/presentation/components/ui/hover-card"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/presentation/components/ui/input-group"
import { MultiSelect } from "@/presentation/components/ui/multi-select"
import { NumberField } from "@/presentation/components/ui/number-field"
import { ResizableSplit } from "@/presentation/components/ui/resizable"
import { ScrollArea } from "@/presentation/components/ui/scroll-area"
import { Separator } from "@/presentation/components/ui/separator"
import { Toggle, ToggleGroup } from "@/presentation/components/ui/toggle-group"
import { pillSpring } from "@/presentation/lib/motion"
import { cn } from "@/presentation/lib/utils"

type LayoutCategory = "all" | "inputs" | "overlays" | "spatial"

const categoryOptions: { id: LayoutCategory; label: string }[] = [
  { id: "all", label: "전체" },
  { id: "inputs", label: "입력" },
  { id: "overlays", label: "오버레이" },
  { id: "spatial", label: "배치" },
]

const scrollLogs = [
  "14:22 서울 리전 정적 에셋 배포 완료",
  "14:18 design-pro 자동 감사 위반 0건 확인",
  "14:10 API 응답 캐시 무효화 실행",
  "13:55 월간 청구서 12건 자동 발행",
  "13:40 보안 감사 로그 아카이브 저장",
  "13:21 신규 팀원 편집자 권한 승인",
  "12:58 도쿄 리전 상태 점검 정상",
  "12:30 웹훅 서명 키 주기 교체 완료",
  "11:45 다크 모드 대비율 점검 통과",
  "11:12 일일 스냅샷 백업 검증 완료",
]

export function LayoutPanel() {
  const [category, setCategory] = useState<LayoutCategory>("all")
  const [dateRange, setDateRange] = useState<DateRange>({
    from: "2026-12-06",
    to: "2026-12-12",
  })
  const [inlineDate, setInlineDate] = useState("2026-12-12")
  const [domainSlug, setDomainSlug] = useState("cove-workspace")
  const [budgetText, setBudgetText] = useState("350,000")
  const [seats, setSeats] = useState(12)
  const [selectedRoles, setSelectedRoles] = useState<string[]>(["design", "security"])
  const [viewMode, setViewMode] = useState<string[]>(["list"])
  const [formats, setFormats] = useState<string[]>(["bold"])
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerPreset, setDrawerPreset] = useState("즉시 반영")
  const [collapsibleOpen, setCollapsibleOpen] = useState(false)

  const showInputs = category === "all" || category === "inputs"
  const showOverlays = category === "all" || category === "overlays"
  const showSpatial = category === "all" || category === "spatial"

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle className="flex items-center gap-2.5">
          <Columns2Icon className="size-5 text-muted-foreground" />
          <span>확장 입력과 레이아웃</span>
        </CardTitle>

        <LayoutGroup id="layout-category">
          <div
            role="group"
            aria-label="확장 요소 분류 필터"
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
                      layoutId="layout-category-pill"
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
        {showInputs && (
          <>
            <CodePreview
              icon={CalendarRangeIcon}
              title="기간 선택 달력과 인라인 캘린더"
              description="시작일과 종료일 범위 선택과 빠른 프리셋, 페이지 내 고정 달력을 함께 제공합니다."
              code={`<DateRangePicker value={range} onChange={setRange} />
<Calendar mode="single" selected={date} onSelect={setDate} />`}
            >
              <div className="grid gap-5 md:grid-cols-2">
                <div className="flex flex-col gap-3">
                  <span className="text-sm font-medium text-foreground">조회 기간 선택기</span>
                  <DateRangePicker value={dateRange} onChange={setDateRange} />
                  <p className="text-[15px] leading-relaxed text-muted-foreground">
                    선택한 기간은 대시보드 지표, 정산 내역, 감사 로그 필터에 바로 연결할 수 있습니다.
                  </p>
                </div>

                <div className="flex flex-col items-start gap-2.5">
                  <div className="flex w-full max-w-xs items-center justify-between">
                    <span className="text-sm font-medium text-foreground">인라인 달력</span>
                    <span className="metric-figure text-sm text-muted-foreground">
                      {formatKoreanDate(inlineDate)}
                    </span>
                  </div>
                  <Calendar mode="single" selected={inlineDate} onSelect={setInlineDate} />
                </div>
              </div>
            </CodePreview>

            <CodePreview
              icon={SlidersIcon}
              title="결합 입력창, 수량 조절, 태그 복수 선택"
              description="접두와 접미 단위가 붙는 입력창, 좌석 수량 증감, 다중 권한 칩 선택기를 조합합니다."
              code={`<InputGroup>
  <InputGroupAddon>https://</InputGroupAddon>
  <InputGroupInput value={slug} onChange={...} />
  <InputGroupAddon position="end">.yldst.com</InputGroupAddon>
</InputGroup>
<NumberField value={seats} onValueChange={setSeats} min={1} max={50} unit="석" />
<MultiSelect options={roleOptions} value={roles} onChange={setRoles} />`}
            >
              <div className="grid gap-5 lg:grid-cols-2">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="layout-domain" className="text-sm font-medium text-foreground">
                      워크스페이스 주소
                    </label>
                    <InputGroup>
                      <InputGroupAddon>https://</InputGroupAddon>
                      <InputGroupInput
                        id="layout-domain"
                        value={domainSlug}
                        onChange={(event) => setDomainSlug(event.target.value)}
                      />
                      <InputGroupAddon position="end">.yldst.com</InputGroupAddon>
                    </InputGroup>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="layout-budget" className="text-sm font-medium text-foreground">
                        월 예산 한도
                      </label>
                      <InputGroup>
                        <InputGroupAddon>₩</InputGroupAddon>
                        <InputGroupInput
                          id="layout-budget"
                          className="metric-figure"
                          value={budgetText}
                          onChange={(event) => setBudgetText(event.target.value)}
                        />
                        <InputGroupAddon position="end">원</InputGroupAddon>
                      </InputGroup>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="layout-seats" className="text-sm font-medium text-foreground">
                        팀 좌석 수
                      </label>
                      <NumberField
                        id="layout-seats"
                        value={seats}
                        onValueChange={setSeats}
                        min={1}
                        max={50}
                        unit="석"
                        ariaLabel="팀 좌석 수"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium text-foreground">부여 권한 태그</span>
                  <MultiSelect
                    options={SAMPLE_ROLE_OPTIONS}
                    value={selectedRoles}
                    onChange={setSelectedRoles}
                    placeholder="권한을 하나 이상 선택하세요"
                  />
                </div>
              </div>
            </CodePreview>

            <CodePreview
              icon={LayoutGridIcon}
              title="토글 그룹과 결합 버튼"
              description="보기 방식 전환, 다중 서식 토글, 연관 작업을 묶는 분할 버튼 그룹입니다."
              code={`<ToggleGroup value={view} onValueChange={setView}>
  <Toggle value="list">목록</Toggle>
  <Toggle value="grid">격자</Toggle>
</ToggleGroup>
<ButtonGroup>
  <Button variant="ghost">배포</Button>
  <Button variant="ghost">미리보기</Button>
</ButtonGroup>`}
            >
              <div className="flex flex-wrap items-center gap-4">
                <ToggleGroup
                  value={viewMode}
                  onValueChange={(next) => {
                    if (next.length > 0) setViewMode(next)
                  }}
                  aria-label="보기 방식 선택"
                >
                  <Toggle value="list">
                    <ListIcon />
                    <span>목록</span>
                  </Toggle>
                  <Toggle value="grid">
                    <LayoutGridIcon />
                    <span>격자</span>
                  </Toggle>
                </ToggleGroup>

                <ToggleGroup
                  multiple
                  value={formats}
                  onValueChange={setFormats}
                  aria-label="텍스트 서식 선택"
                >
                  <Toggle value="bold" aria-label="굵게">
                    <BoldIcon />
                  </Toggle>
                  <Toggle value="italic" aria-label="기울임">
                    <ItalicIcon />
                  </Toggle>
                  <Toggle value="underline" aria-label="밑줄">
                    <UnderlineIcon />
                  </Toggle>
                </ToggleGroup>

                <ButtonGroup aria-label="빠른 배포 작업">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => toast.success("프로덕션 배포를 시작했습니다.")}
                  >
                    배포
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => toast.info("미리보기 링크를 열었습니다.")}
                  >
                    <EyeIcon />
                    <span>미리보기</span>
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => toast.success("현재 구성을 복제했습니다.")}
                  >
                    <CopyIcon />
                    <span>복제</span>
                  </Button>
                </ButtonGroup>
              </div>
            </CodePreview>
          </>
        )}

        {showInputs && showOverlays && <Separator />}

        {showOverlays && (
          <>
            <CodePreview
              icon={PanelBottomOpenIcon}
              title="하단 바텀시트, 우클릭 메뉴, 호버 카드"
              description="모바일 친화 하단 Drawer, 표와 파일용 ContextMenu, 프로필 요약 HoverCard입니다."
              code={`<Drawer open={open} onOpenChange={setOpen}>
  <DrawerTrigger render={<Button />}>하단 시트 열기</DrawerTrigger>
  <DrawerContent>...</DrawerContent>
</Drawer>
<ContextMenu>
  <ContextMenuTrigger>우클릭 영역</ContextMenuTrigger>
  <ContextMenuContent>...</ContextMenuContent>
</ContextMenu>`}
            >
              <div className="grid gap-3.5 lg:grid-cols-[repeat(3,minmax(0,1fr))]">
                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-semibold text-foreground">하단 바텀시트</span>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">
                      선택 상태: {drawerPreset}
                    </p>
                  </div>
                  <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
                    <DrawerTrigger render={<Button variant="outline" />}>
                      <PanelBottomOpenIcon />
                      <span>바텀시트 열기</span>
                    </DrawerTrigger>
                    <DrawerContent>
                      <DrawerHeader>
                        <DrawerTitle>배포 반영 방식 선택</DrawerTitle>
                        <DrawerDescription>
                          모바일과 데스크톱 모두에서 손쉽게 조작하는 무광 하단 시트입니다.
                        </DrawerDescription>
                      </DrawerHeader>
                      <div className="grid gap-2">
                        {["즉시 반영", "점진적 10% 배포", "예약 배포 (오전 9시)"].map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setDrawerPreset(option)}
                            className={cn(
                              "flex min-h-12 items-center justify-between rounded-xl border px-4 text-left text-[15px] font-medium transition-colors duration-150 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                              drawerPreset === option
                                ? "border-primary bg-secondary text-foreground"
                                : "border-border bg-card text-foreground hover:bg-secondary/50",
                            )}
                          >
                            <span>{option}</span>
                            {drawerPreset === option && <Badge>선택됨</Badge>}
                          </button>
                        ))}
                      </div>
                      <DrawerFooter>
                        <DrawerClose render={<Button variant="outline" />}>닫기</DrawerClose>
                        <Button
                          type="button"
                          onClick={() => {
                            toast.success(`${drawerPreset} 설정이 저장되었습니다.`)
                            setDrawerOpen(false)
                          }}
                        >
                          적용하기
                        </Button>
                      </DrawerFooter>
                    </DrawerContent>
                  </Drawer>
                </div>

                <ContextMenu>
                  <ContextMenuTrigger className="flex min-h-36 cursor-context-menu flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border bg-card p-4 text-center transition-colors duration-150 hover:bg-secondary/40">
                    <MousePointerClickIcon className="size-5 text-muted-foreground" />
                    <span className="text-sm font-semibold text-foreground">우클릭 메뉴 영역</span>
                    <span className="text-[15px] text-muted-foreground">
                      이 박스 위에서 오른쪽 클릭해 보세요.
                    </span>
                  </ContextMenuTrigger>
                  <ContextMenuContent>
                    <ContextMenuItem onClick={() => toast.info("항목 링크를 복사했습니다.")}>
                      <CopyIcon />
                      <span>링크 복사</span>
                    </ContextMenuItem>
                    <ContextMenuItem onClick={() => toast.info("이름 편집 모드로 전환했습니다.")}>
                      <PencilIcon />
                      <span>이름 변경</span>
                    </ContextMenuItem>
                    <ContextMenuSeparator />
                    <ContextMenuItem
                      destructive
                      onClick={() => toast.error("선택한 항목을 휴지통으로 옮겼습니다.")}
                    >
                      <Trash2Icon />
                      <span>항목 삭제</span>
                    </ContextMenuItem>
                  </ContextMenuContent>
                </ContextMenu>

                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-semibold text-foreground">호버 미리보기 카드</span>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">
                      아래 담당자 위에 마우스를 올리거나 포커스하세요.
                    </p>
                  </div>
                  <div>
                    <HoverCard>
                      <HoverCardTrigger
                        render={
                          <button
                            type="button"
                            className="inline-flex min-h-11 items-center gap-2.5 rounded-control border border-border bg-secondary px-3.5 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-card outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                          />
                        }
                      >
                        <Avatar initials="서연" size="sm" />
                        <span>@김서연</span>
                      </HoverCardTrigger>
                      <HoverCardContent>
                        <div className="flex items-start gap-3">
                          <Avatar initials="서연" />
                          <div className="flex min-w-0 flex-col gap-1">
                            <div className="flex items-center gap-2">
                              <span className="text-base font-semibold text-foreground">김서연</span>
                              <Badge variant="outline">관리자</Badge>
                            </div>
                            <p className="text-[15px] leading-relaxed text-muted-foreground">
                              디자인 플랫폼 팀 리드. Cove Design Guide 토큰과 접근성 검수를 총괄합니다.
                            </p>
                            <span className="inline-flex items-center gap-1.5 pt-1 text-[13px] text-muted-foreground">
                              <UserCheckIcon className="size-3.5" />
                              <span>2분 전 활성</span>
                            </span>
                          </div>
                        </div>
                      </HoverCardContent>
                    </HoverCard>
                  </div>
                </div>
              </div>
            </CodePreview>

            <CodePreview
              icon={ScrollTextIcon}
              title="단독 접기 영역과 커스텀 스크롤"
              description="고급 옵션을 단독으로 접는 Collapsible과 무광 스크롤 트랙 ScrollArea입니다."
              code={`<Collapsible open={open} onOpenChange={setOpen}>
  <CollapsibleTrigger>세부 헤더 보기</CollapsibleTrigger>
  <CollapsibleContent>...</CollapsibleContent>
</Collapsible>
<ScrollArea className="h-44">...</ScrollArea>`}
            >
              <div className="grid gap-5 md:grid-cols-2">
                <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
                  <Collapsible open={collapsibleOpen} onOpenChange={setCollapsibleOpen}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[15px] font-semibold text-foreground">
                        웹훅 고급 재시도 정책
                      </span>
                      <CollapsibleTrigger className="px-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground">
                        <span>{collapsibleOpen ? "접기" : "펼치기"}</span>
                        <ChevronDownIcon
                          className={cn(
                            "size-4 transition-transform duration-200",
                            collapsibleOpen && "rotate-180",
                          )}
                        />
                      </CollapsibleTrigger>
                    </div>
                    <CollapsibleContent>
                      <div className="mt-3 flex flex-col gap-2 rounded-xl bg-secondary/50 p-3.5 text-[15px] leading-relaxed text-muted-foreground">
                        <p>응답 시간 초과 5초 시 최대 3회까지 지수 백오프로 재전송합니다.</p>
                        <p>연속 실패 5건이 누적되면 경고 팝업과 관리자 이메일을 즉시 발송합니다.</p>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>

                <ScrollArea className="h-44" viewportClassName="p-3">
                  <ul className="flex flex-col divide-y divide-border">
                    {scrollLogs.map((entry) => (
                      <li key={entry} className="py-2.5 text-[15px] text-foreground">
                        {entry}
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </div>
            </CodePreview>
          </>
        )}

        {(showInputs || showOverlays) && showSpatial && <Separator />}

        {showSpatial && (
          <>
            <CodePreview
              icon={GalleryHorizontalEndIcon}
              title="캐러셀과 고정 비율 프레임"
              description="16:9 AspectRatio 프레임 안에서 슬라이드를 부드럽게 넘기는 Carousel입니다."
              code={`<Carousel
  items={slides}
  renderItem={(slide) => (
    <AspectRatio ratio="16/9">...</AspectRatio>
  )}
/>`}
            >
              <Carousel
                items={SAMPLE_CAROUSEL_SLIDES}
                ariaLabel="Cove 핵심 특징 슬라이드"
                renderItem={(slide) => (
                  <AspectRatio ratio="16/9" className="bg-card">
                    <div className="flex h-full flex-col justify-between p-6">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="outline">{slide.ratioLabel}</Badge>
                        <Badge variant="secondary">{slide.metric}</Badge>
                      </div>
                      <div className="flex max-w-lg flex-col gap-2">
                        <h4 className="text-xl font-semibold text-foreground">{slide.title}</h4>
                        <p className="text-[15px] leading-relaxed text-muted-foreground">
                          {slide.caption}
                        </p>
                      </div>
                    </div>
                  </AspectRatio>
                )}
              />
            </CodePreview>

            <CodePreview
              icon={FolderKanbanIcon}
              title="드래그 분할 패널"
              description="중앙 핸들을 드래그하거나 키보드 좌우 방향키로 두 영역의 너비를 조절합니다."
              code={`<ResizableSplit
  initialRatio={40}
  left={<SidebarList />}
  right={<DetailPreview />}
/>`}
            >
              <ResizableSplit
                initialRatio={40}
                left={
                  <div className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-foreground">문서 목록</span>
                    <ul className="flex flex-col gap-1.5 text-[15px] text-muted-foreground">
                      <li className="rounded-xl bg-secondary px-3 py-2 font-medium text-foreground">
                        OKLCH 표면 가이드
                      </li>
                      <li className="rounded-xl px-3 py-2">동심원 곡률 규칙</li>
                      <li className="rounded-xl px-3 py-2">Base UI 접근성 체크</li>
                    </ul>
                  </div>
                }
                right={
                  <div className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-foreground">선택 항목 미리보기</span>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">
                      경계선 핸들을 좌우로 끌어 목록과 본문 비율을 자유롭게 맞출 수 있습니다. 모바일 화면에서는 자동으로 상하 1열로 전환됩니다.
                    </p>
                  </div>
                }
              />
            </CodePreview>
          </>
        )}
      </CardContent>
    </Card>
  )
}

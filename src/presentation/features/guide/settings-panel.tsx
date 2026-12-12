import {
  BellIcon,
  ChevronDownIcon,
  CreditCardIcon,
  PlusIcon,
  SettingsIcon,
  ShieldAlertIcon,
  Trash2Icon,
  UserIcon,
  UsersIcon,
  WebhookIcon,
} from "lucide-react"
import { LayoutGroup, motion } from "motion/react"
import { useMemo, useState } from "react"
import { toast } from "sonner"

import type { DateRange } from "@/domain/calendar"
import {
  INITIAL_SETTINGS_INVOICES,
  INITIAL_SETTINGS_MEMBERS,
  SAMPLE_ROLE_OPTIONS,
  type SettingsMember,
} from "@/domain/ui-kit"
import { ConfirmAction } from "@/presentation/components/confirm-action"
import { Avatar } from "@/presentation/components/ui/avatar"
import { Badge } from "@/presentation/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/presentation/components/ui/breadcrumb"
import { Button } from "@/presentation/components/ui/button"
import { DateRangePicker } from "@/presentation/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/presentation/components/ui/card"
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
import { EmptyState } from "@/presentation/components/ui/empty"
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/presentation/components/ui/field"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/presentation/components/ui/hover-card"
import { Input } from "@/presentation/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/presentation/components/ui/input-group"
import { MultiSelect } from "@/presentation/components/ui/multi-select"
import { NumberField } from "@/presentation/components/ui/number-field"
import { Pagination } from "@/presentation/components/ui/pagination"
import { Separator } from "@/presentation/components/ui/separator"
import { Spinner } from "@/presentation/components/ui/spinner"
import { Switch } from "@/presentation/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/presentation/components/ui/table"
import { Textarea } from "@/presentation/components/ui/textarea"
import { pillSpring } from "@/presentation/lib/motion"
import { cn } from "@/presentation/lib/utils"

type SettingsTab = "profile" | "team" | "billing" | "alerts"

const settingsTabs: { id: SettingsTab; label: string; icon: typeof UserIcon }[] = [
  { id: "profile", label: "프로필", icon: UserIcon },
  { id: "team", label: "팀원", icon: UsersIcon },
  { id: "billing", label: "결제", icon: CreditCardIcon },
  { id: "alerts", label: "알림", icon: BellIcon },
]

export function SettingsPanel() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile")
  const [workspaceName, setWorkspaceName] = useState("아크 스튜디오")
  const [handle, setHandle] = useState("arc-studio")
  const [website, setWebsite] = useState("arc.example")
  const [bio, setBio] = useState("제품 디자인과 프론트엔드 시스템을 함께 운영하는 제품 팀입니다.")
  const [savingProfile, setSavingProfile] = useState(false)

  const [members, setMembers] = useState<SettingsMember[]>([...INITIAL_SETTINGS_MEMBERS])
  const [inviteEmail, setInviteEmail] = useState("")
  const [inviteRoles, setInviteRoles] = useState<string[]>(["design"])
  const [seatLimit, setSeatLimit] = useState(12)

  const [billingRange, setBillingRange] = useState<DateRange>({
    from: "2026-07-01",
    to: "2026-12-31",
  })
  const [invoicePage, setInvoicePage] = useState(1)
  const [cardDrawerOpen, setCardDrawerOpen] = useState(false)
  const [cardLast4, setCardLast4] = useState("4821")
  const [nextCardInput, setNextCardInput] = useState("")

  const [emailDigest, setEmailDigest] = useState(true)
  const [securityAlerts, setSecurityAlerts] = useState(true)
  const [webhookConnected, setWebhookConnected] = useState(false)
  const [advancedOpen, setAdvancedOpen] = useState(false)

  const activeTabMeta = settingsTabs.find((item) => item.id === activeTab) ?? settingsTabs[0]

  const pagedInvoices = useMemo(() => {
    const start = (invoicePage - 1) * 3
    return INITIAL_SETTINGS_INVOICES.slice(start, start + 3)
  }, [invoicePage])

  const saveProfile = () => {
    setSavingProfile(true)
    window.setTimeout(() => {
      setSavingProfile(false)
      toast.success("워크스페이스 프로필을 저장했습니다.")
    }, 650)
  }

  const inviteMember = () => {
    const trimmed = inviteEmail.trim()
    if (!trimmed.includes("@")) {
      toast.error("올바른 이메일 주소를 입력해 주세요.")
      return
    }
    const localName = trimmed.split("@")[0] || "신규"
    const entry: SettingsMember = {
      id: `mem-${Date.now()}`,
      name: localName,
      initials: localName.slice(0, 2).toUpperCase(),
      email: trimmed,
      role: inviteRoles.includes("security") ? "관리자" : "편집자",
      team: "초대됨",
      lastActive: "방금 초대됨",
    }
    setMembers((prev) => [entry, ...prev])
    setInviteEmail("")
    toast.success(`${trimmed} 초대 메일을 보냈습니다.`)
  }

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="flex items-center gap-2.5">
            <SettingsIcon className="size-5 text-muted-foreground" />
            <span>워크스페이스 설정</span>
          </CardTitle>

          <Breadcrumb className="w-auto">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink onClick={() => setActiveTab("profile")}>설정</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{activeTabMeta.label}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <LayoutGroup id="settings-subtabs">
          <div
            role="tablist"
            aria-label="설정 분류"
            className="grid w-full grid-cols-4 items-center gap-1 rounded-track border border-border bg-secondary p-1 sm:inline-flex sm:w-fit"
          >
            {settingsTabs.map((item) => {
              const Icon = item.icon
              const active = activeTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "relative inline-flex min-h-10 items-center justify-center gap-1.5 rounded-control px-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:gap-2 sm:px-4 sm:text-sm",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="settings-tab-pill"
                      transition={pillSpring}
                      className="absolute inset-0 rounded-control border border-border bg-card"
                    />
                  )}
                  <Icon className="relative z-10 size-4" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              )
            })}
          </div>
        </LayoutGroup>
      </CardHeader>

      <CardContent className="flex flex-col gap-6">
        {activeTab === "profile" && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-4 rounded-2xl bg-secondary/45 p-5">
              <Avatar initials="아크" />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="text-base font-semibold text-foreground">{workspaceName}</p>
                <p className="text-[15px] text-muted-foreground">
                  https://{website} / @{handle}
                </p>
              </div>
              <Badge variant="outline">프로 플랜</Badge>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="settings-name">워크스페이스 이름</FieldLabel>
                <Input
                  id="settings-name"
                  value={workspaceName}
                  onChange={(event) => setWorkspaceName(event.target.value)}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="settings-handle">고유 핸들</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>@</InputGroupAddon>
                  <InputGroupInput
                    id="settings-handle"
                    value={handle}
                    onChange={(event) => setHandle(event.target.value)}
                  />
                </InputGroup>
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="settings-website">대표 도메인</FieldLabel>
              <InputGroup>
                <InputGroupAddon>https://</InputGroupAddon>
                <InputGroupInput
                  id="settings-website"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                />
              </InputGroup>
            </Field>

            <Field>
              <FieldLabel htmlFor="settings-bio">팀 소개</FieldLabel>
              <Textarea
                id="settings-bio"
                rows={3}
                value={bio}
                onChange={(event) => setBio(event.target.value)}
              />
              <FieldDescription>초대 메일과 공개 문서 하단에 표시됩니다.</FieldDescription>
            </Field>

            <div className="flex justify-end">
              <Button type="button" disabled={savingProfile} onClick={saveProfile}>
                {savingProfile ? (
                  <>
                    <Spinner size="sm" className="text-primary-foreground" />
                    <span>저장 중</span>
                  </>
                ) : (
                  <span>변경 사항 저장</span>
                )}
              </Button>
            </div>
          </div>
        )}

        {activeTab === "team" && (
          <div className="flex flex-col gap-6">
            <div className="grid gap-4 rounded-2xl bg-secondary/45 p-5 lg:grid-cols-[1fr_1fr_auto]">
              <Field>
                <FieldLabel htmlFor="invite-email">초대 이메일</FieldLabel>
                <Input
                  id="invite-email"
                  type="email"
                  placeholder="member@company.example"
                  value={inviteEmail}
                  onChange={(event) => setInviteEmail(event.target.value)}
                />
              </Field>

              <Field>
                <FieldLabel>부여 권한</FieldLabel>
                <MultiSelect
                  options={SAMPLE_ROLE_OPTIONS}
                  value={inviteRoles}
                  onChange={setInviteRoles}
                />
              </Field>

              <div className="flex items-end">
                <Button type="button" className="w-full lg:w-auto" onClick={inviteMember}>
                  <PlusIcon />
                  <span>팀원 초대</span>
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-5 py-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-base font-semibold text-foreground">최대 좌석 한도</span>
                <span className="text-[15px] text-muted-foreground">
                  현재 {members.length}명 사용 중, 우클릭으로 멤버 역할을 바꿀 수 있습니다.
                </span>
              </div>
              <NumberField
                value={seatLimit}
                onValueChange={setSeatLimit}
                min={members.length}
                max={100}
                unit="석"
                ariaLabel="최대 좌석 한도"
              />
            </div>

            <div className="flex flex-col gap-2.5">
              {members.map((member) => (
                <ContextMenu key={member.id}>
                  <ContextMenuTrigger className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-secondary/45 px-4 py-3.5 transition-colors duration-150 hover:bg-secondary/70">
                    <div className="flex items-center gap-3">
                      <HoverCard>
                        <HoverCardTrigger
                          render={
                            <button
                              type="button"
                              className="inline-flex items-center gap-3 rounded-xl text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                            />
                          }
                        >
                          <Avatar initials={member.initials} />
                          <span className="flex flex-col">
                            <span className="text-base font-semibold text-foreground">
                              {member.name}
                            </span>
                            <span className="text-sm text-muted-foreground">{member.email}</span>
                          </span>
                        </HoverCardTrigger>
                        <HoverCardContent>
                          <div className="flex flex-col gap-1.5">
                            <span className="text-base font-semibold text-foreground">
                              {member.name}
                            </span>
                            <p className="text-[15px] text-muted-foreground">
                              소속 팀: {member.team}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              최근 활동: {member.lastActive}
                            </p>
                          </div>
                        </HoverCardContent>
                      </HoverCard>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{member.role}</Badge>
                      <span className="text-sm text-muted-foreground">{member.lastActive}</span>
                    </div>
                  </ContextMenuTrigger>

                  <ContextMenuContent>
                    <ContextMenuItem
                      onClick={() => {
                        setMembers((prev) =>
                          prev.map((m) => (m.id === member.id ? { ...m, role: "관리자" } : m)),
                        )
                        toast.success(`${member.name} 권한을 관리자로 변경했습니다.`)
                      }}
                    >
                      관리자로 승격
                    </ContextMenuItem>
                    <ContextMenuItem
                      onClick={() => {
                        setMembers((prev) =>
                          prev.map((m) => (m.id === member.id ? { ...m, role: "조회자" } : m)),
                        )
                        toast.info(`${member.name} 권한을 조회자로 변경했습니다.`)
                      }}
                    >
                      조회자로 변경
                    </ContextMenuItem>
                    <ContextMenuSeparator />
                    <ContextMenuItem
                      destructive
                      onClick={() => {
                        setMembers((prev) => prev.filter((m) => m.id !== member.id))
                        toast.error(`${member.name} 멤버를 제거했습니다.`)
                      }}
                    >
                      <Trash2Icon />
                      <span>팀에서 제거</span>
                    </ContextMenuItem>
                  </ContextMenuContent>
                </ContextMenu>
              ))}
            </div>
          </div>
        )}

        {activeTab === "billing" && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-secondary/45 p-5">
              <div className="flex items-center gap-3.5">
                <span
                  aria-hidden
                  className="flex size-11 items-center justify-center rounded-2xl border border-border bg-card text-foreground"
                >
                  <CreditCardIcon className="size-5" />
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="text-base font-semibold text-foreground">
                    법인 카드 끝자리 {cardLast4}
                  </span>
                  <span className="text-[15px] text-muted-foreground">
                    매월 1일 자동 결제, 프로 워크스페이스 {seatLimit}석 기준
                  </span>
                </div>
              </div>

              <Drawer open={cardDrawerOpen} onOpenChange={setCardDrawerOpen}>
                <DrawerTrigger render={<Button variant="outline" />}>결제 수단 변경</DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <DrawerTitle>결제 카드 변경</DrawerTitle>
                    <DrawerDescription>
                      새 카드 뒷자리 4자리를 입력하면 다음 청구일부터 적용됩니다.
                    </DrawerDescription>
                  </DrawerHeader>
                  <Field>
                    <FieldLabel htmlFor="next-card-digits">카드 끝자리 4자리</FieldLabel>
                    <Input
                      id="next-card-digits"
                      inputMode="numeric"
                      maxLength={4}
                      placeholder="예: 9042"
                      value={nextCardInput}
                      onChange={(event) =>
                        setNextCardInput(event.target.value.replace(/\D/g, "").slice(0, 4))
                      }
                    />
                  </Field>
                  <DrawerFooter>
                    <DrawerClose render={<Button variant="outline" />}>취소</DrawerClose>
                    <Button
                      type="button"
                      onClick={() => {
                        if (nextCardInput.length !== 4) {
                          toast.error("숫자 4자리를 입력해 주세요.")
                          return
                        }
                        setCardLast4(nextCardInput)
                        setNextCardInput("")
                        setCardDrawerOpen(false)
                        toast.success(`결제 카드를 끝자리 ${nextCardInput}로 변경했습니다.`)
                      }}
                    >
                      카드 저장
                    </Button>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-base font-semibold text-foreground">청구 내역</span>
              <div className="w-full sm:w-72">
                <DateRangePicker value={billingRange} onChange={setBillingRange} />
              </div>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>청구 번호</TableHead>
                  <TableHead>발행일</TableHead>
                  <TableHead>요금제</TableHead>
                  <TableHead className="text-right">금액</TableHead>
                  <TableHead className="text-right">상태</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pagedInvoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell className="font-medium text-foreground">{invoice.id}</TableCell>
                    <TableCell className="metric-figure text-muted-foreground">
                      {invoice.date}
                    </TableCell>
                    <TableCell>{invoice.plan}</TableCell>
                    <TableCell className="metric-figure text-right font-medium">
                      {invoice.amount}
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline">{invoice.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <Pagination page={invoicePage} totalPages={2} onPageChange={setInvoicePage} />
          </div>
        )}

        {activeTab === "alerts" && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col divide-y divide-border rounded-2xl bg-secondary/45 px-5">
              <Field orientation="horizontal" className="items-center justify-between py-4">
                <FieldContent>
                  <FieldLabel htmlFor="alert-digest">주간 요약 이메일</FieldLabel>
                  <FieldDescription>매주 월요일 오전 9시에 핵심 지표 요약을 보냅니다.</FieldDescription>
                </FieldContent>
                <Switch
                  id="alert-digest"
                  checked={emailDigest}
                  onCheckedChange={(checked) => {
                    setEmailDigest(checked)
                    toast.info(checked ? "주간 요약을 켰습니다." : "주간 요약을 껐습니다.")
                  }}
                />
              </Field>

              <Field orientation="horizontal" className="items-center justify-between py-4">
                <FieldContent>
                  <FieldLabel htmlFor="alert-security">보안 위험 즉시 알림</FieldLabel>
                  <FieldDescription>권한 변경이나 API 키 폐기 시 즉시 경고합니다.</FieldDescription>
                </FieldContent>
                <Switch
                  id="alert-security"
                  checked={securityAlerts}
                  onCheckedChange={(checked) => {
                    setSecurityAlerts(checked)
                    toast.warning(
                      checked ? "보안 알림이 활성화되었습니다." : "보안 알림이 꺼졌습니다.",
                    )
                  }}
                />
              </Field>
            </div>

            {!webhookConnected ? (
              <EmptyState
                icon={WebhookIcon}
                title="연결된 실시간 웹훅이 없습니다"
                description="슬랙이나 내부 모니터링 주소를 연결하면 배포와 한도 경고를 실시간으로 받을 수 있습니다."
                action={
                  <Button
                    type="button"
                    onClick={() => {
                      setWebhookConnected(true)
                      toast.success("기본 웹훅 엔드포인트를 연결했습니다.")
                    }}
                  >
                    웹훅 연결하기
                  </Button>
                }
              />
            ) : (
              <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <WebhookIcon className="size-4 text-muted-foreground" />
                    <span className="text-base font-semibold text-foreground">
                      운영 알림 웹훅 연결됨
                    </span>
                    <Badge variant="secondary">활성</Badge>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setWebhookConnected(false)
                      toast.info("웹훅 연결을 해제했습니다.")
                    }}
                  >
                    연결 해제
                  </Button>
                </div>

                <Collapsible open={advancedOpen} onOpenChange={setAdvancedOpen}>
                  <CollapsibleTrigger className="px-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground">
                    <span>서명 검증 고급 설정</span>
                    <ChevronDownIcon
                      className={cn(
                        "size-4 transition-transform duration-200",
                        advancedOpen && "rotate-180",
                      )}
                    />
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <p className="mt-2 rounded-xl bg-secondary/45 p-3.5 text-[15px] leading-relaxed text-muted-foreground">
                      모든 요청 헤더에 X-Cove-Signature SHA-256 서명을 포함해 전송합니다.
                    </p>
                  </CollapsibleContent>
                </Collapsible>
              </div>
            )}

            <Separator />

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-danger-stroke bg-danger-surface p-5">
              <div className="flex items-start gap-3">
                <ShieldAlertIcon className="mt-0.5 size-5 shrink-0 text-danger-foreground" />
                <div className="flex flex-col gap-1">
                  <span className="text-base font-semibold text-danger-foreground">
                    워크스페이스 영구 삭제
                  </span>
                  <p className="text-[15px] leading-relaxed text-danger-foreground/90">
                    모든 API 키와 청구 이력이 즉시 비활성화되며 되돌릴 수 없습니다.
                  </p>
                </div>
              </div>

              <ConfirmAction
                destructive
                label="워크스페이스 삭제"
                title="워크스페이스를 영구 삭제할까요?"
                description="삭제 후에는 모든 팀원 접근과 API 호출이 즉시 차단됩니다."
                confirmLabel="영구 삭제"
                onConfirm={() => {
                  toast.error("시연 환경이므로 실제 삭제는 차단되었습니다.")
                }}
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

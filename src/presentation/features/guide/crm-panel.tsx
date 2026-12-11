import {
  ArrowUpDownIcon,
  Building2Icon,
  CalendarIcon,
  CheckCircle2Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleDotIcon,
  EyeIcon,
  FilterIcon,
  InboxIcon,
  MailIcon,
  MoreHorizontalIcon,
  PauseCircleIcon,
  PlusIcon,
  RotateCwIcon,
  SearchIcon,
  Trash2Icon,
  TrendingUpIcon,
  UserIcon,
  UsersIcon,
  WalletIcon,
} from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useEffect, useMemo, useState, type FormEvent } from "react"
import { toast } from "sonner"

import { formatKoreanDate } from "@/domain/calendar"
import {
  CRM_STAGE_LABELS,
  INITIAL_CRM_ACCOUNTS,
  createCrmAccount,
  filterAndSortAccounts,
  formatAmountInput,
  formatKRW,
  paginateItems,
  parseAmountInput,
  removeAccountsByIds,
  updateAccountFollowUp,
  updateAccountsStage,
  type CrmAccount,
  type CrmSortKey,
  type CrmStage,
  type SortDirection,
} from "@/domain/crm"
import { formatDate } from "@/domain/date-format"
import { CopyButton } from "@/presentation/components/copy-button"
import { Avatar } from "@/presentation/components/ui/avatar"
import { Badge } from "@/presentation/components/ui/badge"
import { Button } from "@/presentation/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/presentation/components/ui/card"
import { Checkbox } from "@/presentation/components/ui/checkbox"
import { DatePicker } from "@/presentation/components/ui/date-picker"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/presentation/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/presentation/components/ui/dropdown-menu"
import { Field, FieldGroup, FieldLabel } from "@/presentation/components/ui/field"
import { Input } from "@/presentation/components/ui/input"
import { Progress } from "@/presentation/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/presentation/components/ui/select"
import { Separator } from "@/presentation/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/presentation/components/ui/table"
import { Textarea } from "@/presentation/components/ui/textarea"
import { ActionTooltip } from "@/presentation/components/ui/tooltip"
import { panelEase } from "@/presentation/lib/motion"

type StageFilter = CrmStage | "all"

const stageFilterLabels: Record<StageFilter, string> = {
  all: "전체 단계",
  lead: "신규",
  qualified: "상담",
  won: "계약",
  paused: "보류",
}

const stageBadgeVariant: Record<CrmStage, "default" | "secondary" | "outline" | "destructive"> = {
  won: "default",
  qualified: "secondary",
  lead: "outline",
  paused: "destructive",
}

const PAGE_SIZE = 4

export function CrmPanel() {
  const [accounts, setAccounts] = useState<CrmAccount[]>(() => [...INITIAL_CRM_ACCOUNTS])
  const [query, setQuery] = useState("")
  const [stage, setStage] = useState<StageFilter>("all")
  const [sortBy, setSortBy] = useState<CrmSortKey>("amount")
  const [sortDir, setSortDir] = useState<SortDirection>("desc")
  const [page, setPage] = useState(1)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const [renderedAccount, setRenderedAccount] = useState<CrmAccount | null>(null)
  const [createOpen, setCreateOpen] = useState(false)
  const [newCompany, setNewCompany] = useState("")
  const [newOwner, setNewOwner] = useState("")
  const [newEmail, setNewEmail] = useState("")
  const [newAmount, setNewAmount] = useState(() => formatAmountInput("12000000"))
  const [newStage, setNewStage] = useState<CrmStage>("lead")
  const [newFollowUp, setNewFollowUp] = useState("2026-12-24")

  const filtered = useMemo(
    () => filterAndSortAccounts(accounts, { query, stage, sortBy, sortDir }),
    [accounts, query, stage, sortBy, sortDir],
  )

  const paged = useMemo(() => paginateItems(filtered, page, PAGE_SIZE), [filtered, page])
  const totalPipeline = useMemo(
    () => filtered.reduce((sum, item) => sum + item.amount, 0),
    [filtered],
  )
  const activeAccount = useMemo(
    () => accounts.find((item) => item.id === activeId) ?? null,
    [accounts, activeId],
  )

  useEffect(() => {
    if (activeAccount) {
      setRenderedAccount(activeAccount)
    }
  }, [activeAccount])

  const displayedAccount = activeAccount ?? renderedAccount

  const visibleIds = paged.items.map((item) => item.id)
  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id))
  const someVisibleSelected =
    !allVisibleSelected && visibleIds.some((id) => selectedIds.includes(id))

  const toggleAllVisible = (checked: boolean) => {
    if (checked) {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])))
      return
    }
    setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)))
  }

  const toggleRow = (id: string, checked: boolean) => {
    setSelectedIds((prev) => (checked ? [...prev, id] : prev.filter((item) => item !== id)))
  }

  const changeStage = (ids: string[], nextStage: CrmStage) => {
    setAccounts((prev) => updateAccountsStage(prev, ids, nextStage))
    toast.success(`${ids.length}건을 ${CRM_STAGE_LABELS[nextStage]} 단계로 변경했습니다.`)
  }

  const removeRows = (ids: string[]) => {
    setAccounts((prev) => removeAccountsByIds(prev, ids))
    setSelectedIds((prev) => prev.filter((id) => !ids.includes(id)))
    if (activeId && ids.includes(activeId)) setActiveId(null)
    toast.success(`${ids.length}건을 목록에서 제거했습니다.`)
  }

  const toggleSort = (key: CrmSortKey) => {
    if (sortBy === key) {
      setSortDir((prev) => (prev === "desc" ? "asc" : "desc"))
      return
    }
    setSortBy(key)
    setSortDir("desc")
  }

  const updateNote = (id: string, note: string) => {
    setAccounts((prev) => prev.map((item) => (item.id === id ? { ...item, note } : item)))
  }

  const submitCreate = (event: FormEvent) => {
    event.preventDefault()
    if (!newCompany.trim() || !newOwner.trim()) return
    const parsedAmount = parseAmountInput(newAmount)
    setAccounts((prev) =>
      createCrmAccount(prev, {
        id: `crm-${Date.now()}`,
        company: newCompany,
        owner: newOwner,
        email: newEmail,
        stage: newStage,
        amount: parsedAmount,
        followUpDate: newFollowUp,
        nowIso: new Date().toISOString(),
      }),
    )
    toast.success(`${newCompany.trim()} 고객을 등록했습니다.`)
    setNewCompany("")
    setNewOwner("")
    setNewEmail("")
    setNewAmount(formatAmountInput("12000000"))
    setNewStage("lead")
    setCreateOpen(false)
    setPage(1)
  }

  const resetView = () => {
    setQuery("")
    setStage("all")
    setPage(1)
    if (accounts.length === 0) {
      setAccounts([...INITIAL_CRM_ACCOUNTS])
      toast.success("샘플 고객 데이터를 복원했습니다.")
    }
  }

  const renderRowMenu = (account: CrmAccount) => (
    <DropdownMenu>
      <ActionTooltip content="고객 작업">
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`${account.company} 작업 메뉴`}
            />
          }
        >
          <MoreHorizontalIcon />
        </DropdownMenuTrigger>
      </ActionTooltip>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={() => setActiveId(account.id)}>
          <EyeIcon />
          상세 보기
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => changeStage([account.id], "won")}>
          <CheckCircle2Icon />
          계약 완료 처리
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => changeStage([account.id], "paused")}>
          <PauseCircleIcon />
          보류 처리
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem destructive onClick={() => removeRows([account.id])}>
          <Trash2Icon />
          목록에서 삭제
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2.5">
          <UsersIcon className="size-5 text-muted-foreground" />
          <span>CRM 고객 표</span>
        </CardTitle>
        <CardAction>
          <div className="flex items-center gap-3">
            <span className="metric-figure hidden items-center gap-1.5 text-sm font-semibold text-foreground sm:inline-flex">
              <WalletIcon className="size-4 text-muted-foreground" />
              {formatKRW(totalPipeline)}
            </span>
            <Button type="button" size="sm" onClick={() => setCreateOpen(true)}>
              <PlusIcon />
              고객 추가
            </Button>
          </div>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col gap-5">
        <div className="grid gap-2.5 sm:grid-cols-[1fr_10.5rem_auto]">
          <div className="relative">
            <SearchIcon
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              aria-label="고객 검색"
              className="pl-10"
              placeholder="고객사, 담당자, 이메일 검색"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(1)
              }}
            />
          </div>

          <Select<StageFilter>
            items={stageFilterLabels}
            value={stage}
            onValueChange={(value) => {
              if (!value) return
              setStage(value)
              setPage(1)
            }}
          >
            <SelectTrigger aria-label="단계 필터">
              <FilterIcon className="size-4 shrink-0 text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체 단계</SelectItem>
              <SelectItem value="lead">신규</SelectItem>
              <SelectItem value="qualified">상담</SelectItem>
              <SelectItem value="won">계약</SelectItem>
              <SelectItem value="paused">보류</SelectItem>
            </SelectContent>
          </Select>

          <Button
            type="button"
            variant="outline"
            onClick={() => toggleSort(sortBy === "amount" ? "probability" : "amount")}
          >
            <ArrowUpDownIcon />
            <span>{sortBy === "amount" ? "규모순" : "성사율순"}</span>
          </Button>
        </div>

        <AnimatePresence initial={false}>
          {selectedIds.length > 0 && (
            <motion.div
              key="bulk-bar"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={panelEase}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-secondary/60 px-4 py-2.5">
                <span className="metric-figure text-sm font-medium text-foreground">
                  {selectedIds.length}건 선택됨
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      changeStage(selectedIds, "won")
                      setSelectedIds([])
                    }}
                  >
                    <CheckCircle2Icon />
                    계약 전환
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    onClick={() => removeRows(selectedIds)}
                  >
                    <Trash2Icon />
                    선택 삭제
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {paged.items.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border px-6 py-10 text-center">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-secondary text-muted-foreground">
              <InboxIcon className="size-5" />
            </span>
            <p className="text-sm font-medium text-foreground">표시할 고객이 없습니다.</p>
            <Button type="button" variant="outline" size="sm" onClick={resetView}>
              <RotateCwIcon />
              {accounts.length === 0 ? "샘플 복원" : "필터 초기화"}
            </Button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-3 md:hidden">
              {paged.items.map((account) => {
                const checked = selectedIds.includes(account.id)
                return (
                  <div
                    key={account.id}
                    className="flex flex-col gap-3 rounded-2xl border border-border bg-secondary/35 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <Checkbox
                          aria-label={`${account.company} 선택`}
                          checked={checked}
                          onCheckedChange={(value) => toggleRow(account.id, value)}
                          className="mt-1"
                        />
                        <button
                          type="button"
                          onClick={() => setActiveId(account.id)}
                          className="flex flex-col text-left outline-none"
                        >
                          <span className="font-semibold text-foreground">{account.company}</span>
                          <span className="text-[13px] text-muted-foreground">{account.email}</span>
                        </button>
                      </div>
                      {renderRowMenu(account)}
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-sm text-foreground">
                        <Avatar initials={account.initials} size="sm" />
                        <span>{account.owner}</span>
                      </span>
                      <Badge variant={stageBadgeVariant[account.stage]}>
                        {CRM_STAGE_LABELS[account.stage]}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <span className="metric-figure text-sm font-semibold text-foreground">
                        {formatKRW(account.amount)}
                      </span>
                      <div className="flex w-28 items-center gap-2">
                        <Progress
                          value={account.probability}
                          tone={account.stage === "paused" ? "danger" : "default"}
                        />
                        <span className="metric-figure text-[13px] text-muted-foreground">
                          {account.probability}%
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="hidden md:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-10">
                      <Checkbox
                        aria-label="현재 페이지 전체 선택"
                        checked={allVisibleSelected}
                        indeterminate={someVisibleSelected}
                        onCheckedChange={toggleAllVisible}
                      />
                    </TableHead>
                    <TableHead>
                      <span className="inline-flex items-center gap-1.5">
                        <Building2Icon className="size-3.5" />
                        고객사
                      </span>
                    </TableHead>
                    <TableHead>
                      <span className="inline-flex items-center gap-1.5">
                        <UserIcon className="size-3.5" />
                        담당자
                      </span>
                    </TableHead>
                    <TableHead>
                      <span className="inline-flex items-center gap-1.5">
                        <CircleDotIcon className="size-3.5" />
                        단계
                      </span>
                    </TableHead>
                    <TableHead className="text-right">
                      <span className="inline-flex items-center gap-1.5">
                        <WalletIcon className="size-3.5" />
                        규모
                      </span>
                    </TableHead>
                    <TableHead>
                      <span className="inline-flex items-center gap-1.5">
                        <TrendingUpIcon className="size-3.5" />
                        성사율
                      </span>
                    </TableHead>
                    <TableHead className="text-right">작업</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paged.items.map((account) => {
                    const checked = selectedIds.includes(account.id)
                    return (
                      <TableRow key={account.id} data-state={checked ? "selected" : undefined}>
                        <TableCell>
                          <Checkbox
                            aria-label={`${account.company} 선택`}
                            checked={checked}
                            onCheckedChange={(value) => toggleRow(account.id, value)}
                          />
                        </TableCell>
                        <TableCell>
                          <button
                            type="button"
                            onClick={() => setActiveId(account.id)}
                            className="flex flex-col text-left outline-none hover:underline focus-visible:underline"
                          >
                            <span className="font-semibold text-foreground">{account.company}</span>
                            <span className="text-[13px] text-muted-foreground">
                              {account.email}
                            </span>
                          </button>
                        </TableCell>
                        <TableCell>
                          <span className="inline-flex items-center gap-2">
                            <Avatar initials={account.initials} size="sm" />
                            <span>{account.owner}</span>
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge variant={stageBadgeVariant[account.stage]}>
                            {CRM_STAGE_LABELS[account.stage]}
                          </Badge>
                        </TableCell>
                        <TableCell className="metric-figure text-right font-medium">
                          {formatKRW(account.amount)}
                        </TableCell>
                        <TableCell>
                          <div className="flex w-28 items-center gap-2.5">
                            <Progress
                              value={account.probability}
                              tone={account.stage === "paused" ? "danger" : "default"}
                            />
                            <span className="metric-figure text-[13px] text-muted-foreground">
                              {account.probability}%
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">{renderRowMenu(account)}</TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          </>
        )}

        <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
          <span className="metric-figure text-sm text-muted-foreground">총 {paged.total}건</span>
          <div className="flex items-center gap-2">
            <ActionTooltip content="이전 페이지">
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                aria-label="이전 페이지"
                disabled={paged.page <= 1}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
              >
                <ChevronLeftIcon />
              </Button>
            </ActionTooltip>
            <span className="metric-figure min-w-10 text-center text-sm font-medium text-foreground">
              {paged.page}/{paged.totalPages}
            </span>
            <ActionTooltip content="다음 페이지">
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                aria-label="다음 페이지"
                disabled={paged.page >= paged.totalPages}
                onClick={() => setPage((current) => Math.min(paged.totalPages, current + 1))}
              >
                <ChevronRightIcon />
              </Button>
            </ActionTooltip>
          </div>
        </div>
      </CardContent>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>새 고객 등록</DialogTitle>
            <DialogDescription>CRM 파이프라인에 새 거래를 추가합니다.</DialogDescription>
          </DialogHeader>
          <form onSubmit={submitCreate}>
            <FieldGroup>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="crm-new-company">고객사</FieldLabel>
                  <Input
                    id="crm-new-company"
                    required
                    placeholder="예: 루멘 웍스"
                    value={newCompany}
                    onChange={(event) => setNewCompany(event.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="crm-new-owner">담당자</FieldLabel>
                  <Input
                    id="crm-new-owner"
                    required
                    placeholder="예: 송하준"
                    value={newOwner}
                    onChange={(event) => setNewOwner(event.target.value)}
                  />
                </Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="crm-new-email">이메일</FieldLabel>
                  <Input
                    id="crm-new-email"
                    type="email"
                    placeholder="ops@company.example"
                    value={newEmail}
                    onChange={(event) => setNewEmail(event.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="crm-new-amount">예상 규모 (원)</FieldLabel>
                  <Input
                    id="crm-new-amount"
                    inputMode="numeric"
                    className="metric-figure"
                    placeholder="0"
                    value={newAmount}
                    onChange={(event) => setNewAmount(formatAmountInput(event.target.value))}
                  />
                </Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel>진행 단계</FieldLabel>
                  <Select<CrmStage>
                    items={CRM_STAGE_LABELS}
                    value={newStage}
                    onValueChange={(value) => {
                      if (value) setNewStage(value)
                    }}
                  >
                    <SelectTrigger aria-label="신규 고객 단계">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lead">신규</SelectItem>
                      <SelectItem value="qualified">상담</SelectItem>
                      <SelectItem value="won">계약</SelectItem>
                      <SelectItem value="paused">보류</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel>후속 미팅일</FieldLabel>
                  <DatePicker
                    ariaLabel="신규 고객 후속 미팅일"
                    value={newFollowUp}
                    onChange={setNewFollowUp}
                  />
                </Field>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>
                  취소
                </Button>
                <Button type="submit" disabled={!newCompany.trim() || !newOwner.trim()}>
                  <PlusIcon />
                  등록
                </Button>
              </div>
            </FieldGroup>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={activeAccount !== null}
        onOpenChange={(open) => !open && setActiveId(null)}
        onOpenChangeComplete={(open) => {
          if (!open) setRenderedAccount(null)
        }}
      >
        <DialogContent variant="sheet">
          {displayedAccount && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <Avatar initials={displayedAccount.initials} />
                  <div className="min-w-0">
                    <DialogTitle>{displayedAccount.company}</DialogTitle>
                    <DialogDescription>{displayedAccount.owner} 담당</DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="grid grid-cols-2 gap-3 rounded-2xl bg-secondary/45 p-4">
                <div>
                  <p className="text-[13px] text-muted-foreground">계약 규모</p>
                  <p className="metric-figure mt-1 text-base font-semibold text-foreground">
                    {formatKRW(displayedAccount.amount)}
                  </p>
                </div>
                <div>
                  <p className="text-[13px] text-muted-foreground">최근 갱신</p>
                  <p className="metric-figure mt-1 text-sm font-medium text-foreground">
                    {formatDate(displayedAccount.updatedAt)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-card px-3.5 py-2.5">
                <span className="inline-flex min-w-0 items-center gap-2 text-sm text-foreground">
                  <MailIcon className="size-4 shrink-0 text-muted-foreground" />
                  <span className="truncate">{displayedAccount.email}</span>
                </span>
                <CopyButton value={displayedAccount.email} label="이메일 복사" iconOnly />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-foreground">진행 단계</span>
                  <Select<CrmStage>
                    items={CRM_STAGE_LABELS}
                    value={displayedAccount.stage}
                    onValueChange={(value) => {
                      if (value) changeStage([displayedAccount.id], value)
                    }}
                  >
                    <SelectTrigger aria-label="상세 진행 단계">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lead">신규</SelectItem>
                      <SelectItem value="qualified">상담</SelectItem>
                      <SelectItem value="won">계약</SelectItem>
                      <SelectItem value="paused">보류</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                    <CalendarIcon className="size-3.5 text-muted-foreground" />
                    후속 미팅일
                  </span>
                  <DatePicker
                    ariaLabel="후속 미팅일 변경"
                    value={displayedAccount.followUpDate}
                    onChange={(next) => {
                      setAccounts((prev) => updateAccountFollowUp(prev, displayedAccount.id, next))
                      toast.success(`미팅일 변경: ${formatKoreanDate(next)}`)
                    }}
                  />
                </div>
              </div>

              <Separator />

              <div className="flex flex-col gap-2">
                <span className="text-sm font-medium text-foreground">상담 메모</span>
                <Textarea
                  aria-label="상담 메모"
                  value={displayedAccount.note}
                  onChange={(event) => updateNote(displayedAccount.id, event.target.value)}
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  )
}

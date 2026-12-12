import {
  BanIcon,
  CalendarIcon,
  CheckCircle2Icon,
  CheckIcon,
  ClockIcon,
  HashIcon,
  KeyRoundIcon,
  PlusIcon,
  RotateCwIcon,
  ShieldAlertIcon,
  TagIcon,
  Trash2Icon,
} from "lucide-react"
import { AnimatePresence, LayoutGroup, motion } from "motion/react"
import { useRef, useState, type FormEvent } from "react"
import { toast } from "sonner"

import type { ApiKey } from "@/domain/api-key"
import { formatDate } from "@/domain/date-format"
import { ConfirmAction } from "@/presentation/components/confirm-action"
import { CopyButton } from "@/presentation/components/copy-button"
import { Alert, AlertDescription, AlertTitle } from "@/presentation/components/ui/alert"
import { Badge } from "@/presentation/components/ui/badge"
import { Button } from "@/presentation/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/presentation/components/ui/card"
import { Input } from "@/presentation/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/presentation/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/presentation/components/ui/tabs"
import { ActionTooltip } from "@/presentation/components/ui/tooltip"
import type { ApiKeysController } from "@/presentation/hooks/use-api-keys"
import { panelEase, pillSpring } from "@/presentation/lib/motion"

const MotionRow = motion.create(TableRow)

type ListPanelProps = {
  controller: ApiKeysController
}

export function ListPanel({ controller }: ListPanelProps) {
  const [name, setName] = useState("")
  const [view, setView] = useState<"active" | "revoked">("active")
  const keyText = useRef<HTMLElement>(null)

  const trimmed = name.trim()

  const handleCreate = (event: FormEvent) => {
    event.preventDefault()
    if (!trimmed) return
    if (controller.createKey(trimmed)) {
      setName("")
      setView("active")
    }
  }

  const handleRevoke = (target: ApiKey) => {
    controller.revokeKey(target)
    toast.success(`${target.name} 폐기됨`)
  }

  const handleRemove = (target: ApiKey) => {
    controller.removeKey(target)
    toast.success(`${target.name} 삭제됨`)
  }

  const handlePurge = () => {
    const removedCount = controller.purgeRevoked()
    toast.success(`폐기 키 ${removedCount}개 삭제됨`)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2.5">
          <KeyRoundIcon className="size-5 text-muted-foreground" />
          <span>목록과 모션</span>
        </CardTitle>
        <CardAction>
          <span className="metric-figure inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
            <CheckCircle2Icon className="size-4 text-muted-foreground" />
            {controller.active.length}
          </span>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <form className="flex flex-col gap-2.5 sm:flex-row" onSubmit={handleCreate}>
          <div className="relative flex-1">
            <KeyRoundIcon
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              aria-label="키 이름"
              className="pl-10"
              placeholder="키 이름 (worker-agent)"
              maxLength={64}
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>
          <Button type="submit" disabled={trimmed === ""}>
            <PlusIcon />
            추가
          </Button>
        </form>

        <AnimatePresence initial={false}>
          {controller.revealed && (
            <motion.div
              key={controller.revealed.id + controller.revealed.prefix}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={panelEase}
              className="overflow-hidden"
            >
              <Alert>
                <ShieldAlertIcon />
                <AlertTitle>{controller.revealed.name}</AlertTitle>
                <AlertDescription className="flex flex-col gap-3">
                  <span>지금 한 번만 표시됩니다.</span>
                  <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2">
                    <code
                      ref={keyText}
                      className="min-w-0 flex-1 text-[13px] break-all text-foreground select-all"
                    >
                      {controller.revealed.secret}
                    </code>
                    <CopyButton
                      value={controller.revealed.secret}
                      label="키 복사"
                      iconOnly
                      selectTarget={keyText}
                    />
                    <ActionTooltip content="저장 완료">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label="저장 완료"
                        onClick={controller.dismissRevealed}
                      >
                        <CheckIcon />
                      </Button>
                    </ActionTooltip>
                  </div>
                </AlertDescription>
              </Alert>
            </motion.div>
          )}
        </AnimatePresence>

        <Tabs value={view} onValueChange={(value) => setView(value as "active" | "revoked")}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <LayoutGroup id="keys-filter">
              <TabsList>
                <TabsTrigger
                  value="active"
                  className="group-data-[variant=default]/tabs-list:data-active:border-transparent group-data-[variant=default]/tabs-list:data-active:bg-transparent"
                >
                  {view === "active" && (
                    <motion.span
                      layoutId="keys-filter-pill"
                      transition={pillSpring}
                      className="absolute inset-0 rounded-control border border-border bg-card"
                    />
                  )}
                  <CheckCircle2Icon className="relative z-10 size-4" />
                  <span className="relative z-10">사용 중</span>
                  <span className="metric-figure relative z-10 text-[13px] text-muted-foreground">
                    {controller.active.length}
                  </span>
                </TabsTrigger>
                <TabsTrigger
                  value="revoked"
                  className="group-data-[variant=default]/tabs-list:data-active:border-transparent group-data-[variant=default]/tabs-list:data-active:bg-transparent"
                >
                  {view === "revoked" && (
                    <motion.span
                      layoutId="keys-filter-pill"
                      transition={pillSpring}
                      className="absolute inset-0 rounded-control border border-border bg-card"
                    />
                  )}
                  <BanIcon className="relative z-10 size-4" />
                  <span className="relative z-10">폐기됨</span>
                  <span className="metric-figure relative z-10 text-[13px] text-muted-foreground">
                    {controller.revoked.length}
                  </span>
                </TabsTrigger>
              </TabsList>
            </LayoutGroup>

            {view === "revoked" && controller.revoked.length > 0 && (
              <ConfirmAction
                size="sm"
                destructive
                label={
                  <>
                    <Trash2Icon />
                    모두 비우기
                  </>
                }
                title={`폐기된 키 ${controller.revoked.length}개를 모두 지울까요?`}
                description="목록에서만 사라지며 되돌릴 수 없습니다."
                confirmLabel="모두 지우기"
                onConfirm={handlePurge}
              />
            )}
          </div>

          <TabsContent value="active">
            {controller.active.length === 0 ? (
              <Empty>사용 중인 키가 없습니다.</Empty>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                      <span className="inline-flex items-center gap-1.5">
                        <TagIcon className="size-3.5" />
                        이름
                      </span>
                    </TableHead>
                    <TableHead>
                      <span className="inline-flex items-center gap-1.5">
                        <HashIcon className="size-3.5" />
                        앞자리
                      </span>
                    </TableHead>
                    <TableHead>
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarIcon className="size-3.5" />
                        생성
                      </span>
                    </TableHead>
                    <TableHead>
                      <span className="inline-flex items-center gap-1.5">
                        <ClockIcon className="size-3.5" />
                        사용
                      </span>
                    </TableHead>
                    <TableHead className="text-right">작업</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <AnimatePresence initial={false}>
                    {controller.active.map((key) => (
                      <MotionRow
                        key={key.id}
                        layout
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={panelEase}
                      >
                        <TableCell className="font-medium">{key.name}</TableCell>
                        <TableCell className="metric-figure text-[13px] text-muted-foreground">
                          {key.prefix}
                        </TableCell>
                        <TableCell className="metric-figure">{formatDate(key.createdAt)}</TableCell>
                        <TableCell className="metric-figure">{formatDate(key.lastUsedAt)}</TableCell>
                        <TableCell className="text-right">
                          <span className="inline-flex gap-1.5">
                            <ConfirmAction
                              size="icon-sm"
                              ariaLabel={`${key.name} 재발급`}
                              label={<RotateCwIcon />}
                              title={`${key.name} 키를 재발급할까요?`}
                              description="지금 쓰는 키는 바로 막히고 새 키가 한 번만 표시됩니다."
                              confirmLabel="재발급"
                              onConfirm={() => {
                                controller.rotateKey(key)
                              }}
                            />
                            <ConfirmAction
                              size="icon-sm"
                              destructive
                              ariaLabel={`${key.name} 폐기`}
                              label={<BanIcon />}
                              title={`${key.name} 키를 폐기할까요?`}
                              description="폐기한 키는 폐기됨 탭으로 이동하고 요청이 거절됩니다."
                              confirmLabel="폐기"
                              onConfirm={() => handleRevoke(key)}
                            />
                          </span>
                        </TableCell>
                      </MotionRow>
                    ))}
                  </AnimatePresence>
                </TableBody>
              </Table>
            )}
          </TabsContent>

          <TabsContent value="revoked">
            {controller.revoked.length === 0 ? (
              <Empty>폐기한 키가 없습니다.</Empty>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                      <span className="inline-flex items-center gap-1.5">
                        <TagIcon className="size-3.5" />
                        이름
                      </span>
                    </TableHead>
                    <TableHead>
                      <span className="inline-flex items-center gap-1.5">
                        <HashIcon className="size-3.5" />
                        앞자리
                      </span>
                    </TableHead>
                    <TableHead>
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarIcon className="size-3.5" />
                        폐기
                      </span>
                    </TableHead>
                    <TableHead>
                      <span className="inline-flex items-center gap-1.5">
                        <ClockIcon className="size-3.5" />
                        사용
                      </span>
                    </TableHead>
                    <TableHead className="text-right">작업</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <AnimatePresence initial={false}>
                    {controller.revoked.map((key) => (
                      <MotionRow
                        key={key.id}
                        layout
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={panelEase}
                        className="text-muted-foreground"
                      >
                        <TableCell className="font-medium">
                          <span className="inline-flex items-center gap-2">
                            <span>{key.name}</span>
                            <Badge variant="outline">
                              <BanIcon />
                              폐기됨
                            </Badge>
                          </span>
                        </TableCell>
                        <TableCell className="metric-figure text-[13px]">{key.prefix}</TableCell>
                        <TableCell className="metric-figure">{formatDate(key.revokedAt)}</TableCell>
                        <TableCell className="metric-figure">{formatDate(key.lastUsedAt)}</TableCell>
                        <TableCell className="text-right">
                          <ConfirmAction
                            size="icon-sm"
                            destructive
                            ariaLabel={`${key.name} 삭제`}
                            label={<Trash2Icon />}
                            title={`${key.name} 키를 목록에서 지울까요?`}
                            description="목록과 기록에서 사라지며 되돌릴 수 없습니다."
                            confirmLabel="삭제"
                            onConfirm={() => handleRemove(key)}
                          />
                        </TableCell>
                      </MotionRow>
                    ))}
                  </AnimatePresence>
                </TableBody>
              </Table>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

function Empty({ children }: { children: string }) {
  return (
    <p className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
      {children}
    </p>
  )
}

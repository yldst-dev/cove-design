import {
  CalendarIcon,
  CheckCircle2Icon,
  CheckIcon,
  CircleCheckIcon,
  EyeIcon,
  EyeOffIcon,
  FileTextIcon,
  GlobeIcon,
  KeyRoundIcon,
  Link2Icon,
  LockIcon,
  MapPinIcon,
  OctagonXIcon,
  ServerIcon,
  ShieldCheckIcon,
  TextCursorInputIcon,
  TriangleAlertIcon,
  UploadCloudIcon,
} from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useState, type FormEvent } from "react"
import { toast } from "sonner"

import { evaluatePasswordChange, PASSWORD_MIN_LENGTH } from "@/domain/credentials"
import type { UploadedFileItem } from "@/domain/files"
import { apiBaseURL, isExternalListen } from "@/domain/network-address"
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
import { SearchableCombobox, type ComboboxOption } from "@/presentation/components/ui/combobox"
import { DatePicker } from "@/presentation/components/ui/date-picker"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/presentation/components/ui/field"
import { FileDropzone } from "@/presentation/components/ui/file-dropzone"
import { Input } from "@/presentation/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/presentation/components/ui/select"
import { Separator } from "@/presentation/components/ui/separator"
import { Textarea } from "@/presentation/components/ui/textarea"
import { ActionTooltip } from "@/presentation/components/ui/tooltip"
import { panelEase, pillSpring } from "@/presentation/lib/motion"

type ListenPreset = "127.0.0.1:8080" | "localhost:3000" | "0.0.0.0:8080" | "[::1]:8080"

const listenPresetLabels: Record<ListenPreset, string> = {
  "127.0.0.1:8080": "내부 전용",
  "localhost:3000": "로컬 개발",
  "0.0.0.0:8080": "외부 허용",
  "[::1]:8080": "IPv6 내부",
}

const regionOptions: readonly ComboboxOption[] = [
  { value: "ap-northeast-2", label: "서울", hint: "ap-northeast-2" },
  { value: "ap-northeast-1", label: "도쿄", hint: "ap-northeast-1" },
  { value: "ap-southeast-1", label: "싱가포르", hint: "ap-southeast-1" },
  { value: "eu-central-1", label: "프랑크푸르트", hint: "eu-central-1" },
  { value: "us-east-1", label: "버지니아", hint: "us-east-1" },
]

export function FormsPanel() {
  const [listen, setListen] = useState("127.0.0.1:8080")
  const [savedListen, setSavedListen] = useState("127.0.0.1:8080")
  const [region, setRegion] = useState<ComboboxOption | null>(regionOptions[0])
  const [scheduledDate, setScheduledDate] = useState("2026-12-20")
  const [files, setFiles] = useState<UploadedFileItem[]>([
    { id: "sample-cert", name: "gateway-tls.pem", size: 4280 },
  ])
  const [nextPassword, setNextPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [note, setNote] = useState("")

  const trimmedListen = listen.trim()
  const exposed = isExternalListen(trimmedListen)
  const passwordState = evaluatePasswordChange(nextPassword, confirmPassword)
  const selectedPreset: ListenPreset | null =
    trimmedListen in listenPresetLabels ? (trimmedListen as ListenPreset) : null

  const submitListen = (event: FormEvent) => {
    event.preventDefault()
    if (!trimmedListen) return
    setSavedListen(trimmedListen)
    toast.success(`${trimmedListen} 저장됨`)
  }

  const submitPassword = (event: FormEvent) => {
    event.preventDefault()
    if (!passwordState.canSubmit) return
    setNextPassword("")
    setConfirmPassword("")
    setNote("")
    toast.success("비밀번호 검증 통과")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2.5">
          <TextCursorInputIcon className="size-5 text-muted-foreground" />
          <span>폼과 알림</span>
        </CardTitle>
        <CardAction>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={exposed ? "exposed" : "local"}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
            >
              {exposed ? (
                <Badge variant="destructive">
                  <GlobeIcon />
                  외부 노출
                </Badge>
              ) : (
                <Badge variant="secondary">
                  <ShieldCheckIcon />
                  내부 전용
                </Badge>
              )}
            </motion.div>
          </AnimatePresence>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <form className="flex flex-col gap-3" onSubmit={submitListen}>
          <Field>
            <FieldLabel htmlFor="guide-listen">
              <ServerIcon className="size-4 text-muted-foreground" />
              <span>수신 주소</span>
            </FieldLabel>
            <div className="grid gap-2.5 sm:grid-cols-[10rem_1fr_auto]">
              <Select<ListenPreset>
                items={listenPresetLabels}
                value={selectedPreset}
                onValueChange={(value) => {
                  if (value) setListen(value)
                }}
              >
                <SelectTrigger aria-label="수신 주소 프리셋">
                  <GlobeIcon className="size-4 shrink-0 text-muted-foreground" />
                  <SelectValue placeholder="직접 입력" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="127.0.0.1:8080" icon={<ShieldCheckIcon className="size-4" />}>
                    내부 전용
                  </SelectItem>
                  <SelectItem value="localhost:3000" icon={<ServerIcon className="size-4" />}>
                    로컬 개발
                  </SelectItem>
                  <SelectItem value="0.0.0.0:8080" icon={<GlobeIcon className="size-4" />}>
                    외부 허용
                  </SelectItem>
                  <SelectItem value="[::1]:8080" icon={<ShieldCheckIcon className="size-4" />}>
                    IPv6 내부
                  </SelectItem>
                </SelectContent>
              </Select>
              <div className="relative">
                <ServerIcon
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  id="guide-listen"
                  className="pl-10"
                  placeholder="127.0.0.1:8080"
                  value={listen}
                  onChange={(event) => setListen(event.target.value)}
                />
              </div>
              <Button
                type="submit"
                disabled={trimmedListen === "" || trimmedListen === savedListen}
              >
                <CheckIcon />
                적용
              </Button>
            </div>
            <div className="flex items-center gap-2 pt-0.5 text-sm text-muted-foreground">
              <Link2Icon className="size-4 shrink-0" />
              <code className="inline-block whitespace-nowrap rounded-md border border-border bg-secondary px-2 py-0.5 text-[13px] text-foreground">
                {apiBaseURL(trimmedListen || savedListen)}
              </code>
            </div>
          </Field>

          <AnimatePresence initial={false}>
            {exposed && (
              <motion.div
                key="exposed-warning"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={panelEase}
                className="overflow-hidden"
              >
                <Alert>
                  <TriangleAlertIcon />
                  <AlertTitle>외부 접속 허용</AlertTitle>
                  <AlertDescription>
                    HTTPS 프록시와 방화벽을 함께 설정하세요.
                  </AlertDescription>
                </Alert>
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        <Separator />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field>
            <FieldLabel>
              <MapPinIcon className="size-4 text-muted-foreground" />
              <span>배포 리전</span>
            </FieldLabel>
            <SearchableCombobox
              ariaLabel="배포 리전 검색"
              placeholder="리전 검색 (예: 서울)"
              options={regionOptions}
              value={region}
              onChange={(next) => {
                setRegion(next)
                if (next) toast.success(`리전 선택: ${next.label}`)
              }}
            />
          </Field>

          <Field>
            <FieldLabel>
              <CalendarIcon className="size-4 text-muted-foreground" />
              <span>예약 적용일</span>
            </FieldLabel>
            <DatePicker
              ariaLabel="예약 적용일 선택"
              value={scheduledDate}
              onChange={(next) => {
                setScheduledDate(next)
                toast.success(`적용일: ${next}`)
              }}
            />
          </Field>
        </div>

        <Field>
          <FieldLabel>
            <UploadCloudIcon className="size-4 text-muted-foreground" />
            <span>인증서 첨부</span>
          </FieldLabel>
          <FileDropzone
            accept=".pem,.crt,.json"
            files={files}
            onAddFiles={(added) => {
              setFiles((prev) => [...prev, ...added])
              toast.success(`파일 ${added.length}건 첨부됨`)
            }}
            onRemoveFile={(id) => {
              setFiles((prev) => prev.filter((item) => item.id !== id))
            }}
          />
        </Field>

        <Separator />

        <form onSubmit={submitPassword}>
          <FieldGroup>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field data-invalid={passwordState.tooShort || undefined}>
                <FieldLabel htmlFor="guide-next-password">
                  <LockIcon className="size-4 text-muted-foreground" />
                  <span>새 비밀번호</span>
                </FieldLabel>
                <div className="relative">
                  <Input
                    id="guide-next-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    minLength={PASSWORD_MIN_LENGTH}
                    placeholder="8자 이상"
                    className="pr-11"
                    aria-invalid={passwordState.tooShort || undefined}
                    value={nextPassword}
                    onChange={(event) => setNextPassword(event.target.value)}
                  />
                  <ActionTooltip content={showPassword ? "비밀번호 숨기기" : "비밀번호 보기"}>
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "비밀번호 숨기기" : "비밀번호 보기"}
                      className="absolute top-1/2 right-1.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-control text-muted-foreground transition-colors duration-200 hover:bg-secondary hover:text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      {showPassword ? (
                        <EyeOffIcon className="size-4" />
                      ) : (
                        <EyeIcon className="size-4" />
                      )}
                    </button>
                  </ActionTooltip>
                </div>
                {passwordState.tooShort && <FieldError>8자 이상 입력해 주세요.</FieldError>}
              </Field>

              <Field data-invalid={passwordState.mismatch || undefined}>
                <FieldLabel htmlFor="guide-confirm-password">
                  <KeyRoundIcon className="size-4 text-muted-foreground" />
                  <span>확인</span>
                </FieldLabel>
                <div className="relative">
                  <Input
                    id="guide-confirm-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="한 번 더 입력"
                    className="pr-10"
                    aria-invalid={passwordState.mismatch || undefined}
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                  />
                  <AnimatePresence>
                    {passwordState.canSubmit && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        transition={pillSpring}
                        aria-hidden
                        className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-foreground"
                      >
                        <CheckCircle2Icon className="size-4" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
                {passwordState.mismatch && <FieldError>비밀번호가 다릅니다.</FieldError>}
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="guide-callback-note">
                <FileTextIcon className="size-4 text-muted-foreground" />
                <span>메모</span>
              </FieldLabel>
              <Textarea
                id="guide-callback-note"
                placeholder="입력 길이에 따라 높이가 자동으로 늘어납니다."
                value={note}
                onChange={(event) => setNote(event.target.value)}
              />
            </Field>

            <div className="flex flex-wrap items-center gap-2">
              <Button type="submit" variant="outline" disabled={!passwordState.canSubmit}>
                <KeyRoundIcon />
                변경
              </Button>
              <ActionTooltip content="성공 토스트">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="성공 토스트 테스트"
                  onClick={() => toast.success("저장했습니다.")}
                >
                  <CircleCheckIcon />
                </Button>
              </ActionTooltip>
              <ActionTooltip content="오류 토스트">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="오류 토스트 테스트"
                  onClick={() => toast.error("요청에 실패했습니다.")}
                >
                  <OctagonXIcon />
                </Button>
              </ActionTooltip>
            </div>
          </FieldGroup>
        </form>

        <Separator />

        <Alert variant="destructive">
          <TriangleAlertIcon />
          <AlertTitle>위험 알림</AlertTitle>
          <AlertDescription>
            옅은 경고 바탕과 선명한 글자 대비로 오류를 강조합니다.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  )
}

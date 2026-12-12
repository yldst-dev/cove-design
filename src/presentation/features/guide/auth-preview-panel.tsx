import {
  ArrowRightIcon,
  CheckCircle2Icon,
  EyeIcon,
  EyeOffIcon,
  KeyRoundIcon,
  Link2Icon,
  LoaderCircleIcon,
  LockKeyholeIcon,
  LogInIcon,
  RotateCwIcon,
  ShieldCheckIcon,
} from "lucide-react"
import { AnimatePresence, LayoutGroup, motion } from "motion/react"
import { useEffect, useState, type FormEvent } from "react"
import { toast } from "sonner"

import { validateLoginPassword } from "@/domain/credentials"
import { CopyButton } from "@/presentation/components/copy-button"
import { Alert, AlertDescription, AlertTitle } from "@/presentation/components/ui/alert"
import { Button } from "@/presentation/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/presentation/components/ui/field"
import { Input } from "@/presentation/components/ui/input"
import { OtpInput } from "@/presentation/components/ui/otp-input"
import { Skeleton } from "@/presentation/components/ui/skeleton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/presentation/components/ui/tabs"
import { ActionTooltip } from "@/presentation/components/ui/tooltip"
import { AuthLayout } from "@/presentation/features/auth/auth-layout"
import { panelEase, pillSpring } from "@/presentation/lib/motion"
import { cn } from "@/presentation/lib/utils"

type AuthView = "login" | "otp" | "setup" | "loading"

const setupSnippet = "#setup=<setup.token>"

export function AuthPreviewPanel() {
  const [view, setView] = useState<AuthView>("login")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [otp, setOtp] = useState("")
  const [loadCycle, setLoadCycle] = useState(0)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (view !== "loading") return
    setLoaded(false)
    const timer = window.setTimeout(() => {
      setLoaded(true)
    }, 1800)
    return () => window.clearTimeout(timer)
  }, [view, loadCycle])

  const submitLogin = (event: FormEvent) => {
    event.preventDefault()
    const message = validateLoginPassword(password)
    if (message) {
      setError(message)
      return
    }
    setError(null)
    setPassword("")
    toast.success("로그인 검증 통과")
  }

  const verifyOtp = (code: string) => {
    if (code.length < 6) return
    toast.success(`2차 인증 코드 ${code} 확인됨`)
  }

  return (
    <Tabs
      value={view}
      onValueChange={(value) => setView(value as AuthView)}
      className="gap-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="flex items-center gap-2.5 font-heading text-xl font-semibold text-foreground">
          <LockKeyholeIcon className="size-5 text-muted-foreground" />
          <span>인증 화면</span>
        </h2>

        <LayoutGroup id="auth-view">
          <TabsList className="flex-wrap">
            <TabsTrigger
              value="login"
              className="group-data-[variant=default]/tabs-list:data-active:border-transparent group-data-[variant=default]/tabs-list:data-active:bg-transparent"
            >
              {view === "login" && (
                <motion.span
                  layoutId="auth-view-pill"
                  transition={pillSpring}
                  className="absolute inset-0 rounded-control border border-border bg-card"
                />
              )}
              <LogInIcon className="relative z-10 size-4" />
              <span className="relative z-10">로그인</span>
            </TabsTrigger>
            <TabsTrigger
              value="otp"
              className="group-data-[variant=default]/tabs-list:data-active:border-transparent group-data-[variant=default]/tabs-list:data-active:bg-transparent"
            >
              {view === "otp" && (
                <motion.span
                  layoutId="auth-view-pill"
                  transition={pillSpring}
                  className="absolute inset-0 rounded-control border border-border bg-card"
                />
              )}
              <ShieldCheckIcon className="relative z-10 size-4" />
              <span className="relative z-10">2차 인증</span>
            </TabsTrigger>
            <TabsTrigger
              value="setup"
              className="group-data-[variant=default]/tabs-list:data-active:border-transparent group-data-[variant=default]/tabs-list:data-active:bg-transparent"
            >
              {view === "setup" && (
                <motion.span
                  layoutId="auth-view-pill"
                  transition={pillSpring}
                  className="absolute inset-0 rounded-control border border-border bg-card"
                />
              )}
              <Link2Icon className="relative z-10 size-4" />
              <span className="relative z-10">초기 설정</span>
            </TabsTrigger>
            <TabsTrigger
              value="loading"
              className="group-data-[variant=default]/tabs-list:data-active:border-transparent group-data-[variant=default]/tabs-list:data-active:bg-transparent"
            >
              {view === "loading" && (
                <motion.span
                  layoutId="auth-view-pill"
                  transition={pillSpring}
                  className="absolute inset-0 rounded-control border border-border bg-card"
                />
              )}
              <LoaderCircleIcon
                className={cn("relative z-10 size-4", view === "loading" && "animate-spin")}
              />
              <span className="relative z-10">로딩</span>
            </TabsTrigger>
          </TabsList>
        </LayoutGroup>
      </div>

      <TabsContent value={view}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={panelEase}
          >
            {view === "login" && (
              <AuthLayout
                fullHeight={false}
                title="관리자 로그인"
                description="관리자 비밀번호를 입력해 주세요."
              >
                <form onSubmit={submitLogin}>
                  <FieldGroup>
                    <Field data-invalid={error ? true : undefined}>
                      <FieldLabel htmlFor="preview-password">
                        <LockKeyholeIcon className="size-4 text-muted-foreground" />
                        <span>비밀번호</span>
                      </FieldLabel>
                      <div className="relative">
                        <Input
                          id="preview-password"
                          type={showPassword ? "text" : "password"}
                          autoComplete="current-password"
                          required
                          className="pr-11"
                          aria-invalid={error ? true : undefined}
                          value={password}
                          onChange={(event) => {
                            setPassword(event.target.value)
                            if (error) setError(null)
                          }}
                        />
                        <ActionTooltip
                          content={showPassword ? "비밀번호 숨기기" : "비밀번호 보기"}
                        >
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
                      {error && <FieldError>{error}</FieldError>}
                    </Field>
                    <Button type="submit" size="lg" disabled={password.length === 0}>
                      <span>들어가기</span>
                      <ArrowRightIcon />
                    </Button>
                  </FieldGroup>
                </form>
              </AuthLayout>
            )}

            {view === "otp" && (
              <AuthLayout
                fullHeight={false}
                title="2단계 인증"
                description="인증 앱에 표시된 6자리 숫자를 입력해 주세요."
              >
                <div className="flex flex-col gap-5">
                  <Field>
                    <FieldLabel htmlFor="preview-otp" className="mx-auto">
                      <ShieldCheckIcon className="size-4 text-muted-foreground" />
                      <span>6자리 인증 코드</span>
                    </FieldLabel>
                    <OtpInput
                      id="preview-otp"
                      value={otp}
                      onValueChange={setOtp}
                      onComplete={verifyOtp}
                    />
                  </Field>
                  <div className="flex items-center justify-between gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setOtp("482910")}
                    >
                      샘플 코드 채우기
                    </Button>
                    <Button
                      type="button"
                      disabled={otp.length < 6}
                      onClick={() => verifyOtp(otp)}
                    >
                      <ShieldCheckIcon />
                      확인
                    </Button>
                  </div>
                </div>
              </AuthLayout>
            )}

            {view === "setup" && (
              <AuthLayout
                fullHeight={false}
                title="초기 설정 링크"
                description="설치 시 발급된 링크로 비밀번호를 설정합니다."
              >
                <Alert>
                  <Link2Icon />
                  <AlertTitle>setup.token 위치</AlertTitle>
                  <AlertDescription className="flex flex-col gap-2.5">
                    <span>데이터 폴더의 토큰 값을 주소 뒤에 붙입니다.</span>
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-card px-3 py-2">
                      <code className="text-[13px] text-foreground">{setupSnippet}</code>
                      <CopyButton value={setupSnippet} label="형식 복사" iconOnly />
                    </div>
                  </AlertDescription>
                </Alert>
              </AuthLayout>
            )}

            {view === "loading" && (
              <div
                className="mx-auto flex w-full max-w-3xl flex-col gap-5 rounded-3xl border border-dashed border-border bg-card p-6"
                aria-busy={!loaded}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    {loaded ? (
                      <CheckCircle2Icon className="size-4 text-foreground" />
                    ) : (
                      <LoaderCircleIcon className="size-4 animate-spin text-muted-foreground" />
                    )}
                    <span>{loaded ? "로드 완료" : "불러오는 중"}</span>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setLoadCycle((count) => count + 1)}
                  >
                    <RotateCwIcon className={cn(!loaded && "animate-spin")} />
                    <span>다시 로드</span>
                  </Button>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  {!loaded ? (
                    <motion.div
                      key="skeleton"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={panelEase}
                      className="flex flex-col gap-4"
                    >
                      <div className="flex items-center gap-3 rounded-2xl bg-secondary/45 px-4 py-4">
                        <Skeleton className="size-10 shrink-0" delay={0} />
                        <div className="flex min-w-0 flex-1 flex-col gap-2">
                          <Skeleton className="h-4 w-36 rounded-lg" delay={0.12} />
                          <Skeleton className="h-3.5 w-24 rounded-lg" delay={0.22} />
                        </div>
                      </div>
                      <div className="flex items-center gap-3 rounded-2xl bg-secondary/45 px-4 py-4">
                        <Skeleton className="size-10 shrink-0" delay={0.18} />
                        <div className="flex min-w-0 flex-1 flex-col gap-2">
                          <Skeleton className="h-4 w-40 rounded-lg" delay={0.3} />
                          <Skeleton className="h-3.5 w-20 rounded-lg" delay={0.4} />
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="loaded"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={panelEase}
                      className="flex flex-col gap-4"
                    >
                      <div className="flex items-center gap-3 rounded-2xl bg-secondary/50 px-4 py-4">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-foreground">
                          <ShieldCheckIcon className="size-5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-foreground">세션 인증 확인됨</p>
                          <p className="metric-figure text-[13px] text-muted-foreground">
                            127.0.0.1:8080
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 rounded-2xl bg-secondary/50 px-4 py-4">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-foreground">
                          <KeyRoundIcon className="size-5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-foreground">권한 정책 동기화됨</p>
                          <p className="metric-figure text-[13px] text-muted-foreground">
                            2개 활성 키
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </TabsContent>
    </Tabs>
  )
}

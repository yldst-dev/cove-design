import {
  ArrowRightIcon,
  CheckCircle2Icon,
  CheckIcon,
  GlobeIcon,
  HelpCircleIcon,
  LayersIcon,
  MailIcon,
  QuoteIcon,
  SparklesIcon,
} from "lucide-react"
import { AnimatePresence, LayoutGroup, motion } from "motion/react"
import { useState, type FormEvent } from "react"
import { toast } from "sonner"

import {
  LANDING_FAQS,
  LANDING_FEATURES,
  LANDING_PARTNERS,
  LANDING_TESTIMONIAL,
  PRICING_TIERS,
  formatTierPrice,
  isValidEmail,
  type BillingCycle,
} from "@/domain/landing"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/presentation/components/ui/accordion"
import { Avatar } from "@/presentation/components/ui/avatar"
import { Button } from "@/presentation/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/presentation/components/ui/card"
import { Input } from "@/presentation/components/ui/input"
import { Separator } from "@/presentation/components/ui/separator"
import { panelEase, pillSpring } from "@/presentation/lib/motion"
import { cn } from "@/presentation/lib/utils"

const billingOptions: { id: BillingCycle; label: string }[] = [
  { id: "monthly", label: "월간 결제" },
  { id: "yearly", label: "연간 20% 절약" },
]

export function LandingPanel() {
  const [billing, setBilling] = useState<BillingCycle>("yearly")
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const submitNewsletter = (event: FormEvent) => {
    event.preventDefault()
    if (!isValidEmail(email)) {
      toast.error("올바른 이메일 주소를 입력해 주세요.")
      return
    }
    setSubscribed(true)
    setEmail("")
    toast.success("출시 소식 구독이 완료되었습니다.")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2.5">
          <GlobeIcon className="size-5 text-muted-foreground" />
          <span>홈페이지 블록</span>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-8">
        <div className="flex flex-col gap-6 rounded-3xl bg-secondary/45 p-5 md:p-8">
          <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
              <span className="flex size-8 items-center justify-center rounded-xl border border-border bg-card">
                <LayersIcon className="size-4" />
              </span>
              <span>Cove</span>
            </div>
            <div className="hidden items-center gap-6 text-sm text-muted-foreground sm:flex">
              <button
                type="button"
                onClick={() => toast("기능 섹션")}
                className="transition-colors duration-150 hover:text-foreground"
              >
                기능
              </button>
              <button
                type="button"
                onClick={() => toast("요금 섹션")}
                className="transition-colors duration-150 hover:text-foreground"
              >
                요금
              </button>
              <button
                type="button"
                onClick={() => toast("문서 섹션")}
                className="transition-colors duration-150 hover:text-foreground"
              >
                문서
              </button>
            </div>
            <Button size="sm" onClick={() => toast.success("시작하기")}>
              시작하기
            </Button>
          </div>

          <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 py-7 text-center">
            <h3 className="font-heading text-3xl leading-tight font-semibold text-foreground md:text-4xl">
              그림자 없이 선명한
              <br />
              제품 인터페이스를 만듭니다
            </h3>
            <p className="max-w-[46ch] text-base leading-relaxed text-muted-foreground">
              하나의 무광 OKLCH 토큰으로 홈페이지부터 CRM 표와 어드민 콘솔까지 일관되게 확장합니다.
            </p>
            <Button size="lg" onClick={() => toast.success("무료 체험을 시작했습니다.")}>
              <span>무료로 시작하기</span>
              <ArrowRightIcon />
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 border-t border-border pt-5 text-[13px] font-medium text-muted-foreground">
            {LANDING_PARTNERS.map((partner) => (
              <span key={partner}>{partner}</span>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {LANDING_FEATURES.map((feature) => (
            <div
              key={feature.id}
              className="flex flex-col justify-between gap-4 rounded-2xl bg-secondary/45 p-6"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                <span className="metric-figure text-sm font-medium text-muted-foreground">
                  {feature.metric}
                </span>
              </div>
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <Separator />

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <SparklesIcon className="size-4 text-muted-foreground" />
              <span>요금제</span>
            </h3>

            <LayoutGroup id="billing-toggle">
              <div
                role="group"
                aria-label="결제 주기"
                className="inline-flex items-center gap-1 rounded-track border border-border bg-secondary p-1"
              >
                {billingOptions.map((option) => {
                  const active = billing === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setBilling(option.id)}
                      aria-pressed={active}
                      className={cn(
                        "relative min-h-10 rounded-control px-4 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                        active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="billing-pill"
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

          <div className="grid gap-4 md:grid-cols-[1fr_1.12fr_1fr]">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={cn(
                  "flex flex-col justify-between gap-5 rounded-2xl p-5",
                  tier.highlighted ? "border border-primary bg-card" : "bg-secondary/45",
                )}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-base font-semibold text-foreground">{tier.name}</span>
                    <span className="text-[13px] text-muted-foreground">{tier.summary}</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="metric-figure text-2xl font-semibold text-foreground">
                      {formatTierPrice(tier, billing)}
                    </span>
                    <span className="text-[13px] text-muted-foreground">/월</span>
                  </div>
                  <ul className="flex flex-col gap-2.5 pt-1 text-[15px] text-foreground">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <CheckIcon className="size-4 shrink-0 text-muted-foreground" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant={tier.highlighted ? "default" : "outline"}
                  onClick={() => toast.success(`${tier.name} 플랜 선택됨`)}
                >
                  {tier.name} 선택
                </Button>
              </div>
            ))}
          </div>
        </div>

        <blockquote className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6">
          <QuoteIcon className="size-5 text-muted-foreground" />
          <p className="max-w-[54ch] text-lg leading-relaxed font-medium text-foreground">
            {LANDING_TESTIMONIAL.quote}
          </p>
          <footer className="flex items-center gap-3">
            <Avatar initials={LANDING_TESTIMONIAL.initials} size="sm" />
            <div className="flex flex-col">
              <span className="text-[15px] font-semibold text-foreground">
                {LANDING_TESTIMONIAL.author}
              </span>
              <span className="text-sm text-muted-foreground">{LANDING_TESTIMONIAL.role}</span>
            </div>
          </footer>
        </blockquote>

        <div className="flex flex-col gap-3.5">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <HelpCircleIcon className="size-5 text-muted-foreground" />
            <span>자주 묻는 질문</span>
          </h3>
          <Accordion defaultValue={["faq-1"]}>
            {LANDING_FAQS.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl bg-secondary/45 p-6 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1.5">
            <p className="text-lg font-semibold text-foreground">업데이트 소식 받기</p>
            <p className="text-[15px] leading-relaxed text-muted-foreground">새 컴포넌트와 토큰 변경 내역을 월 1회 보내드립니다.</p>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            {subscribed ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={panelEase}
                className="inline-flex items-center gap-2 text-sm font-medium text-foreground"
              >
                <CheckCircle2Icon className="size-4" />
                <span>구독이 등록되었습니다</span>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={panelEase}
                onSubmit={submitNewsletter}
                className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row"
              >
                <div className="relative sm:w-60">
                  <MailIcon
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                  />
                  <Input
                    type="email"
                    aria-label="구독 이메일"
                    placeholder="you@company.example"
                    className="pl-10"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
                <Button type="submit">구독</Button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5 text-[13px] text-muted-foreground">
          <div className="flex items-center gap-2 font-medium text-foreground">
            <LayersIcon className="size-4 text-muted-foreground" />
            <span>Cove</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => toast("이용약관")}
              className="transition-colors duration-150 hover:text-foreground"
            >
              이용약관
            </button>
            <button
              type="button"
              onClick={() => toast("개인정보처리방침")}
              className="transition-colors duration-150 hover:text-foreground"
            >
              개인정보처리방침
            </button>
            <button
              type="button"
              onClick={() => toast("상태 페이지")}
              className="transition-colors duration-150 hover:text-foreground"
            >
              서비스 상태
            </button>
          </div>
          <span className="metric-figure">2026 Cove Design Guide</span>
        </footer>
      </CardContent>
    </Card>
  )
}

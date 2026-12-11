export type BillingCycle = "monthly" | "yearly"

export type PricingTier = {
  id: string
  name: string
  summary: string
  monthlyPrice: number
  yearlyPrice: number
  highlighted?: boolean
  features: readonly string[]
}

export type LandingFaq = {
  id: string
  question: string
  answer: string
}

export const PRICING_TIERS: readonly PricingTier[] = [
  {
    id: "free",
    name: "무료",
    summary: "개인 프로젝트 시작용",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: ["기본 컴포넌트 20종", "라이트 다크 토큰", "월 1만 API 요청"],
  },
  {
    id: "pro",
    name: "프로",
    summary: "성장 중인 제품 팀용",
    monthlyPrice: 29000,
    yearlyPrice: 23000,
    highlighted: true,
    features: ["CRM 표와 어드민 블록", "권한 감사 로그 90일", "월 50만 API 요청"],
  },
  {
    id: "team",
    name: "팀",
    summary: "보안 정책이 필요한 조직용",
    monthlyPrice: 79000,
    yearlyPrice: 64000,
    features: ["전용 SSO 및 역할 관리", "실시간 알림 웹훅", "전담 기술 지원"],
  },
]

export const LANDING_FAQS: readonly LandingFaq[] = [
  {
    id: "faq-1",
    question: "별도 CSS 프레임워크 설정이 필요한가요?",
    answer: "Tailwind CSS v4와 OKLCH 변수만 연결하면 모든 무광 표면과 다크 모드가 즉시 동작합니다.",
  },
  {
    id: "faq-2",
    question: "기존 어드민 페이지에 일부 컴포넌트만 넣을 수 있나요?",
    answer: "각 프리미티브가 독립되어 있어 표, 드롭다운, 툴팁, 다이얼로그 중 필요한 요소만 골라 쓸 수 있습니다.",
  },
  {
    id: "faq-3",
    question: "모바일 터치와 키보드 접근성도 지원하나요?",
    answer: "모든 기본 컨트롤 높이를 44px 이상으로 맞추고 Base UI 포커스 링과 키보드 탐색을 유지합니다.",
  },
]

export type LandingFeature = {
  id: string
  title: string
  description: string
  metric: string
}

export const LANDING_PARTNERS: readonly string[] = [
  "아크 스튜디오",
  "노바 물류",
  "클리어 페이",
  "솔라 랩",
  "픽셀 팩토리",
]

export const LANDING_FEATURES: readonly LandingFeature[] = [
  {
    id: "feat-surface",
    title: "그림자 없는 계층 설계",
    description: "명도 대비와 1px 실선만으로 다크와 라이트 모드의 층위를 깔끔하게 유지합니다.",
    metric: "0px 그림자",
  },
  {
    id: "feat-a11y",
    title: "키보드와 터치 기본 대응",
    description: "44px 터치 높이와 Base UI 포커스 탐색으로 어드민과 모바일 모두 편안합니다.",
    metric: "44px 기준",
  },
]

export const LANDING_TESTIMONIAL = {
  quote: "CRM 표부터 결제 모달까지 별도 커스텀 CSS 없이 하루 만에 같은 디자인 언어로 통일했습니다.",
  author: "김서연",
  initials: "서연",
  role: "아크 스튜디오 디자인 리드",
} as const

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

const priceFormatter = new Intl.NumberFormat("ko-KR")

export function formatTierPrice(tier: PricingTier, cycle: BillingCycle): string {
  const amount = cycle === "yearly" ? tier.yearlyPrice : tier.monthlyPrice
  return `₩${priceFormatter.format(amount)}`
}

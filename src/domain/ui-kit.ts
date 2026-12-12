export type PaginationToken = number | "ellipsis"

export function buildPaginationRange(
  currentPage: number,
  totalPages: number,
): PaginationToken[] {
  const safeTotal = Math.max(1, Math.floor(totalPages))
  const safeCurrent = Math.min(safeTotal, Math.max(1, Math.floor(currentPage)))

  if (safeTotal <= 7) {
    return Array.from({ length: safeTotal }, (_, i) => i + 1)
  }

  const tokens: PaginationToken[] = [1]
  const start = Math.max(2, safeCurrent - 1)
  const end = Math.min(safeTotal - 1, safeCurrent + 1)

  if (start > 2) tokens.push("ellipsis")
  for (let p = start; p <= end; p += 1) {
    tokens.push(p)
  }
  if (end < safeTotal - 1) tokens.push("ellipsis")
  tokens.push(safeTotal)

  return tokens
}

export function clampSplitRatio(ratio: number, min = 25, max = 75): number {
  const clamped = Math.min(max, Math.max(min, ratio))
  return Math.round(clamped * 10) / 10
}

export function toggleSelection(current: readonly string[], value: string): string[] {
  if (current.includes(value)) {
    return current.filter((item) => item !== value)
  }
  return [...current, value]
}

export function stepCarouselIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0
  return ((current + delta) % total + total) % total
}

export type CommandItemData = {
  id: string
  label: string
  hint?: string
  shortcut?: readonly string[]
  keywords?: readonly string[]
}

export type CommandGroupData = {
  heading: string
  items: readonly CommandItemData[]
}

export function filterCommandGroups<T extends CommandItemData>(
  groups: readonly { heading: string; items: readonly T[] }[],
  query: string,
): { heading: string; items: T[] }[] {
  const keyword = query.trim().toLowerCase()
  if (!keyword) {
    return groups.map((group) => ({ heading: group.heading, items: [...group.items] }))
  }
  return groups
    .map((group) => ({
      heading: group.heading,
      items: group.items.filter(
        (item) =>
          item.label.toLowerCase().includes(keyword) ||
          (item.hint?.toLowerCase().includes(keyword) ?? false) ||
          (item.keywords?.some((kw) => kw.toLowerCase().includes(keyword)) ?? false),
      ),
    }))
    .filter((group) => group.items.length > 0)
}

export type TimelineItemData = {
  id: string
  title: string
  description: string
  time: string
  tone: "default" | "warning" | "danger"
}

export const SAMPLE_TIMELINE_EVENTS: readonly TimelineItemData[] = [
  {
    id: "tl-1",
    title: "프로덕션 배포 완료",
    description: "서울 리전 4개 노드에 v1.4.0 정적 자산이 반영되었습니다.",
    time: "방금 전",
    tone: "default",
  },
  {
    id: "tl-2",
    title: "API 사용량 80% 도달",
    description: "월간 호출 한도에 가까워져 알림 웹훅이 전송되었습니다.",
    time: "18분 전",
    tone: "warning",
  },
  {
    id: "tl-3",
    title: "만료된 액세스 키 폐기",
    description: "30일 이상 미사용된 외부 연동 키 1건을 안전하게 회수했습니다.",
    time: "2시간 전",
    tone: "danger",
  },
]

export type StepperStepData = {
  id: string
  title: string
  summary: string
}

export const SAMPLE_ONBOARDING_STEPS: readonly StepperStepData[] = [
  { id: "step-1", title: "워크스페이스 생성", summary: "조직 이름과 기본 리전을 설정합니다." },
  { id: "step-2", title: "팀원 권한 배정", summary: "운영자와 조회자 역할을 초대합니다." },
  { id: "step-3", title: "결제 수단 연결", summary: "월간 사용량 자동 청구를 등록합니다." },
  { id: "step-4", title: "운영 시작", summary: "API 키를 발급하고 대시보드를 엽니다." },
]

export type MultiSelectOption = {
  value: string
  label: string
  description: string
}

export const SAMPLE_ROLE_OPTIONS: readonly MultiSelectOption[] = [
  { value: "design", label: "디자인 시스템", description: "토큰과 컴포넌트 편집" },
  { value: "billing", label: "정산 관리", description: "청구서 조회와 카드 변경" },
  { value: "security", label: "보안 감사", description: "접근 로그와 API 키 폐기" },
  { value: "deploy", label: "배포 승인", description: "프로덕션 릴리스 실행" },
  { value: "viewer", label: "읽기 전용", description: "대시보드와 지표 조회" },
]

export type CarouselSlideData = {
  id: string
  title: string
  caption: string
  metric: string
  ratioLabel: string
}

export const SAMPLE_CAROUSEL_SLIDES: readonly CarouselSlideData[] = [
  {
    id: "slide-1",
    title: "무광 OKLCH 표면 계층",
    caption: "그림자 없이 배경, 카드, 보조 영역의 명도 차이만으로 정돈된 깊이를 만듭니다.",
    metric: "0px 그림자",
    ratioLabel: "16:9 와이드",
  },
  {
    id: "slide-2",
    title: "동심원 곡률과 44px 컨트롤",
    caption: "바깥 24px, 내부 16px, 입력창 12px 곡률로 모든 요소가 자연스럽게 맞물립니다.",
    metric: "44px 터치",
    ratioLabel: "16:9 와이드",
  },
  {
    id: "slide-3",
    title: "Base UI 접근성 기본 내장",
    caption: "키보드 방향키 탐색, 포커스 링, 스크린 리더 속성을 브라우저 기본 위젯 없이 제공합니다.",
    metric: "100% 커스텀",
    ratioLabel: "16:9 와이드",
  },
]

export type SettingsMember = {
  id: string
  name: string
  initials: string
  email: string
  role: "관리자" | "편집자" | "조회자"
  team: string
  lastActive: string
}

export const INITIAL_SETTINGS_MEMBERS: readonly SettingsMember[] = [
  {
    id: "mem-1",
    name: "김서연",
    initials: "서연",
    email: "seoyeon@arc.example",
    role: "관리자",
    team: "디자인 플랫폼",
    lastActive: "2분 전",
  },
  {
    id: "mem-2",
    name: "박도윤",
    initials: "도윤",
    email: "doyun@arc.example",
    role: "편집자",
    team: "제품 엔지니어링",
    lastActive: "24분 전",
  },
  {
    id: "mem-3",
    name: "이수진",
    initials: "수진",
    email: "sujin@arc.example",
    role: "조회자",
    team: "운영 분석",
    lastActive: "어제",
  },
]

export type SettingsInvoice = {
  id: string
  date: string
  plan: string
  amount: string
  status: "결제 완료" | "예정"
}

export const INITIAL_SETTINGS_INVOICES: readonly SettingsInvoice[] = [
  { id: "INV-2026-12", date: "2026-12-01", plan: "프로 워크스페이스 (12석)", amount: "₩348,000", status: "결제 완료" },
  { id: "INV-2026-11", date: "2026-11-01", plan: "프로 워크스페이스 (10석)", amount: "₩290,000", status: "결제 완료" },
  { id: "INV-2026-10", date: "2026-10-01", plan: "프로 워크스페이스 (10석)", amount: "₩290,000", status: "결제 완료" },
  { id: "INV-2026-09", date: "2026-09-01", plan: "프로 워크스페이스 (8석)", amount: "₩232,000", status: "결제 완료" },
  { id: "INV-2026-08", date: "2026-08-01", plan: "프로 워크스페이스 (8석)", amount: "₩232,000", status: "결제 완료" },
  { id: "INV-2026-07", date: "2026-07-01", plan: "프로 워크스페이스 (6석)", amount: "₩174,000", status: "결제 완료" },
]

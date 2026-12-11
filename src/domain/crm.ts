export type CrmStage = "lead" | "qualified" | "won" | "paused"
export type CrmSortKey = "amount" | "probability"
export type SortDirection = "asc" | "desc"

export type CrmAccount = {
  id: string
  company: string
  owner: string
  initials: string
  email: string
  stage: CrmStage
  amount: number
  probability: number
  followUpDate: string
  updatedAt: string
  note: string
}

export const CRM_STAGE_LABELS: Record<CrmStage, string> = {
  lead: "신규",
  qualified: "상담",
  won: "계약",
  paused: "보류",
}

export const INITIAL_CRM_ACCOUNTS: readonly CrmAccount[] = [
  {
    id: "crm-1",
    company: "아크 스튜디오",
    owner: "김서연",
    initials: "서연",
    email: "ops@arc-studio.example",
    stage: "won",
    amount: 14800000,
    probability: 100,
    followUpDate: "2026-12-18",
    updatedAt: "2026-12-12T03:10:00+09:00",
    note: "연간 팀 플랜 30석 계약 완료 및 SSO 연동 진행 중",
  },
  {
    id: "crm-2",
    company: "노바 물류",
    owner: "박도윤",
    initials: "도윤",
    email: "it@nova-logis.example",
    stage: "qualified",
    amount: 24000000,
    probability: 75,
    followUpDate: "2026-12-16",
    updatedAt: "2026-12-11T17:40:00+09:00",
    note: "권한 감사 로그와 API 속도 제한 기술 검토 완료",
  },
  {
    id: "crm-3",
    company: "클리어 페이",
    owner: "이하은",
    initials: "하은",
    email: "security@clearpay.example",
    stage: "qualified",
    amount: 32500000,
    probability: 60,
    followUpDate: "2026-12-20",
    updatedAt: "2026-12-11T14:20:00+09:00",
    note: "전용 리전 배포 견적서 전달 및 보안 심사 대기",
  },
  {
    id: "crm-4",
    company: "솔라 랩",
    owner: "정민재",
    initials: "민재",
    email: "team@solarlab.example",
    stage: "lead",
    amount: 6400000,
    probability: 35,
    followUpDate: "2026-12-15",
    updatedAt: "2026-12-10T11:05:00+09:00",
    note: "무료 체험 신청 후 데모 미팅 일정 조율 중",
  },
  {
    id: "crm-5",
    company: "픽셀 팩토리",
    owner: "최유진",
    initials: "유진",
    email: "hello@pixelfactory.example",
    stage: "won",
    amount: 9200000,
    probability: 100,
    followUpDate: "2026-12-22",
    updatedAt: "2026-12-09T19:30:00+09:00",
    note: "디자인 시스템 컴포넌트 전환 완료 및 정산 등록",
  },
  {
    id: "crm-6",
    company: "모노 커머스",
    owner: "한지호",
    initials: "지호",
    email: "admin@monocommerce.example",
    stage: "paused",
    amount: 11500000,
    probability: 20,
    followUpDate: "2026-12-28",
    updatedAt: "2026-12-07T10:15:00+09:00",
    note: "1분기 예산 확정 이후 재논의 요청",
  },
]

const krwFormatter = new Intl.NumberFormat("ko-KR")

export function formatKRW(amount: number): string {
  return `₩${krwFormatter.format(amount)}`
}

export function formatAmountInput(raw: string): string {
  const digits = raw.replace(/[^0-9]/g, "")
  if (!digits) return ""
  return krwFormatter.format(Number(digits))
}

export function parseAmountInput(raw: string): number {
  const digits = raw.replace(/[^0-9]/g, "")
  return digits ? Number(digits) : 0
}

export function deriveInitials(name: string): string {
  const trimmed = name.trim()
  if (trimmed.length <= 2) return trimmed || "담당"
  return trimmed.slice(-2)
}

export function createCrmAccount(
  accounts: readonly CrmAccount[],
  input: {
    id: string
    company: string
    owner: string
    email: string
    stage: CrmStage
    amount: number
    followUpDate: string
    nowIso: string
  },
): CrmAccount[] {
  const company = input.company.trim()
  const owner = input.owner.trim()
  const email = input.email.trim()
  if (!company || !owner) {
    throw new Error("고객사와 담당자 이름을 입력해 주세요.")
  }
  const probabilityByStage: Record<CrmStage, number> = {
    lead: 30,
    qualified: 65,
    won: 100,
    paused: 15,
  }
  const entry: CrmAccount = {
    id: input.id,
    company,
    owner,
    initials: deriveInitials(owner),
    email: email || "contact@company.example",
    stage: input.stage,
    amount: Math.max(0, Math.round(input.amount)),
    probability: probabilityByStage[input.stage],
    followUpDate: input.followUpDate,
    updatedAt: input.nowIso,
    note: "신규 등록된 고객입니다.",
  }
  return [entry, ...accounts]
}

export function filterAndSortAccounts(
  accounts: readonly CrmAccount[],
  options: {
    query: string
    stage: CrmStage | "all"
    sortBy: CrmSortKey
    sortDir: SortDirection
  },
): CrmAccount[] {
  const keyword = options.query.trim().toLowerCase()
  const filtered = accounts.filter((account) => {
    if (options.stage !== "all" && account.stage !== options.stage) return false
    if (!keyword) return true
    return (
      account.company.toLowerCase().includes(keyword) ||
      account.owner.toLowerCase().includes(keyword) ||
      account.email.toLowerCase().includes(keyword)
    )
  })

  const factor = options.sortDir === "asc" ? 1 : -1
  return [...filtered].sort((a, b) => (a[options.sortBy] - b[options.sortBy]) * factor)
}

export function paginateItems<T>(
  items: readonly T[],
  requestedPage: number,
  pageSize: number,
): { items: T[]; page: number; totalPages: number; total: number } {
  const safeSize = Math.max(1, pageSize)
  const totalPages = Math.max(1, Math.ceil(items.length / safeSize))
  const page = Math.min(Math.max(1, requestedPage), totalPages)
  const start = (page - 1) * safeSize
  return {
    items: items.slice(start, start + safeSize),
    page,
    totalPages,
    total: items.length,
  }
}

export function updateAccountsStage(
  accounts: readonly CrmAccount[],
  ids: readonly string[],
  stage: CrmStage,
): CrmAccount[] {
  const targets = new Set(ids)
  return accounts.map((account) =>
    targets.has(account.id)
      ? {
          ...account,
          stage,
          probability: stage === "won" ? 100 : stage === "paused" ? 15 : account.probability,
        }
      : account,
  )
}

export function updateAccountFollowUp(
  accounts: readonly CrmAccount[],
  id: string,
  followUpDate: string,
): CrmAccount[] {
  return accounts.map((account) =>
    account.id === id ? { ...account, followUpDate } : account,
  )
}

export function removeAccountsByIds(
  accounts: readonly CrmAccount[],
  ids: readonly string[],
): CrmAccount[] {
  const targets = new Set(ids)
  return accounts.filter((account) => !targets.has(account.id))
}
